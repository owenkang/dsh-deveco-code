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
import type { Context } from '@deepseek-ai/cordis';
/** Runtime choices shared by every `devecocli` tool. */
export interface ToolOptions {
    /** Command name or absolute path resolved through `ctx.subprocess`. */
    readonly executable: string;
    /** Per-stream capture window in bytes. */
    readonly maxBytes?: number;
    /** Deadline for one invocation. */
    readonly timeoutMs?: number;
    /** Extra child environment entries, such as `DEVECO_HOME`. */
    readonly env?: NodeJS.ProcessEnv | undefined;
}
/**
 * Register every `devecocli`-backed HarmonyOS tool.
 * @param ctx - context carrying `ctx.tools`, `ctx.subprocess`, and `ctx.workingDirectory`.
 * @param options - executable and per-invocation limits.
 */
export declare function registerHarmonyTools(ctx: Context, options: ToolOptions): void;
//# sourceMappingURL=tools.d.ts.map