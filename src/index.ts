/**
 * HarmonyOS agent capability ported from DevEco Code.
 *
 * Mounting this plugin publishes the six bundled HarmonyOS skills, injects the
 * ArkTS ruleset DevEco Code gives its ArkTS-writing agents, registers the
 * `devecocli`-backed HarmonyOS tools (`harmony_build`, `harmony_run`,
 * `harmony_check`, `harmony_docs`, `harmony_ui`, `arkts_static_check`), and adds
 * the `spec_write` SDD artifact tool. `devecocli` remains the execution surface,
 * exactly as upstream.
 * @module dsh-deveco-code
 */

import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import z from '@deepseek-ai/schemastery'
import { registerPrompt, type PromptMode } from './prompt.ts'
import { registerSkills } from './skills.ts'
import { registerSpecWrite } from './spec-write.ts'
import { registerHarmonyTools } from './tools.ts'
import { DEFAULT_DECVOCLI_PATH } from './cli.ts'

/** Plugin name registered with the Loader. */
export const name = 'deveco-harmony'

/** Services this plugin needs before it mounts. */
export const inject = ['tools', 'skills', 'systemPrompt', 'subprocess', 'workingDirectory']

/** Deployment-varying choices for the bundled HarmonyOS assets and command line. */
export interface Config {
  /** Absolute directory holding `skills/` and `prompts/`; defaults to this package's `assets/`. */
  assetRoot?: string
  /**
   * Prompt text to inject: `rules` publishes DevEco Code's ArkTS ruleset; `full`
   * prepends the DSH-native build prompt; `debug`, `ask`, and `dfx` prepend
   * their DSH-adapted agent prompts. The retired upstream modes (`plan`,
   * `explore`, `goal`, `spec-implementation`, `spec-verify`) are compatibility
   * aliases that inject the ruleset only, and `none` publishes nothing.
   */
  prompt?: PromptMode
  /**
   * `devecocli` command name or absolute path resolved through `ctx.subprocess`,
   * or an `npm:<name>@<version>` spec run through `npx --yes`. Defaults to
   * {@link DEFAULT_DECVOCLI_PATH} (`1.3.14-alpha`).
   */
  devecocliPath?: string
  /**
   * DevEco Studio installation root passed to `devecocli` as `DEVECO_HOME`.
   * Omit to inherit the host's own value; there is deliberately no guessed default,
   * because the application directory differs per operating system and per install.
   */
  devecoHome?: string
  /** Deadline for one `devecocli` invocation in milliseconds. */
  toolTimeoutMs?: number
  /** Per-stream output capture window in bytes. */
  maxOutputBytes?: number
}

/** Validated configuration for the HarmonyOS capability package. */
export const Config: z<Config> = z.object({
  assetRoot: z.string().min(1),
  prompt: z.union([
    'rules',
    'full',
    'none',
    'debug',
    'ask',
    'plan',
    'explore',
    'dfx',
    'goal',
    'spec-implementation',
    'spec-verify',
  ] as const).default('rules'),
  devecocliPath: z.string().min(1).default(DEFAULT_DECVOCLI_PATH),
  devecoHome: z.string().min(1),
  toolTimeoutMs: z.number().min(1).default(15 * 60 * 1000),
  maxOutputBytes: z.number().min(1).default(64 * 1024),
})

/**
 * Mount the HarmonyOS capability: bundled skills, prompt section, `devecocli` tools,
 * and the SDD artifact tool.
 * @param ctx - context carrying `ctx.skills`, `ctx.tools`, `ctx.systemPrompt`, `ctx.subprocess`, and `ctx.workingDirectory`.
 * @param config - asset root, prompt mode, and command-line limits.
 */
export function apply(ctx: Context, config: Config = {}): void {
  const assetRoot = config.assetRoot ?? fileURLToPath(new URL('../assets/', import.meta.url))
  registerPrompt(ctx, assetRoot, config.prompt ?? 'rules')
  registerSkills(ctx, join(assetRoot, 'skills'))
  registerSpecWrite(ctx)
  registerHarmonyTools(ctx, {
    executable: config.devecocliPath ?? DEFAULT_DECVOCLI_PATH,
    timeoutMs: config.toolTimeoutMs ?? 15 * 60 * 1000,
    maxBytes: config.maxOutputBytes ?? 64 * 1024,
    env: config.devecoHome === undefined ? undefined : { DEVECO_HOME: config.devecoHome },
  })
}
