#!/usr/bin/env node
/**
 * Refuse a release whose tracked tree carries machine-specific or internal data.
 *
 * The rules cover absolute paths from a build machine, the current user and host,
 * credential-shaped strings, and organization-specific names. Static rules live in
 * this file; the user, host, and home path come from the machine running the check,
 * so the same script protects a different developer's machine.
 *
 *   node scripts/check-sensitive.mjs           # fail on any finding
 *   node scripts/check-sensitive.mjs --report  # list findings, exit 0
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { homedir, hostname, userInfo } from 'node:os'
import { dirname, extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const reportOnly = process.argv.includes('--report')
const selfPath = join(root, 'scripts', 'check-sensitive.mjs')

/** Directories never part of a release: build output, dependencies, VCS data. */
const SKIPPED_DIRECTORIES = new Set(['.git', 'node_modules', 'lib', 'coverage'])

/** Extensions treated as binary and skipped. */
const BINARY_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico', '.pdf', '.zip', '.tar', '.gz',
  '.woff', '.woff2', '.ttf', '.otf', '.so', '.dylib', '.dll', '.exe',
])

/** Literal fragments that must never appear in a release. */
const LITERAL_RULES = [
  ['developer-home-path', '/Users/zhuliang'],
  ['release-volume-path', '/Volumes/SANDISKELE'],
  ['internal-vendor-name', '安硕'],
  ['internal-vendor-name-en', 'AmesInfo'],
  ['internal-project-prefix', 'BjBaseApp'],
]

/** Patterns whose match is a finding. */
const PATTERN_RULES = [
  ['absolute-user-home', /(?<![\w./-])\/(?:Users|home)\/(?!<|\$|\[)(?!(?:user|username|yourname|example|xxx|placeholder)\/)[A-Za-z0-9._-]+\//giu],
  ['macos-private-tmp', /\/private\/(?:var|tmp)\//gu],
  ['credential-token', /\b(?:sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16})\b/gu],
  // A real key carries a long base64 body; API documentation quotes the header alone.
  ['private-key-block', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\r\n]+[A-Za-z0-9+/=]{120,}/gu],
  ['plain-assignment-secret', /\b(?:password|passwd|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*["'](?!(?:your|example|proxy|placeholder|sample|demo|xxx|\*{3}))[^"'\s]{8,}["']/giu],
]

/** Every text file below the repository root, excluding build output and dependencies. */
function walk(directory) {
  const files = []
  for (const entry of readdirSync(directory)) {
    if (SKIPPED_DIRECTORIES.has(entry)) continue
    const absolute = join(directory, entry)
    const stat = statSync(absolute)
    if (stat.isDirectory()) files.push(...walk(absolute))
    else if (!BINARY_EXTENSIONS.has(extname(entry).toLowerCase())) files.push(absolute)
  }
  return files
}

const dynamicRules = []
const user = userInfo().username
const host = hostname()
if (typeof user === 'string' && user.length > 1) dynamicRules.push(['current-user-name', user])
if (typeof host === 'string' && host.length > 1 && host !== 'localhost') dynamicRules.push(['current-host-name', host])
const home = homedir()
if (home !== '' && home !== '/') dynamicRules.push(['current-home-path', home])

const findings = []
for (const absolute of walk(root)) {
  if (absolute === selfPath) continue
  const text = readFileSync(absolute, 'utf8')
  if (text.includes('\u0000')) continue
  const name = relative(root, absolute)
  for (const [rule, fragment] of [...LITERAL_RULES, ...dynamicRules]) {
    let index = text.indexOf(fragment)
    while (index >= 0) {
      findings.push({ file: name, rule, line: text.slice(0, index).split('\n').length, sample: fragment })
      index = text.indexOf(fragment, index + fragment.length)
    }
  }
  for (const [rule, pattern] of PATTERN_RULES) {
    pattern.lastIndex = 0
    for (let match = pattern.exec(text); match !== null; match = pattern.exec(text)) {
      findings.push({ file: name, rule, line: text.slice(0, match.index).split('\n').length, sample: match[0] })
    }
  }
}

if (findings.length === 0) {
  process.stdout.write('no sensitive content found\n')
  process.exit(0)
}

for (const finding of findings) {
  process.stdout.write(`${finding.file}:${finding.line}  ${finding.rule}  ${JSON.stringify(finding.sample)}\n`)
}
process.stdout.write(`\n${findings.length} finding(s)\n`)
process.exit(reportOnly ? 0 : 1)
