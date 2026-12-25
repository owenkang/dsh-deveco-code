/**
 * `arkts_static_check` — check one complete ArkTS code block with `devecocli check arkts`
 * inside a throwaway scratch project.
 *
 * Ported from DevEco Code's ask-mode checker. The user's project is never written:
 * the snippet and a minimal build profile live in a temporary directory that is
 * removed when the call settles, and `devecocli` runs with that directory as its
 * working directory. The gateway/stdio permission of the upstream tool has no DSH
 * counterpart; the tool is registered for every preset that mounts this package.
 * @module dsh-deveco-code/arkts-check
 */

import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { DEFAULT_MAX_BYTES, runDevecocli, type DevecocliResult } from './cli.ts'

/** Minimal project profile the checker needs; matches the upstream scratch project. */
const BUILD_PROFILE = '{"app":{"signingConfigs":[],"products":[{"name":"default","compatibleSdkVersion":"5.0.0(12)","runtimeOS":"HarmonyOS"}]},"modules":[{"name":"entry","srcPath":"./"}]}'

/** Upstream checker deadline, independent of the longer build/run tool deadline. */
export const ARKTS_CHECK_TIMEOUT_MS = 20_000

const ANSI = /\x1b\[[0-9;]*m/g
const DIAGNOSTIC_LINE = /^.*?\.ets:\d+:\d+\s+-\s+(?:error|warning):\s+.+$/gm

const DESCRIPTION = `Run a static ArkTS check on ONE complete .ets code block via \`devecocli check arkts\`, inside an isolated throwaway scratch project — the user's project is never touched or modified
- Pass exactly ONE block in the \`code\` parameter: imports, decorators, and component code, exactly as planned for the answer. When the answer has several complete blocks, check only the primary one — never concatenate several blocks into a single \`code\` value
- Only for complete, standalone, runnable ArkTS blocks — do NOT call it for non-complete fragments, illustrative snippets (structural demos, \`...\` omissions), pseudocode, or config-only blocks (module.json5, build-profile.json5, oh-package.json5 and other non-.ets configuration): they cannot compile standalone and the check would report spurious errors
- Call it at most ONCE per question, during the knowledge-answer verification step; after fixing reported errors, do NOT call it again
- Returns "ArkTS check passed" when the block has no static errors; otherwise returns line/column diagnostics to fix in the final code block`

/** Captured streams and exit facts needed to classify one checker run. */
export interface ArktsCheckReport {
  readonly exitCode: number | null
  readonly signal: string | null
  readonly stdout: string
  readonly stderr: string
}

/** Three-way checker outcome: clean, diagnostics to fix, or the checker itself failed. */
export type ArktsCheckOutcome =
  | { readonly status: 'ok'; readonly output: string }
  | { readonly status: 'errors'; readonly diagnostics: readonly string[]; readonly output: string }
  | { readonly status: 'failed'; readonly output: string }

/** Executable and limits shared with the other `devecocli` tools. */
export interface ArktsCheckOptions {
  /** Command name or absolute path resolved through `ctx.subprocess`. */
  readonly executable: string
  /** Per-stream capture window in bytes. */
  readonly maxBytes?: number
  /** Longest checker run in milliseconds; capped at {@link ARKTS_CHECK_TIMEOUT_MS}. */
  readonly timeoutMs?: number
  /** Extra child environment entries, such as `DEVECO_HOME`. */
  readonly env?: NodeJS.ProcessEnv | undefined
}

/** Render the model-facing failure when the checker could not produce a verdict. */
function failedOutput(reason: string): string {
  return `The ArkTS checker failed to run (${reason || 'unknown error'}). Proceed without the check.`
}

/**
 * Classify one checker invocation. Mirrors the upstream parser: success is exit 0
 * (or the checker's `No errors found` line); a signal-terminated or mid-output
 * killed run is never allowed to read as passed; diagnostics come only from
 * `.ets:line:column - error|warning: ...` lines.
 * @param report - captured streams and exit facts.
 * @returns the outcome with its model-facing output.
 */
export function classifyArktsCheck(report: ArktsCheckReport): ArktsCheckOutcome {
  const clean = (text: string): string => text.replace(ANSI, '').replace(/\r\n/g, '\n')
  const stdout = clean(report.stdout).trim()
  const stderr = clean(report.stderr).trim()
  if (report.signal !== null) return { status: 'failed', output: failedOutput(`checker terminated by ${report.signal}`) }
  if (report.exitCode === null) {
    return { status: 'failed', output: failedOutput(`checker timed out after ${ARKTS_CHECK_TIMEOUT_MS / 1000}s`) }
  }
  const combined = `${stdout}\n${stderr}`
  if (report.exitCode === 0 || /No errors found/u.test(combined)) {
    return { status: 'ok', output: 'ArkTS check passed: no static errors in the code block. Emit it as planned.' }
  }
  const diagnostics = combined.match(DIAGNOSTIC_LINE) ?? []
  if (diagnostics.length === 0) return { status: 'failed', output: failedOutput(stderr || stdout || `checker exited with code ${report.exitCode}`) }
  return {
    status: 'errors',
    diagnostics,
    output: `ArkTS check found ${diagnostics.length} error(s):\n${diagnostics.join('\n')}\nFix these in the code block you emit. Do not call arkts_static_check again.`,
  }
}

/**
 * Run one checker invocation in a fresh scratch project and always remove it.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param options - executable and limits.
 * @param code - the single complete ArkTS block to check.
 * @param signal - caller cancellation.
 * @returns the classified outcome, or throws only when the caller aborted.
 */
export async function runArktsCheck(
  ctx: Context,
  options: ArktsCheckOptions,
  code: string,
  signal: AbortSignal,
): Promise<ArktsCheckOutcome> {
  const workspace = await mkdtemp(join(tmpdir(), 'dsh-deveco-arkts-'))
  const timeoutMs = Math.max(1, Math.min(options.timeoutMs ?? ARKTS_CHECK_TIMEOUT_MS, ARKTS_CHECK_TIMEOUT_MS))
  try {
    await writeFile(join(workspace, 'build-profile.json5'), BUILD_PROFILE, 'utf8')
    const snippet = join(workspace, 'snippet.ets')
    await writeFile(snippet, code, 'utf8')
    let result: DevecocliResult
    try {
      result = await runDevecocli(ctx, options.executable, ['check', 'arkts', snippet, '--project', workspace], {
        cwd: workspace,
        signal,
        maxBytes: options.maxBytes ?? DEFAULT_MAX_BYTES,
        timeoutMs,
        env: options.env,
      })
    } catch (error) {
      if (signal.aborted) throw error
      return { status: 'failed', output: failedOutput(error instanceof Error ? error.message : String(error)) }
    }
    return classifyArktsCheck(result)
  } finally {
    await rm(workspace, { recursive: true, force: true }).catch(() => undefined)
  }
}

/**
 * Register the `arkts_static_check` tool on `ctx.tools`.
 * @param ctx - context carrying `ctx.tools` and `ctx.subprocess`.
 * @param options - executable and limits shared with the other `devecocli` tools.
 */
export function registerArktsStaticCheck(ctx: Context, options: ArktsCheckOptions): void {
  ctx.tools.register(defineTool({
    name: 'arkts_static_check',
    description: DESCRIPTION,
    parameters: {
      code: {
        type: 'string',
        required: true,
        description: 'The ONE complete ArkTS code block to check — imports, decorators, and component code, exactly as planned for the answer. Never concatenate several blocks into this value.',
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          output: { type: 'string', required: true },
        },
      },
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const outcome = await runArktsCheck(ctx, options, args.code, exec.signal)
      return { output: outcome.output }
    },
    presentCall() {
      return { card: 'generic', title: 'ArkTS static check', kind: 'read', rawInput: 'arkts_static_check' }
    },
  }))
}
