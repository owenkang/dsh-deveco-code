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
 * Default `devecocliPath`: the CLI version synchronized with the bundled
 * `deveco-cli` skill, fetched on demand through `npx --yes`. A local
 * `devecocli` command can still be selected through the plugin option.
 */
export declare const DEFAULT_DECVOCLI_PATH = "npm:@deveco/deveco-cli@1.3.14-alpha";
/** Parsed form of the configured `devecocliPath`. */
export type DevecocliTarget = {
    readonly kind: 'command';
    readonly command: string;
} | {
    readonly kind: 'npm';
    readonly spec: string;
};
/** Resolved process plus any fixed arguments that must precede the tool arguments. */
export interface DevecocliInvocation {
    readonly program: string;
    readonly prefixArgs: readonly string[];
}
/**
 * Classify the configured `devecocliPath`. Values starting with `npm:` name a
 * pinned npm package version run through `npx --yes`; every other value is a
 * command name or absolute path resolved through `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value.
 * @returns the parsed target.
 * @throws when an `npm:` value is not an exact-version package spec.
 */
export declare function devecocliTarget(executable: string): DevecocliTarget;
/**
 * Resolve the process that runs one `devecocli` invocation. For `npm:` specs
 * the process is `npx` with `--yes <package>@<version>` before the arguments.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value.
 * @param signal - cancellation of the lookup.
 * @returns the executable path and any prefix arguments.
 */
export declare function resolveDevecocliInvocation(ctx: Context, executable: string, signal: AbortSignal): Promise<DevecocliInvocation>;
/**
 * Locate the `devecocli` executable.
 *
 * A bare name is resolved on `PATH` first, which is how a shell, a version
 * manager, or the official installer all expose the command. When `PATH` has no
 * match, the official installer's per-user location is tried rather than guessed
 * per operating system: `~/.local/bin/devecocli`, plus the `.cmd` shim on
 * Windows. A configured absolute path skips both steps.
 * @param ctx - context carrying `ctx.subprocess`.
 * @param executable - configured `devecocliPath` value: command name, absolute path, or `npm:<name>@<version>`.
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