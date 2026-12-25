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
import type { Context } from '@deepseek-ai/cordis';
/**
 * Prompt text this package injects. `rules` and the retired upstream modes
 * publish the ArkTS ruleset; `full` prepends the DSH-native build prompt;
 * `debug`, `ask`, and `dfx` prepend their DSH-adapted agent prompt; `none`
 * publishes nothing.
 */
export type PromptMode = 'rules' | 'full' | 'none' | 'debug' | 'ask' | 'plan' | 'explore' | 'dfx'
/** Retained as a ruleset-only compatibility alias: upstream removed the `goal` agent. */
 | 'goal' | 'spec-implementation' | 'spec-verify';
/** Section name; stable so a host can shadow or inspect it. */
export declare const PROMPT_SECTION_NAME = "deveco:harmony";
/**
 * Compose the section text for one prompt mode.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - `full` prepends the DSH-native build prompt, `debug`/`ask`/`dfx`
 *   prepend their DSH-adapted prompt; every other non-`none` mode injects the
 *   ArkTS ruleset only.
 * @returns the section text, or an empty string when this mode contributes nothing.
 */
export declare function promptText(assetRoot: string, mode: PromptMode): string;
/**
 * Register the HarmonyOS prompt section on this agent's prompt registry.
 * @param ctx - context carrying `ctx.systemPrompt`.
 * @param assetRoot - absolute `assets/` directory.
 * @param mode - which DSH prompt mode to inject.
 */
export declare function registerPrompt(ctx: Context, assetRoot: string, mode: PromptMode): void;
//# sourceMappingURL=prompt.d.ts.map