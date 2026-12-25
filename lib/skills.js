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
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { BUNDLED_SKILL_RANK, } from '@deepseek-ai/dsh-skill';
import { load as parseYaml } from 'js-yaml';
/** Provider name this package registers on the skill registry. */
export const PROVIDER_NAME = 'dsh-deveco-code';
/** Project skills outrank bundled skills so a repository can replace one by name. */
export const PROJECT_SKILL_RANK = 100;
/** Skill roots DevEco Code scans below each `.deveco` directory. */
const PROJECT_SKILL_DIRS = ['skill', 'skills'];
const MAX_PROJECT_SKILL_DEPTH = 8;
/** Same name rule the skill registry enforces, applied before publishing a project skill. */
const SKILL_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/**
 * Split one `SKILL.md` into its YAML frontmatter values and instruction body.
 * @param raw - file contents including the leading frontmatter block.
 * @param path - source path used in diagnostics.
 * @returns the declared name and description plus the body after the frontmatter.
 */
export function parseSkillDocument(raw, path) {
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw);
    if (frontmatter?.[1] === undefined)
        throw new Error(`deveco-harmony: ${path} has no YAML frontmatter`);
    const metadata = parseYaml(frontmatter[1]);
    if (typeof metadata !== 'object' || metadata === null)
        throw new Error(`deveco-harmony: ${path} has no YAML mapping`);
    const { name, description } = metadata;
    if (typeof name !== 'string' || name.length === 0)
        throw new Error(`deveco-harmony: ${path} has no name`);
    if (typeof description !== 'string' || description.length === 0) {
        throw new Error(`deveco-harmony: ${path} has no description`);
    }
    return { name, description, content: raw.slice(frontmatter[0].length).trim() };
}
/**
 * Discover every skill shipped in the assets directory.
 * @param assetRoot - absolute path to the `skills` directory.
 * @returns candidates ordered by folder name, carrying their parsed frontmatter.
 */
export function discoverSkills(assetRoot) {
    const folders = readdirSync(assetRoot, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => entry.name)
        .sort();
    return folders.map((folder) => {
        const directory = join(assetRoot, folder);
        const path = join(directory, 'SKILL.md');
        const parsed = parseSkillDocument(readFileSync(path, 'utf8'), path);
        return {
            name: parsed.name,
            description: parsed.description,
            invocation: { modelInvocable: true, userInvocable: true },
            provider: PROVIDER_NAME,
            source: 'bundled',
            rank: BUNDLED_SKILL_RANK,
            resourceBase: { kind: 'directory', path: directory.split(sep).join('/') },
            locator: path,
        };
    });
}
/**
 * Nearest directory at or above `start` that holds a `.git` entry. Without a
 * checkout, project discovery stays inside `start` instead of walking up to
 * unrelated user directories.
 * @param start - absolute working directory.
 * @returns the worktree root, or `start` when no checkout encloses it.
 */
function gitWorktreeRoot(start) {
    let current = start;
    while (true) {
        if (existsSync(join(current, '.git')))
            return current;
        const parent = dirname(current);
        if (parent === current)
            return start;
        current = parent;
    }
}
/**
 * Candidate skill root directories for one project lookup, nearest first.
 * @param cwd - absolute working directory.
 * @returns every `.deveco/skill` and `.deveco/skills` directory up to the worktree root.
 */
function projectSkillRoots(cwd) {
    const start = resolve(cwd);
    const stop = gitWorktreeRoot(start);
    const roots = [];
    let current = start;
    while (true) {
        for (const name of PROJECT_SKILL_DIRS)
            roots.push(join(current, '.deveco', name));
        if (current === stop)
            return roots;
        const parent = dirname(current);
        if (parent === current)
            return roots;
        current = parent;
    }
}
/**
 * Recursively collect `SKILL.md` manifests below one candidate root.
 * @param directory - candidate skill root.
 * @param signal - cancellation for discovery.
 * @param depth - current recursion depth.
 * @returns manifest paths in deterministic name order.
 */
async function findProjectSkillFiles(directory, signal, depth) {
    if (depth > MAX_PROJECT_SKILL_DEPTH)
        return [];
    signal?.throwIfAborted();
    let entries;
    try {
        entries = await readdir(directory, { withFileTypes: true });
    }
    catch {
        signal?.throwIfAborted();
        return [];
    }
    entries.sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0);
    const files = [];
    for (const entry of entries) {
        signal?.throwIfAborted();
        const absolute = join(directory, entry.name);
        if (entry.isDirectory()) {
            files.push(...await findProjectSkillFiles(absolute, signal, depth + 1));
        }
        else if (entry.isFile() && entry.name === 'SKILL.md') {
            files.push(absolute);
        }
    }
    return files;
}
/**
 * Discover project skills from `.deveco/skill` and `.deveco/skills` directories
 * between `cwd` and its Git worktree root. Malformed, unreadable, or
 * non-kebab-case project skills are skipped so one bad manifest cannot hide the
 * rest of the catalog. Symbolic links are not followed.
 * @param cwd - working directory of the current lookup.
 * @param signal - optional cancellation.
 * @returns candidates carrying their manifest paths as locators.
 */
export async function discoverProjectSkills(cwd, signal) {
    const candidates = [];
    for (const root of projectSkillRoots(cwd)) {
        signal?.throwIfAborted();
        for (const path of await findProjectSkillFiles(root, signal, 0)) {
            signal?.throwIfAborted();
            try {
                const raw = await readFile(path, 'utf8');
                const parsed = parseSkillDocument(raw, path);
                if (!SKILL_NAME_PATTERN.test(parsed.name))
                    continue;
                const directory = dirname(path);
                candidates.push({
                    name: parsed.name,
                    description: parsed.description,
                    invocation: { modelInvocable: true, userInvocable: true },
                    provider: PROVIDER_NAME,
                    source: 'project-dsh',
                    rank: PROJECT_SKILL_RANK,
                    resourceBase: { kind: 'directory', path: directory.split(sep).join('/') },
                    locator: path,
                });
            }
            catch (error) {
                if (signal?.aborted)
                    throw error;
                // A malformed or unreadable project skill is skipped; the rest stay usable.
            }
        }
    }
    return candidates;
}
/**
 * Register the bundled HarmonyOS skills and project `.deveco` skills on the skill registry.
 * @param ctx - context carrying `ctx.skills`.
 * @param assetRoot - absolute path to the `assets/skills` directory.
 */
export function registerSkills(ctx, assetRoot) {
    const candidates = discoverSkills(assetRoot);
    const provider = {
        name: PROVIDER_NAME,
        list: async (options) => {
            const project = await discoverProjectSkills(options.cwd ?? process.cwd(), options.signal);
            return [...candidates, ...project];
        },
        async get(candidate, options) {
            const locator = candidate.locator;
            if (typeof locator !== 'string')
                return undefined;
            const raw = await readFile(locator, { encoding: 'utf8', signal: options.signal });
            const { rank: _rank, locator: _locator, ...summary } = candidate;
            return { ...summary, content: parseSkillDocument(raw, locator).content };
        },
    };
    ctx.skills.registerProvider(() => provider);
}
//# sourceMappingURL=skills.js.map