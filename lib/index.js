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
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import z from '@deepseek-ai/schemastery';
import { registerPrompt } from "./prompt.js";
import { registerSkills } from "./skills.js";
import { registerSpecWrite } from "./spec-write.js";
import { registerHarmonyTools } from "./tools.js";
import { DEFAULT_DECVOCLI_PATH } from "./cli.js";
/** Plugin name registered with the Loader. */
export const name = 'deveco-harmony';
/** Services this plugin needs before it mounts. */
export const inject = ['tools', 'skills', 'systemPrompt', 'subprocess', 'workingDirectory'];
/** Validated configuration for the HarmonyOS capability package. */
export const Config = z.object({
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
    ]).default('rules'),
    devecocliPath: z.string().min(1).default(DEFAULT_DECVOCLI_PATH),
    devecoHome: z.string().min(1),
    toolTimeoutMs: z.number().min(1).default(15 * 60 * 1000),
    maxOutputBytes: z.number().min(1).default(64 * 1024),
});
/**
 * Mount the HarmonyOS capability: bundled skills, prompt section, `devecocli` tools,
 * and the SDD artifact tool.
 * @param ctx - context carrying `ctx.skills`, `ctx.tools`, `ctx.systemPrompt`, `ctx.subprocess`, and `ctx.workingDirectory`.
 * @param config - asset root, prompt mode, and command-line limits.
 */
export function apply(ctx, config = {}) {
    const assetRoot = config.assetRoot ?? fileURLToPath(new URL('../assets/', import.meta.url));
    registerPrompt(ctx, assetRoot, config.prompt ?? 'rules');
    registerSkills(ctx, join(assetRoot, 'skills'));
    registerSpecWrite(ctx);
    registerHarmonyTools(ctx, {
        executable: config.devecocliPath ?? DEFAULT_DECVOCLI_PATH,
        timeoutMs: config.toolTimeoutMs ?? 15 * 60 * 1000,
        maxBytes: config.maxOutputBytes ?? 64 * 1024,
        env: config.devecoHome === undefined ? undefined : { DEVECO_HOME: config.devecoHome },
    });
}
//# sourceMappingURL=index.js.map