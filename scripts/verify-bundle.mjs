#!/usr/bin/env node
/**
 * Validate the bundle patch and the assets it references before publishing.
 *
 * A bundle whose patch names a row the profile cannot resolve, repeats a row id,
 * or points at a missing prompt file fails only at mount time on a user's machine.
 * This check catches those cases here: it parses the patch with the `!!js` tag the
 * DSH loader adds, verifies every row name against `package.json` dependencies, and
 * checks that each preset's prompt mode has its asset file.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { load, DEFAULT_SCHEMA, Type } from 'js-yaml'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const manifest = pkg.dsh ?? {}
const patchPath = manifest.bundle?.patch
if (typeof patchPath !== 'string') throw new Error('package.json dsh.bundle.patch is missing')
if (manifest.manifestVersion !== 1) throw new Error('package.json dsh.manifestVersion must be 1')

/** Accept the loader's `!!js` scalar without evaluating it. */
const jsTag = new Type('tag:yaml.org,2002:js', { kind: 'scalar', resolve: data => data, construct: data => data })
const document = load(readFileSync(join(root, patchPath), 'utf8'), { schema: DEFAULT_SCHEMA.extend([jsTag]) })
if (!Array.isArray(document) || document.length === 0) throw new Error('bundle patch must be a non-empty YAML list')

const known = new Set([
  pkg.name,
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.optionalDependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
])
const problems = []
const seenIds = new Set()
const presets = []
/** Files each preset prompt mode requires; retired upstream modes inject only the ruleset. */
const promptFiles = {
  rules: 'prompts/rules/common.txt',
  full: 'prompts/build.txt',
  debug: 'prompts/debug.txt',
  ask: 'prompts/ask.txt',
  dfx: 'prompts/dfx.txt',
  none: undefined,
  plan: undefined,
  explore: undefined,
  goal: undefined,
  'spec-implementation': undefined,
  'spec-verify': undefined,
}

/** Walk one plugin row tree, collecting ids and row names. */
function visitRow(row, presetId, location) {
  if (typeof row !== 'object' || row === null) {
    problems.push(`${presetId}${location}: row is not a mapping`)
    return
  }
  const { id, name } = row
  if (typeof id !== 'string' || id === '') problems.push(`${presetId}${location}: row has no id`)
  else if (seenIds.has(`${presetId}/${id}`)) problems.push(`${presetId}: duplicate row id ${id}`)
  else seenIds.add(`${presetId}/${id}`)
  if (typeof name !== 'string' || name === '') {
    problems.push(`${presetId}${location}: row has no name`)
  } else if (name !== 'cordis:group' && !name.startsWith('cordis:') && !known.has(packageOf(name))) {
    problems.push(`${presetId}${location}: ${name} is not declared in package.json`)
  }
  if (row.id === 'deveco-harmony' && typeof row.config?.prompt === 'string') {
    presets.push({ id: presetId, mode: row.config.prompt })
  }
  if (Array.isArray(row.config)) {
    for (const [index, child] of row.config.entries()) visitRow(child, presetId, `${location}[${String(index)}]`)
  }
}

for (const entry of document) {
  const inserted = entry?.insert
  if (!Array.isArray(inserted)) {
    problems.push('every patch entry must use insert')
    continue
  }
  for (const preset of inserted) {
    const presetId = preset?.config?.id
    if (typeof presetId !== 'string') {
      problems.push('an inserted entry has no config.id')
      continue
    }
    if (preset.name !== '@deepseek-ai/dsh-agent-preset') {
      problems.push(`${presetId}: expected @deepseek-ai/dsh-agent-preset, found ${String(preset.name)}`)
    }
    for (const [index, row] of (preset.config?.plugins ?? []).entries()) {
      visitRow(row, presetId, `[${String(index)}]`)
    }
  }
}

for (const preset of presets) {
  if (!Object.hasOwn(promptFiles, preset.mode)) {
    problems.push(`${preset.id}: unknown prompt mode ${preset.mode}`)
    continue
  }
  const relative = promptFiles[preset.mode]
  if (relative === undefined) continue
  if (!existsSync(join(root, 'assets', relative))) {
    problems.push(`${preset.id}: prompt mode ${preset.mode} needs assets/${relative}`)
  }
}

if (!existsSync(join(root, 'assets', 'skills'))) problems.push('assets/skills is missing')
if (problems.length > 0) {
  for (const problem of problems) process.stdout.write(`${problem}\n`)
  process.exit(1)
}
process.stdout.write(`bundle patch OK: ${String(document[0].insert.length)} presets, ${String(seenIds.size)} rows\n`)
/** The package a row name belongs to, dropping any subpath export. */
function packageOf(name) {
  const segments = name.split('/')
  return name.startsWith('@') ? segments.slice(0, 2).join('/') : segments[0]
}
