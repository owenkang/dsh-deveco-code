#!/usr/bin/env node
/**
 * Generate the plugin market index (`index.json`, format 1) for this package.
 *
 * Every value comes from files in this repository or from an explicit flag; the
 * script refuses to invent a publish time or a commit. Run it after a release
 * (npm source) or after tagging a commit (git source), then commit the result.
 *
 *   node scripts/build-market-index.mjs                       # git, HEAD commit
 *   node scripts/build-market-index.mjs --commit <sha>        # git, another commit
 *   node scripts/build-market-index.mjs --source npm          # npm, registry time
 *   node scripts/build-market-index.mjs --check --timestamp 0 # validate only
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

/** Parsed `--name value` and `--flag` arguments. */
function parseArgs(argv) {
  const values = {}
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index]
    if (!token.startsWith('--')) throw new Error(`unexpected argument: ${token}`)
    const name = token.slice(2)
    const next = argv[index + 1]
    if (next === undefined || next.startsWith('--')) {
      values[name] = true
    } else {
      values[name] = next
      index += 1
    }
  }
  return values
}

/** Read one JSON file from the repository root. */
function readJson(relativePath) {
  return JSON.parse(readFileSync(join(root, relativePath), 'utf8'))
}

/** Read `meta.title` / `meta.description` from a locale file, when present. */
function localeMeta(language) {
  try {
    const parsed = readJson(`locale/${language}.json`)
    const meta = parsed.meta ?? {}
    const result = {}
    if (typeof meta.title === 'string' && meta.title.trim() !== '') result.title = meta.title
    if (typeof meta.description === 'string' && meta.description.trim() !== '') result.description = meta.description
    return result
  } catch (_missingLocale) {
    return {}
  }
}

/** npm registry publish time for one exact version, in Unix seconds. */
function npmPublishTimestamp(name, version) {
  const raw = execFileSync('npm', ['view', `${name}@${version}`, 'time', '--json'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const times = JSON.parse(raw)
  const stamp = times[version]
  if (typeof stamp !== 'string') throw new Error(`npm reports no publish time for ${name}@${version}`)
  return Math.floor(new Date(stamp).getTime() / 1000)
}

/** Committer time of one commit, in Unix seconds. */
function gitCommitTimestamp(commit) {
  const raw = execFileSync('git', ['show', '-s', '--format=%ct', commit], {
    cwd: root,
    encoding: 'utf8',
  }).trim()
  const seconds = Number.parseInt(raw, 10)
  if (!Number.isFinite(seconds)) throw new Error(`cannot read the committer time of ${commit}`)
  return seconds
}

/** Current HEAD commit of this repository. */
function gitHead() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  } catch (_noCommit) {
    throw new Error('this repository has no commit yet; commit the release before generating a Git-source index')
  }
}

/** Whether the working tree has uncommitted or untracked changes. */
function gitDirty() {
  return execFileSync('git', ['status', '--porcelain'], { cwd: root, encoding: 'utf8' }).trim() !== ''
}

const args = parseArgs(process.argv.slice(2))
const pkg = readJson('package.json')
const version = pkg.version
const engines = pkg.engines ?? {}
if (typeof engines.dsh !== 'string' || engines.dsh.trim() === '') {
  throw new Error('package.json engines.dsh is required for a market version')
}
if (pkg.dsh?.bundle?.patch === undefined) {
  throw new Error('package.json dsh.bundle.patch is required for a market bundle')
}

const source = typeof args.source === 'string' ? args.source : 'git'
let marketSource
let publishTimestamp
if (source === 'npm') {
  marketSource = { type: 'npm' }
  publishTimestamp = typeof args.timestamp === 'string'
    ? Number.parseInt(args.timestamp, 10)
    : npmPublishTimestamp(pkg.name, version)
} else if (source === 'git') {
  const explicit = typeof args.commit === 'string'
  const commit = explicit ? args.commit : gitHead()
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('--commit must be a lower-case 40-hex sha')
  if (!explicit && args.check !== true && gitDirty()) {
    throw new Error('the working tree has uncommitted changes; commit the release first or pass --commit <sha>')
  }
  const repository = /^git\+https:\/\/(.+?)(?:\.git)?$/.exec(pkg.repository?.url ?? '')
  if (repository === null) throw new Error('package.json repository.url must be a git+https URL')
  marketSource = { type: 'git', url: `https://${repository[1]}`, commit }
  publishTimestamp = typeof args.timestamp === 'string'
    ? Number.parseInt(args.timestamp, 10)
    : gitCommitTimestamp(commit)
} else {
  throw new Error(`unknown --source ${source}; use npm or git`)
}
if (!Number.isInteger(publishTimestamp) || publishTimestamp < 0) {
  throw new Error(`invalid publish timestamp: ${String(publishTimestamp)}`)
}

const english = localeMeta('en')
const chinese = localeMeta('zh')
const title = { en: english.title ?? pkg.name, zh: chinese.title ?? english.title ?? pkg.name }
const description = {
  en: english.description ?? pkg.description,
  ...chinese.description === undefined ? {} : { zh: chinese.description },
}

/** Web address of the source repository, derived from the manifest's git URL. */
function repositoryWebUrl() {
  const match = /^git\+https:\/\/(.+?)(?:\.git)?$/.exec(pkg.repository?.url ?? '')
  if (match === null) return undefined
  return `https://${match[1]}`
}
const repositoryUrl = repositoryWebUrl()

/**
 * The icon as an inline data URL. A Git index rejects a relative icon reference,
 * and inlining keeps the document independent of any file host.
 */
const icon = `data:image/svg+xml;base64,${readFileSync(join(root, 'icon.svg')).toString('base64')}`

/** The index address the reader will use; a Git index applies stricter rules than an HTTP one. */
const indexUrl = source === 'git' ? `git+${marketSource.url}.git` : 'https://example.invalid/index.json'

const index = {
  format: 1,
  title: { en: 'DevEco Code DSH plugins', zh: 'DevEco Code DSH 插件' },
  description: {
    en: 'HarmonyOS agent capability for DeepSeek Harness.',
    zh: 'DeepSeek Harness 的 HarmonyOS 智能体能力。',
  },
  metadata: {
    categories: {
      coding: { title: { en: 'Coding', zh: '编码' } },
    },
    labels: {
      harmonyos: { title: { en: 'HarmonyOS', zh: 'HarmonyOS' } },
      arkts: { title: { en: 'ArkTS', zh: 'ArkTS' } },
    },
    sortKeys: {},
  },
  plugins: [
    {
      name: pkg.name,
      title,
      description,
      icon,
      author: 'dsh-deveco-code contributors',
      ...pkg.homepage === undefined ? {} : { homepage: pkg.homepage },
      ...repositoryUrl === undefined ? {} : { repository: { url: repositoryUrl } },
      metadata: {
        category: 'coding',
        labels: ['harmonyos', 'arkts'],
        keywords: Array.isArray(pkg.keywords) ? pkg.keywords : [],
        sortKeys: {},
      },
      'dist-tags': { latest: version },
      versions: [
        {
          version,
          publishTimestamp,
          source: marketSource,
          engines: { dsh: engines.dsh },
        },
      ],
    },
  ],
}

if (args.check === true) {
  const { parseMarketIndex } = await import('@deepseek-ai/dsh-plugin-market-index')
  parseMarketIndex(index, indexUrl)
  process.stdout.write('index.json is a valid format-1 market index\n')
} else {
  writeFileSync(join(root, 'index.json'), `${JSON.stringify(index, null, 2)}\n`)
  process.stdout.write(`wrote index.json for ${pkg.name}@${version} (${source} source)\n`)
}
