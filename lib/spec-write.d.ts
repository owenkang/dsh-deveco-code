/**
 * `spec_write` — create one SDD workflow artifact and validate its section layout.
 *
 * Ports DevEco Code's `spec_write` tool: it writes only new spec artifacts
 * (`spec.md`, `plan.md`, `tasks.md`), then appends the same structural report
 * produced by the upstream document validator when the file name identifies a
 * known artifact kind.
 * @module dsh-deveco-code/spec-write
 */
import type { Context } from '@deepseek-ai/cordis';
/**
 * Register the `spec_write` tool.
 * @param ctx - context carrying `ctx.tools` and `ctx.workingDirectory`.
 */
export declare function registerSpecWrite(ctx: Context): void;
//# sourceMappingURL=spec-write.d.ts.map