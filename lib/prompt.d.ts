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
import type { Context } from '@deepseek-ai/cordis';
/**
 * Which upstream prompt text this package injects. `rules` is the ArkTS ruleset;
 * every named mode publishes that upstream agent prompt followed by the ruleset.
 */
export type PromptMode = 'rules' | 'full' | 'none' | 'debug' | 'ask' | 'plan' | 'explore' | 'dfx'
/** Retained for configuration compatibility: upstream removed the `goal` agent. */
 | 'goal' | 'spec-implementation' | 'spec-verify';
/** Section name; stable so a host can shadow or inspect it. */
export declare const PROMPT_SECTION_NAME = "deveco:harmony";
/**
 * Compose the section text for one prompt mode.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - `rules` injects the ArkTS ruleset, `full` prepends the complete
 *   DevEco Code agent prompt, `none` contributes nothing.
 * @returns the section text, or an empty string when this mode contributes nothing.
 */
export declare function promptText(assetRoot: string, mode: PromptMode): string;
/**
 * Register the HarmonyOS prompt section on this agent's prompt registry.
 * @param ctx - context carrying `ctx.systemPrompt`.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - which upstream prompt text to inject.
 */
export declare function registerPrompt(ctx: Context, assetRoot: string, mode: PromptMode): void;
//# sourceMappingURL=prompt.d.ts.map