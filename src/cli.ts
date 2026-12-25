/**
 * `devecocli` execution layer for the HarmonyOS tools.
 *
 * DevEco Code drives the same command line through its shell tool. This module
 * gives the package's tools one place that resolves the executable, spawns it
 * through `ctx.subprocess`, bounds captured output, and reports exit facts, so a
 * tool result reads like the shell output the upstream agent sees.
 * @module dsh-deveco-code/cli
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-subprocess'
import { homedir } from 'node:os'
import { join } from 'node:path'

/** Captured result of one `devecocli` invocation. */
export interface DevecocliResult {
  /** Direct command exit code, or null when a signal ended it. */
  readonly exitCode: number | null
  /** Terminating signal, or null on a normal exit. */
  readonly signal: string | null
  /** Captured standard output. */
  readonly stdout: string
  /** Captured standard error. */
  readonly stderr: string
  /** True when either stream outgrew its capture window. */
  readonly truncated: boolean
}

/** Limits for one invocation. */
export interface DevecocliOptions {
  /** Working directory for the child process. */
  readonly cwd: string
  /** Caller cancellation; also ends the child's process range. */
  readonly signal: AbortSignal
  /** Per-stream capture window in bytes. */
  readonly maxBytes: number
  /** Deadline applied on top of the caller signal. */
  readonly timeoutMs: number
  /** Extra environment entries for the child, such as `DEVECO_HOME`; omitted entries inherit the host. */
  readonly env?: NodeJS.ProcessEnv | undefined
}

/** Capture window used when the caller does not narrow it. */
export const DEFAULT_MAX_BYTES = 64 * 1024

/** Deadline used when the caller does not set one. */
export const DEFAULT_TIMEOUT_MS = 15 * 60 * 1000

/**
 * Default `devecocliPath`: the CLI version synchronized with the bundled
 * `deveco-cli` skill, fetched on demand through `npx --yes`. A local
 * `devecocli` command can still be selected through the plugin option.
 */
export const DEFAULT_DECVOCLI_PATH = 'npm:@deveco/deveco-cli@1.3.14-alpha'

const NPM_SPEC_PREFIX = 'npm:'

/** Exact-version npm specs only (`npm:<name>@<version>`); spaces and shell syntax are rejected. */
const NPM_SPEC_PATTERN = /^npm:(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*@[a-z0-9][a-z0-9._+-]*$/i

/** Grace period granted to the termination procedure. */
const GRACE_MS = 5_000

/** Parsed form of the configured `devecocliPath`. */
export type DevecocliTarget =
  | { readonly kind: 'command'; readonly command: string }
  | { readonly kind: 'npm'; readonly spec: string }

/** Resolved process plus any fixed arguments that must precede the tool arguments. */
export interface DevecocliInvocation {
  readonly program: string
  readonly prefixArgs: readonly string[]
}

/**
 * Classify the configured `devecocliPath`. Values starting with `npm:` name a
 * pinned npm package version run through `npx --yes`; every other value is a
 * command name or absolute path resolved through `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value.
 * @returns the parsed target.
 * @throws when an `npm:` value is not an exact-version package spec.
 */
export function devecocliTarget(executable: string): DevecocliTarget {
  if (!executable.startsWith(NPM_SPEC_PREFIX)) return { kind: 'command', command: executable }
  if (!NPM_SPEC_PATTERN.test(executable)) {
    throw new Error(
      `devecocliPath npm specs must pin an exact version, for example ${DEFAULT_DECVOCLI_PATH}; got "${executable}".`,
    )
  }
  return { kind: 'npm', spec: executable.slice(NPM_SPEC_PREFIX.length) }
}

/**
 * Resolve the process that runs one `devecocli` invocation. For `npm:` specs
 * the process is `npx` with `--yes <package>@<version>` before the arguments.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value.
 * @param signal - cancellation of the lookup.
 * @returns the executable path and any prefix arguments.
 */
export async function resolveDevecocliInvocation(
  ctx: Context,
  executable: string,
  signal: AbortSignal,
): Promise<DevecocliInvocation> {
  const target = devecocliTarget(executable)
  if (target.kind === 'npm') {
    let program: string
    try {
      program = await ctx.subprocess.resolveExecutable('npx', undefined, signal)
    } catch (error) {
      if (signal.aborted) throw error
      throw new Error(
        `devecocliPath "${executable}" runs through npx, but npx (provided by npm) was not found through ctx.subprocess. `
        + 'Install Node.js with npm, or set devecocliPath to a local devecocli command or absolute path.',
        { cause: error },
      )
    }
    return { program, prefixArgs: ['--yes', target.spec] }
  }
  return { program: await resolveDevecocli(ctx, target.command, signal), prefixArgs: [] }
}

/**
 * Locate the `devecocli` executable.
 *
 * A bare name is resolved on `PATH` first, which is how a shell, a version
 * manager, or the official installer all expose the command. When `PATH` has no
 * match, the official installer's per-user location is tried rather than guessed
 * per operating system: `~/.local/bin/devecocli`, plus the `.cmd` shim on
 * Windows. A configured absolute path skips both steps.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value: command name, absolute path, or `npm:<name>@<version>`.
 * @param signal - cancellation of the lookup.
 * @returns the resolved absolute executable path.
 * @throws when neither `PATH` nor the per-user installer directory provides the command.
 */
export async function resolveDevecocli(ctx: Context, executable: string, signal: AbortSignal): Promise<string> {
  try {
    return await ctx.subprocess.resolveExecutable(executable, undefined, signal)
  } catch (error) {
    if (executable !== 'devecocli') throw error
    const shim = process.platform === 'win32' ? 'devecocli.cmd' : 'devecocli'
    const perUser = join(homedir(), '.local', 'bin', shim)
    try {
      return await ctx.subprocess.resolveExecutable(perUser, undefined, signal)
    } catch (_notInstalledPerUser) {
      throw new Error(
        `devecocli was not found on PATH and not at ${perUser}. `
        + 'Install the DevEco Code CLI, or set the plugin option `devecocliPath` to its absolute path.',
        { cause: error },
      )
    }
  }
}

/**
 * Run one `devecocli` invocation.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured command name or absolute path.
 * @param args - arguments after the executable.
 * @param options - working directory, cancellation, capture, and deadline.
 * @returns captured streams plus exit facts.
 */
export async function runDevecocli(
  ctx: Context,
  executable: string,
  args: readonly string[],
  options: DevecocliOptions,
): Promise<DevecocliResult> {
  const signal = AbortSignal.any([options.signal, AbortSignal.timeout(options.timeoutMs)])
  const invocation = await resolveDevecocliInvocation(ctx, executable, signal)
  const handle = ctx.subprocess.spawn({
    argv: [invocation.program, ...invocation.prefixArgs, ...args],
    cwd: options.cwd,
    stdio: {
      stdin: 'ignore',
      stdout: { maxBytes: options.maxBytes },
      stderr: { maxBytes: options.maxBytes },
    },
    graceMs: GRACE_MS,
    signal,
    env: options.env,
  })
  const outcome = await handle.done
  const stdout = handle.collected.stdout?.readFrom(0)
  const stderr = handle.collected.stderr?.readFrom(0)
  return {
    exitCode: outcome.exitCode,
    signal: outcome.signal,
    stdout: stdout?.text ?? '',
    stderr: stderr?.text ?? '',
    truncated: (stdout?.lossy ?? false) || (stderr?.lossy ?? false),
  }
}

/**
 * Render one invocation as the model-facing report shared by every tool here.
 * @param command - the argument list shown to the model.
 * @param result - captured streams plus exit facts.
 * @returns the report text.
 */
export function formatDevecocliResult(command: readonly string[], result: DevecocliResult): string {
  const status = result.exitCode === 0
    ? 'exit 0'
    : result.exitCode === null ? `ended by ${result.signal ?? 'signal'}` : `exit ${String(result.exitCode)}`
  const body = [
    result.stdout.trim(),
    result.stderr.trim(),
  ].filter(part => part.length > 0).join('\n')
  return [
    `devecocli ${command.join(' ')}`,
    status,
    ...result.truncated ? ['(output truncated to the capture window)'] : [],
    body.length === 0 ? '(no output)' : body,
  ].join('\n')
}
