/**
 * `devecocli` execution layer for the HarmonyOS tools.
 *
 * DevEco Code drives the same command line through its shell tool. This module
 * gives the package's tools one place that resolves the executable, spawns it
 * through `ctx.subprocess`, bounds captured output, and reports exit facts, so a
 * tool result reads like the shell output the upstream agent sees.
 * @module dsh-deveco-code/cli
 */
import type { Context } from '@deepseek-ai/cordis';
/** Captured result of one `devecocli` invocation. */
export interface DevecocliResult {
    /** Direct command exit code, or null when a signal ended it. */
    readonly exitCode: number | null;
    /** Terminating signal, or null on a normal exit. */
    readonly signal: string | null;
    /** Captured standard output. */
    readonly stdout: string;
    /** Captured standard error. */
    readonly stderr: string;
    /** True when either stream outgrew its capture window. */
    readonly truncated: boolean;
}
/** Limits for one invocation. */
export interface DevecocliOptions {
    /** Working directory for the child process. */
    readonly cwd: string;
    /** Caller cancellation; also ends the child's process range. */
    readonly signal: AbortSignal;
    /** Per-stream capture window in bytes. */
    readonly maxBytes: number;
    /** Deadline applied on top of the caller signal. */
    readonly timeoutMs: number;
    /** Extra environment entries for the child, such as `DEVECO_HOME`; omitted entries inherit the host. */
    readonly env?: NodeJS.ProcessEnv | undefined;
}
/** Capture window used when the caller does not narrow it. */
export declare const DEFAULT_MAX_BYTES: number;
/** Deadline used when the caller does not set one. */
export declare const DEFAULT_TIMEOUT_MS: number;
/**
 * Locate the `devecocli` executable.
 *
 * A bare name is resolved on `PATH` first, which is how a shell, a version
 * manager, or the official installer all expose the command. When `PATH` has no
 * match, the official installer's per-user location is tried rather than guessed
 * per operating system: `~/.local/bin/devecocli`, plus the `.cmd` shim on
 * Windows. A configured absolute path skips both steps.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured command name or absolute path.
 * @param signal - cancellation of the lookup.
 * @returns the resolved absolute executable path.
 * @throws when neither `PATH` nor the per-user installer directory provides the command.
 */
export declare function resolveDevecocli(ctx: Context, executable: string, signal: AbortSignal): Promise<string>;
/**
 * Run one `devecocli` invocation.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured command name or absolute path.
 * @param args - arguments after the executable.
 * @param options - working directory, cancellation, capture, and deadline.
 * @returns captured streams plus exit facts.
 */
export declare function runDevecocli(ctx: Context, executable: string, args: readonly string[], options: DevecocliOptions): Promise<DevecocliResult>;
/**
 * Render one invocation as the model-facing report shared by every tool here.
 * @param command - the argument list shown to the model.
 * @param result - captured streams plus exit facts.
 * @returns the report text.
 */
export declare function formatDevecocliResult(command: readonly string[], result: DevecocliResult): string;
//# sourceMappingURL=cli.d.ts.map