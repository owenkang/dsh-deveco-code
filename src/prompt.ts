/**
 * HarmonyOS prompt sections ported from DevEco Code.
 *
 * DevEco Code assembles its system prompt from one agent prompt file plus a
 * platform ruleset that is injected only for ArkTS-writing agents. This module
 * publishes the same text through `ctx.systemPrompt` so an agent composed with
 * this plugin receives the HarmonyOS ruleset at the same position it occupies
 * upstream: after first-party guidance and before the deployment persona suffix.
 * @module dsh-deveco-code/prompt
 */

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'

/**
 * Which upstream prompt text this package injects. `rules` is the ArkTS ruleset;
 * every named mode publishes that upstream agent prompt followed by the ruleset.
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
  /** Retained for configuration compatibility: upstream removed the `goal` agent. */
  | 'goal'
  | 'spec-implementation'
  | 'spec-verify'

/** Section order between first-party guidance and the deployment persona suffix. */
const HARMONY_SECTION_ORDER = 10100

/** Section name; stable so a host can shadow or inspect it. */
export const PROMPT_SECTION_NAME = 'deveco:harmony'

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
 * @param mode - `rules` injects the ArkTS ruleset, `full` prepends the complete
 *   DevEco Code agent prompt, `none` contributes nothing.
 * @returns the section text, or an empty string when this mode contributes nothing.
 */
export function promptText(assetRoot: string, mode: PromptMode): string {
  if (mode === 'none') return ''
  const rules = readAsset(assetRoot, 'prompts/rules/common.txt').trim()
  if (mode === 'rules') return rules
  const agentPrompt = readAsset(assetRoot, `prompts/${mode === 'full' ? 'build' : mode}.txt`).trim()
  return `${agentPrompt}\n\n${rules}`
}

/**
 * Register the HarmonyOS prompt section on this agent's prompt registry.
 * @param ctx - context carrying `ctx.systemPrompt`.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - which upstream prompt text to inject.
 */
export function registerPrompt(ctx: Context, assetRoot: string, mode: PromptMode): void {
  const text = promptText(assetRoot, mode)
  if (text.length === 0) return
  // The upstream text contains literal `{{…}}`-looking prose; interpolate is off
  // so template resolution cannot fail an unrelated assembly.
  ctx.systemPrompt.section({ name: PROMPT_SECTION_NAME, order: HARMONY_SECTION_ORDER, text, interpolate: false })
}
