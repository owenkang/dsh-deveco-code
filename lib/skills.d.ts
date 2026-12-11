/**
 * Built-in HarmonyOS skill provider.
 *
 * Ports DevEco Code's `resources/skills` directory into this harness: every skill
 * folder under the assets root is discovered at mount time and published through
 * `ctx.skills` with its original description and body, so the model-facing catalog
 * and loaded instructions match the upstream agent.
 * @module dsh-deveco-code/skills
 */
import type { Context } from '@deepseek-ai/cordis';
import { type SkillCandidate } from '@deepseek-ai/dsh-skill';
/** Provider name this package registers on the skill registry. */
export declare const PROVIDER_NAME = "dsh-deveco-code";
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
 * Register the bundled HarmonyOS skills on the skill registry.
 * @param ctx - context carrying `ctx.skills`.
 * @param assetRoot - absolute path to the `assets/skills` directory.
 */
export declare function registerSkills(ctx: Context, assetRoot: string): void;
export {};
//# sourceMappingURL=skills.d.ts.map