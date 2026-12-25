/**
 * `arkts_static_check` — check one complete ArkTS code block with `devecocli check arkts`
 * inside a throwaway scratch project.
 *
 * Ported from DevEco Code's ask-mode checker. The user's project is never written:
 * the snippet and a minimal build profile live in a temporary directory that is
 * removed when the call settles, and `devecocli` runs with that directory as its
 * working directory. The gateway/stdio permission of the upstream tool has no DSH
 * counterpart; the tool is registered for every preset that mounts this package.
 * @module dsh-deveco-code/arkts-check
 */
import type { Context } from '@deepseek-ai/cordis';
/** Upstream checker deadline, independent of the longer build/run tool deadline. */
export declare const ARKTS_CHECK_TIMEOUT_MS = 20000;
/** Captured streams and exit facts needed to classify one checker run. */
export interface ArktsCheckReport {
    readonly exitCode: number | null;
    readonly signal: string | null;
    readonly stdout: string;
    readonly stderr: string;
}
/** Three-way checker outcome: clean, diagnostics to fix, or the checker itself failed. */
export type ArktsCheckOutcome = {
    readonly status: 'ok';
    readonly output: string;
} | {
    readonly status: 'errors';
    readonly diagnostics: readonly string[];
    readonly output: string;
} | {
    readonly status: 'failed';
    readonly output: string;
};
/** Executable and limits shared with the other `devecocli` tools. */
export interface ArktsCheckOptions {
    /** Command name or absolute path resolved through `ctx.subprocess`. */
    readonly executable: string;
    /** Per-stream capture window in bytes. */
    readonly maxBytes?: number;
    /** Longest checker run in milliseconds; capped at {@link ARKTS_CHECK_TIMEOUT_MS}. */
    readonly timeoutMs?: number;
    /** Extra child environment entries, such as `DEVECO_HOME`. */
    readonly env?: NodeJS.ProcessEnv | undefined;
}
/**
 * Classify one checker invocation. Mirrors the upstream parser: success is exit 0
 * (or the checker's `No errors found` line); a signal-terminated or mid-output
 * killed run is never allowed to read as passed; diagnostics come only from
 * `.ets:line:column - error|warning: ...` lines.
 * @param report - captured streams and exit facts.
 * @returns the outcome with its model-facing output.
 */
export declare function classifyArktsCheck(report: ArktsCheckReport): ArktsCheckOutcome;
/**
 * Run one checker invocation in a fresh scratch project and always remove it.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param options - executable and limits.
 * @param code - the single complete ArkTS block to check.
 * @param signal - caller cancellation.
 * @returns the classified outcome, or throws only when the caller aborted.
 */
export declare function runArktsCheck(ctx: Context, options: ArktsCheckOptions, code: string, signal: AbortSignal): Promise<ArktsCheckOutcome>;
/**
 * Register the `arkts_static_check` tool on `ctx.tools`.
 * @param ctx - context carrying `ctx.tools` and `ctx.subprocess`.
 * @param options - executable and limits shared with the other `devecocli` tools.
 */
export declare function registerArktsStaticCheck(ctx: Context, options: ArktsCheckOptions): void;
//# sourceMappingURL=arkts-check.d.ts.map