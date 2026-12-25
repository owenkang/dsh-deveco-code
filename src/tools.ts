/**
 * `devecocli` tools: build, run, checks, documentation search, device UI control,
 * and the scratch-project `arkts_static_check` verifier.
 *
 * DevEco Code reaches these through its shell tool. This package exposes them as
 * tools so the model gets the command line it already documents in the bundled
 * `deveco-cli` skill, with bounded output and a deadline, and so a HarmonyOS task
 * never depends on the deployment's shell reaching `PATH` by accident.
 * @module dsh-deveco-code/tools
 */

import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-working-directory'
import { defineTool } from '@deepseek-ai/dsh-tools'
import { registerArktsStaticCheck } from './arkts-check.ts'
import {
  DEFAULT_MAX_BYTES,
  DEFAULT_TIMEOUT_MS,
  formatDevecocliResult,
  runDevecocli,
  type DevecocliResult,
} from './cli.ts'

/** Runtime choices shared by every `devecocli` tool. */
export interface ToolOptions {
  /** Command name or absolute path resolved through `ctx.subprocess`. */
  readonly executable: string
  /** Per-stream capture window in bytes. */
  readonly maxBytes?: number
  /** Deadline for one invocation. */
  readonly timeoutMs?: number
  /** Extra child environment entries, such as `DEVECO_HOME`. */
  readonly env?: NodeJS.ProcessEnv | undefined
}

interface ToolOutcome {
  readonly output: string
  readonly exitCode: number
  readonly truncated: boolean
}

/** Shared canonical output schema: one report plus exit facts. */
const OUTPUT_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  properties: {
    output: { type: 'string', required: true },
    exitCode: { type: 'number', required: true },
    truncated: { type: 'boolean', required: true },
  },
} as const

/**
 * Run one command and project it to the shared tool result.
 * @param ctx - context carrying `ctx.subprocess` and `ctx.workingDirectory`.
 * @param options - executable and per-invocation limits.
 * @param args - arguments after `devecocli`.
 * @param cwd - resolved working directory for the child.
 * @param signal - caller cancellation.
 * @returns the tool result.
 */
/**
 * Resolve the working directory for one call.
 * @param ctx - context carrying `ctx.workingDirectory`.
 * @param exec - execution identity and cancellation.
 * @returns the agent working directory, or the process directory outside an agent.
 */
async function cwdOf(
  ctx: Context,
  exec: { readonly agent?: Parameters<Context['workingDirectory']['ensure']>[0]; readonly signal: AbortSignal },
): Promise<string> {
  if (exec.agent === undefined) return process.cwd()
  return ctx.workingDirectory.ensure(exec.agent, exec.signal)
}

async function invoke(
  ctx: Context,
  options: ToolOptions,
  args: readonly string[],
  cwd: string,
  signal: AbortSignal,
): Promise<ToolOutcome> {
  const result: DevecocliResult = await runDevecocli(ctx, options.executable, args, {
    cwd,
    signal,
    maxBytes: options.maxBytes ?? DEFAULT_MAX_BYTES,
    timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
    env: options.env,
  })
  return {
    output: formatDevecocliResult(args, result),
    exitCode: result.exitCode ?? -1,
    truncated: result.truncated,
  }
}

/**
 * Append `--flag value` pairs for the defined arguments.
 * @param args - argument list to extend.
 * @param flags - flag name to value; undefined and empty values are skipped.
 */
function pushFlags(args: string[], flags: Readonly<Record<string, string | undefined>>): void {
  for (const [flag, value] of Object.entries(flags)) {
    if (value === undefined || value.length === 0) continue
    args.push(`--${flag}`, value)
  }
}

/**
 * Register every `devecocli`-backed HarmonyOS tool.
 * @param ctx - context carrying `ctx.tools`, `ctx.subprocess`, and `ctx.workingDirectory`.
 * @param options - executable and per-invocation limits.
 */
export function registerHarmonyTools(ctx: Context, options: ToolOptions): void {
  const build = defineTool({
    name: 'harmony_build',
    description: 'Build (or clean) the HarmonyOS project with devecocli, exactly as `devecocli build` behaves. Run `harmony_check` on edited `.ets` files first, and treat a successful build as the requirement before `harmony_run`.',
    parameters: {
      clean: { type: 'boolean', description: 'Clean build outputs instead of building.' },
      product: { type: 'string', description: 'Product name from build-profile.json5 (default: default).' },
      modules: { type: 'array', items: { type: 'string' }, description: 'Modules to build, each `module` or `module@target`.' },
      buildMode: { type: 'string', description: 'Build mode such as debug or release (default: debug).' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const command: string[] = args.clean === true ? ['clean'] : []
      pushFlags(command, { product: args.product, 'build-mode': args.buildMode })
      if (args.modules !== undefined && args.modules.length > 0) {
        command.push('--modules', ...args.modules)
      }
      return invoke(ctx, options, ['build', ...command], await cwdOf(ctx, exec), exec.signal)
    },
    presentCall(args) {
      return {
        card: 'generic',
        title: args.clean === true ? 'devecocli build clean' : 'devecocli build',
        kind: 'execute',
        rawInput: 'devecocli build',
      }
    },
  })

  const run = defineTool({
    name: 'harmony_run',
    description: 'Build and deploy the HarmonyOS app on a connected device or emulator with devecocli. Prefer a connected physical device over an emulator. `harmony_build` must succeed before `harmony_run --skip-build` is meaningful.',
    parameters: {
      module: { type: 'array', items: { type: 'string' }, description: 'Modules to run, each `module` or `module@target`.' },
      device: { type: 'string', description: 'Target device name or serial; omit to let devecocli pick the only one.' },
      product: { type: 'string', description: 'Product name (default: default).' },
      buildMode: { type: 'string', description: 'debug or release (default: debug).' },
      ability: { type: 'string', description: 'Ability name to launch.' },
      uninstall: { type: 'boolean', description: 'Uninstall the existing app before installing.' },
      skipBuild: { type: 'boolean', description: 'Deploy existing artifacts without rebuilding.' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const command: string[] = []
      if (args.module !== undefined && args.module.length > 0) command.push('--module', ...args.module)
      pushFlags(command, {
        device: args.device,
        product: args.product,
        'build-mode': args.buildMode,
        ability: args.ability,
      })
      if (args.uninstall === true) command.push('--uninstall')
      if (args.skipBuild === true) command.push('--skip-build')
      return invoke(ctx, options, ['run', ...command], await cwdOf(ctx, exec), exec.signal)
    },
    presentCall(args) {
      return {
        card: 'generic',
        title: args.skipBuild === true ? 'devecocli run --skip-build' : 'devecocli run',
        kind: 'execute',
        rawInput: 'devecocli run',
      }
    },
  })

  const check = defineTool({
    name: 'harmony_check',
    description: 'Run a devecocli project check: `lint` for DevEco Code Linter rules, `compat` for SDK compatibility, or `arkts` for the ArkTS static pre-filter. Pass the remaining CLI arguments through `args`, e.g. ["--file","src/main/ets/pages/Index.ets"]. A clean check never replaces a successful `harmony_build`.',
    parameters: {
      action: { type: 'string', required: true, description: 'lint, compat, or arkts.' },
      args: { type: 'array', items: { type: 'string' }, description: 'Extra arguments passed through to the check subcommand.' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const extra = args.args ?? []
      return invoke(ctx, options, ['check', args.action, ...extra], await cwdOf(ctx, exec), exec.signal)
    },
    presentCall(args) {
      return { card: 'generic', title: `devecocli check ${args.action}`, kind: 'execute', rawInput: args.action }
    },
  })

  const docs = defineTool({
    name: 'harmony_docs',
    description: 'Search or read HarmonyOS documentation through devecocli. Search first, then read the returned documentId; use it for ArkTS/ArkUI syntax, decorators, lifecycle, build errors, and `@kit.*` APIs instead of answering from memory.',
    parameters: {
      action: { type: 'string', required: true, description: 'search, read, or catalog.' },
      keywords: { type: 'array', items: { type: 'string' }, description: 'Search keywords (action search).' },
      documentId: { type: 'string', description: 'Document id from a previous search (action read).' },
      catalog: { type: 'string', description: 'Catalog name for search (default: all).' },
      limit: { type: 'number', description: 'Maximum search results (default: 10).' },
      format: { type: 'string', description: 'Output format: default or json.' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const command: string[] = ['docs', args.action]
      if (args.action === 'search') {
        command.push(...args.keywords ?? [])
        pushFlags(command, { catalog: args.catalog, format: args.format })
        if (args.limit !== undefined) command.push('--limit', String(args.limit))
      } else if (args.action === 'read') {
        if (args.documentId !== undefined) command.push(args.documentId)
      } else {
        pushFlags(command, { format: args.format })
      }
      return invoke(ctx, options, command, await cwdOf(ctx, exec), exec.signal)
    },
    presentCall(args) {
      return {
        card: 'generic',
        title: `devecocli docs ${args.action}`,
        kind: 'read',
        rawInput: (args.keywords ?? []).join(' '),
      }
    },
  })

  const ui = defineTool({
    name: 'harmony_ui',
    description: 'Inspect or drive the device UI through devecocli: `layout`, `window`, `screenshot`, `click`, `doubleclick`, `longclick`, `swipe`, `fling`, `drag`, `dircfling`, or `text`. Pass the subcommand flags through `args`. Use `layout --format json` to locate a control by id before clicking coordinates.',
    parameters: {
      action: { type: 'string', required: true, description: 'The ui subcommand.' },
      args: { type: 'array', items: { type: 'string' }, description: 'Flags and values passed through to the subcommand.' },
    },
    output: {
      schema: OUTPUT_SCHEMA,
      render: (_args, value) => [{ type: 'text', text: value.output }],
    },
    async execute(args, exec) {
      const extra = args.args ?? []
      return invoke(ctx, options, ['ui', args.action, ...extra], await cwdOf(ctx, exec), exec.signal)
    },
    presentCall(args) {
      return { card: 'generic', title: `devecocli ui ${args.action}`, kind: 'execute', rawInput: args.action }
    },
  })

  for (const tool of [build, run, check, docs, ui]) ctx.tools.register(tool)
  registerArktsStaticCheck(ctx, options)
}
