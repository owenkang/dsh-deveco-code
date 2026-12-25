/**
 * HarmonyOS skill provider.
 *
 * Ports DevEco Code's `resources/skills` directory into this harness: every bundled
 * skill folder under the assets root is published through `ctx.skills` with its
 * original description and body, and project skills committed to
 * `.deveco/skill(s)/**\/SKILL.md` are discovered on each directory lookup, so the
 * model-facing catalog and loaded instructions match the upstream agent.
 * @module dsh-deveco-code/skills
 */
import type { Context } from '@deepseek-ai/cordis';
import { type SkillCandidate } from '@deepseek-ai/dsh-skill';
/** Provider name this package registers on the skill registry. */
export declare const PROVIDER_NAME = "dsh-deveco-code";
/** Project skills outrank bundled skills so a repository can replace one by name. */
export declare const PROJECT_SKILL_RANK = 100;
interface ParsedSkill {
    readonly name: string;
    readonly description: string;
    readonly content: string;
}
/**
 * Split one `SKILL.md` into its YAML frontmatter values and instruction body.
 * @param raw - file contents including the leading frontmatter block.
 * @param path - source path used in diagnostics.
 * @returns the declared name and description plus the body after the frontmatter.
 */
export declare function parseSkillDocument(raw: string, path: string): ParsedSkill;
/**
 * Discover every skill shipped in the assets directory.
 * @param assetRoot - absolute path to the `skills` directory.
 * @returns candidates ordered by folder name, carrying their parsed frontmatter.
 */
export declare function discoverSkills(assetRoot: string): SkillCandidate[];
/**
 * Discover project skills from `.deveco/skill` and `.deveco/skills` directories
 * between `cwd` and its Git worktree root. Malformed, unreadable, or
 * non-kebab-case project skills are skipped so one bad manifest cannot hide the
 * rest of the catalog. Symbolic links are not followed.
 * @param cwd - working directory of the current lookup.
 * @param signal - optional cancellation.
 * @returns candidates carrying their manifest paths as locators.
 */
export declare function discoverProjectSkills(cwd: string, signal?: AbortSignal): Promise<SkillCandidate[]>;
/**
 * Register the bundled HarmonyOS skills and project `.deveco` skills on the skill registry.
 * @param ctx - context carrying `ctx.skills`.
 * @param assetRoot - absolute path to the `assets/skills` directory.
 */
export declare function registerSkills(ctx: Context, assetRoot: string): void;
export {};
//# sourceMappingURL=skills.d.ts.map