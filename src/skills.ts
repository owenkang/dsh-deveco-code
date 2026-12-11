/**
 * Built-in HarmonyOS skill provider.
 *
 * Ports DevEco Code's `resources/skills` directory into this harness: every skill
 * folder under the assets root is discovered at mount time and published through
 * `ctx.skills` with its original description and body, so the model-facing catalog
 * and loaded instructions match the upstream agent.
 * @module dsh-deveco-code/skills
 */

import { readFileSync, readdirSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { join, sep } from 'node:path'
import type { Context } from '@deepseek-ai/cordis'
import {
  BUNDLED_SKILL_RANK,
  type SkillCandidate,
  type SkillDefinition,
  type SkillLookupOptions,
  type SkillProvider,
} from '@deepseek-ai/dsh-skill'
import { load as parseYaml } from 'js-yaml'

/** Provider name this package registers on the skill registry. */
export const PROVIDER_NAME = 'dsh-deveco-code'

interface ParsedSkill {
  readonly name: string
  readonly description: string
  readonly content: string
}

/**
 * Split one `SKILL.md` into its YAML frontmatter values and instruction body.
 * @param raw - file contents including the leading frontmatter block.
 * @param path - source path used in diagnostics.
 * @returns the declared name and description plus the body after the frontmatter.
 */
export function parseSkillDocument(raw: string, path: string): ParsedSkill {
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw)
  if (frontmatter?.[1] === undefined) throw new Error(`deveco-harmony: ${path} has no YAML frontmatter`)
  const metadata: unknown = parseYaml(frontmatter[1])
  if (typeof metadata !== 'object' || metadata === null) throw new Error(`deveco-harmony: ${path} has no YAML mapping`)
  const { name, description } = metadata as { name?: unknown; description?: unknown }
  if (typeof name !== 'string' || name.length === 0) throw new Error(`deveco-harmony: ${path} has no name`)
  if (typeof description !== 'string' || description.length === 0) {
    throw new Error(`deveco-harmony: ${path} has no description`)
  }
  return { name, description, content: raw.slice(frontmatter[0].length).trim() }
}

/**
 * Discover every skill shipped in the assets directory.
 * @param assetRoot - absolute path to the `skills` directory.
 * @returns candidates ordered by folder name, carrying their parsed frontmatter.
 */
export function discoverSkills(assetRoot: string): SkillCandidate[] {
  const folders = readdirSync(assetRoot, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort()
  return folders.map((folder) => {
    const directory = join(assetRoot, folder)
    const path = join(directory, 'SKILL.md')
    const parsed = parseSkillDocument(readFileSync(path, 'utf8'), path)
    return {
      name: parsed.name,
      description: parsed.description,
      invocation: { modelInvocable: true, userInvocable: true },
      provider: PROVIDER_NAME,
      source: 'bundled',
      rank: BUNDLED_SKILL_RANK,
      resourceBase: { kind: 'directory', path: directory.split(sep).join('/') },
      locator: path,
    }
  })
}

/**
 * Register the bundled HarmonyOS skills on the skill registry.
 * @param ctx - context carrying `ctx.skills`.
 * @param assetRoot - absolute path to the `assets/skills` directory.
 */
export function registerSkills(ctx: Context, assetRoot: string): void {
  const candidates = discoverSkills(assetRoot)
  const locators = new Map(candidates.map(candidate => [candidate.name, candidate.locator]))
  const provider: SkillProvider = {
    name: PROVIDER_NAME,
    list: (_options: SkillLookupOptions) => Promise.resolve(candidates),
    async get(candidate: SkillCandidate, options: SkillLookupOptions): Promise<SkillDefinition | undefined> {
      const locator = locators.get(candidate.name)
      if (typeof locator !== 'string') return undefined
      const raw = await readFile(locator, { encoding: 'utf8', signal: options.signal })
      const { rank: _rank, locator: _locator, ...summary } = candidate
      return { ...summary, content: parseSkillDocument(raw, locator).content }
    },
  }
  ctx.skills.registerProvider(() => provider)
}
