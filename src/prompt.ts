/**
 * HarmonyOS prompt sections for DeepSeek Harness.
 *
 * The ArkTS ruleset is injected at the same position it occupies upstream:
 * after first-party guidance and before the deployment persona suffix. The
 * `ask`, `debug`, and `dfx` prompts are DSH-adapted versions of the upstream
 * agent prompts; `full` carries a DSH-native build prompt maintained by this
 * package. Retired upstream agent modes are compatibility aliases that inject
 * the ruleset only, so no prompt refers to tools or commands DSH does not have.
 * @module dsh-deveco-code/prompt
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'

/**
 * Prompt text this package injects. `rules` and the retired upstream modes
 * publish the ArkTS ruleset; `full` prepends the DSH-native build prompt;
 * `debug`, `ask`, and `dfx` prepend their DSH-adapted agent prompt; `none`
 * publishes nothing.
 */
export type PromptMode =
  | 'rules'
  | 'full'
  | 'none'
  | 'debug'
  | 'ask'
  | 'plan'
  | 'explore'
  | 'dfx'
  /** Retained as a ruleset-only compatibility alias: upstream removed the `goal` agent. */
  | 'goal'
  | 'spec-implementation'
  | 'spec-verify'

/** Section order between first-party guidance and the deployment persona suffix. */
const HARMONY_SECTION_ORDER = 10100

/** Section name; stable so a host can shadow or inspect it. */
export const PROMPT_SECTION_NAME = 'deveco:harmony'

/** Prompt files prepended to the ruleset for the DSH-maintained modes. */
const AGENT_PROMPT_FILES: Partial<Record<PromptMode, string>> = {
  full: 'prompts/build.txt',
  debug: 'prompts/debug.txt',
  ask: 'prompts/ask.txt',
  dfx: 'prompts/dfx.txt',
}

/**
 * Read one bundled prompt file.
 * @param assetRoot - absolute `assets/` directory.
 * @param relativePath - path below `assets/`, using `/` separators.
 * @returns the file text.
 */
function readAsset(assetRoot: string, relativePath: string): string {
  return readFileSync(join(assetRoot, ...relativePath.split('/')), 'utf8')
}

/**
 * Compose the section text for one prompt mode.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - `full` prepends the DSH-native build prompt, `debug`/`ask`/`dfx`
 *   prepend their DSH-adapted prompt; every other non-`none` mode injects the
 *   ArkTS ruleset only.
 * @returns the section text, or an empty string when this mode contributes nothing.
 */
export function promptText(assetRoot: string, mode: PromptMode): string {
  if (mode === 'none') return ''
  const rules = readAsset(assetRoot, 'prompts/rules/common.txt').trim()
  const file = AGENT_PROMPT_FILES[mode]
  if (file === undefined) return rules
  const agentPrompt = readAsset(assetRoot, file).trim()
  return `${agentPrompt}\n\n${rules}`
}

/**
 * Register the HarmonyOS prompt section on this agent's prompt registry.
 * @param ctx - context carrying `ctx.systemPrompt`.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - which DSH prompt mode to inject.
 */
export function registerPrompt(ctx: Context, assetRoot: string, mode: PromptMode): void {
  const text = promptText(assetRoot, mode)
  if (text.length === 0) return
  // The injected text may contain literal `{{…}}`-looking prose; interpolate is off
  // so template resolution cannot fail an unrelated assembly.
  ctx.systemPrompt.section({ name: PROMPT_SECTION_NAME, order: HARMONY_SECTION_ORDER, text, interpolate: false })
}
