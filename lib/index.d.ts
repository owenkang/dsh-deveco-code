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
import type { Context } from '@deepseek-ai/cordis';
import z from '@deepseek-ai/schemastery';
import { type PromptMode } from './prompt.ts';
/** Plugin name registered with the Loader. */
export declare const name = "deveco-harmony";
/** Services this plugin needs before it mounts. */
export declare const inject: string[];
/** Deployment-varying choices for the bundled HarmonyOS assets and command line. */
export interface Config {
    /** Absolute directory holding `skills/` and `prompts/`; defaults to this package's `assets/`. */
    assetRoot?: string;
    /**
     * Prompt text to inject: `rules` publishes DevEco Code's ArkTS ruleset; `full`
     * prepends the DSH-native build prompt; `debug`, `ask`, and `dfx` prepend
     * their DSH-adapted agent prompts. The retired upstream modes (`plan`,
     * `explore`, `goal`, `spec-implementation`, `spec-verify`) are compatibility
     * aliases that inject the ruleset only, and `none` publishes nothing.
     */
    prompt?: PromptMode;
    /**
     * `devecocli` command name or absolute path resolved through `ctx.subprocess`,
     * or an `npm:<name>@<version>` spec run through `npx --yes`. Defaults to
     * {@link DEFAULT_DECVOCLI_PATH} (`1.3.14-alpha`).
     */
    devecocliPath?: string;
    /**
     * DevEco Studio installation root passed to `devecocli` as `DEVECO_HOME`.
     * Omit to inherit the host's own value; there is deliberately no guessed default,
     * because the application directory differs per operating system and per install.
     */
    devecoHome?: string;
    /** Deadline for one `devecocli` invocation in milliseconds. */
    toolTimeoutMs?: number;
    /** Per-stream output capture window in bytes. */
    maxOutputBytes?: number;
}
/** Validated configuration for the HarmonyOS capability package. */
export declare const Config: z<Config>;
/**
 * Mount the HarmonyOS capability: bundled skills, prompt section, `devecocli` tools,
 * and the SDD artifact tool.
 * @param ctx - context carrying `ctx.skills`, `ctx.tools`, `ctx.systemPrompt`, `ctx.subprocess`, and `ctx.workingDirectory`.
 * @param config - asset root, prompt mode, and command-line limits.
 */
export declare function apply(ctx: Context, config?: Config): void;
//# sourceMappingURL=index.d.ts.map