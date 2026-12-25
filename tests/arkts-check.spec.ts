import { chmod, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Context } from '@deepseek-ai/cordis'
import SubprocessLocal from '@deepseek-ai/dsh-subprocess-local'
import { afterEach, describe, expect, it } from 'vitest'
import {
  ARKTS_CHECK_TIMEOUT_MS,
  classifyArktsCheck,
  runArktsCheck,
  type ArktsCheckOptions,
} from '../src/arkts-check.ts'

const contexts: Context[] = []

afterEach(async () => {
  for (const ctx of contexts.splice(0)) await ctx.fiber.dispose()
})

describe('arkts_static_check classification', () => {
  it('accepts a clean exit', () => {
    const outcome = classifyArktsCheck({ exitCode: 0, signal: null, stdout: 'No errors found\n', stderr: '' })
    expect(outcome.status).toBe('ok')
    expect(outcome.output).toContain('ArkTS check passed')
  })

  it('accepts the checker line even when the exit code is non-zero', () => {
    const outcome = classifyArktsCheck({ exitCode: 2, signal: null, stdout: '', stderr: 'No errors found' })
    expect(outcome.status).toBe('ok')
  })

  it('returns ANSI-free diagnostics from a failed check', () => {
    const outcome = classifyArktsCheck({
      exitCode: 1,
      signal: null,
      stdout: '',
      stderr: [
        '\u001b[31msnippet.ets:1:14 - error: Expected \';\'.\u001b[39m',
        'snippet.ets:2:3 - warning: Prefer const.',
        'unrelated trailing detail',
      ].join('\n'),
    })
    expect(outcome.status).toBe('errors')
    expect(outcome.status === 'errors' && outcome.diagnostics).toEqual([
      "snippet.ets:1:14 - error: Expected ';'.",
      'snippet.ets:2:3 - warning: Prefer const.',
    ])
    expect(outcome.output).toContain('ArkTS check found 2 error(s):')
    expect(outcome.output).toContain('Do not call arkts_static_check again.')
  })

  it('reports a checker that failed without diagnostics', () => {
    const outcome = classifyArktsCheck({ exitCode: 3, signal: null, stdout: '', stderr: 'SDK not found' })
    expect(outcome.status).toBe('failed')
    expect(outcome.output).toContain('SDK not found')
    expect(outcome.output).toContain('Proceed without the check.')
  })

  it('never reads a killed checker as passed', () => {
    const outcome = classifyArktsCheck({
      exitCode: 0,
      signal: 'SIGTERM',
      stdout: 'No errors found',
      stderr: '',
    })
    expect(outcome.status).toBe('failed')
    expect(outcome.output).toContain('checker terminated by SIGTERM')
  })

  it('reports a missing exit code as a timeout', () => {
    const outcome = classifyArktsCheck({ exitCode: null, signal: null, stdout: '', stderr: '' })
    expect(outcome.status).toBe('failed')
    expect(outcome.output).toContain(`checker timed out after ${ARKTS_CHECK_TIMEOUT_MS / 1000}s`)
  })
})

const posixOnly = process.platform === 'win32' ? it.skip : it

async function subprocessContext(): Promise<Context> {
  const ctx = new Context()
  contexts.push(ctx)
  await ctx.plugin(SubprocessLocal)
  return ctx
}

/** Create a fake `devecocli` that records the scratch project it was invoked in. */
async function fakeCli(directory: string): Promise<{ executable: string; marker: string }> {
  const executable = join(directory, 'devecocli-fake')
  const marker = join(directory, 'marker.txt')
  await writeFile(executable, [
    '#!/bin/sh',
    'mode="${FAKE_MODE:-ok}"',
    'printf "cwd=%s\\n" "$(pwd)" > "$FAKE_MARKER"',
    'printf "snippet=%s\\n" "$(tr "\\n" "|" < "$3")" >> "$FAKE_MARKER"',
    'printf "project=%s\\n" "$5" >> "$FAKE_MARKER"',
    'printf "profile=%s\\n" "$(cat "$5/build-profile.json5")" >> "$FAKE_MARKER"',
    'if [ "$mode" = "errors" ]; then',
    '  printf "snippet.ets:1:7 - error: Expected \\";\\".\\n" >&2',
    '  exit 1',
    'fi',
    'printf "No errors found\\n"',
    'exit 0',
    '',
  ].join('\n'), 'utf8')
  await chmod(executable, 0o755)
  return { executable, marker }
}

function readMarker(text: string): Record<string, string> {
  return Object.fromEntries(text.trim().split('\n').map((line) => {
    const index = line.indexOf('=')
    return [line.slice(0, index), line.slice(index + 1)]
  }))
}

describe('arkts_static_check scratch project', () => {
  posixOnly('runs the checker in a throwaway project and removes it afterwards', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'arkts-check-test-'))
    try {
      const { executable, marker } = await fakeCli(directory)
      const ctx = await subprocessContext()
      const code = '@Entry\n@Component\nstruct Index {}'
      const options: ArktsCheckOptions = {
        executable,
        env: { ...process.env, FAKE_MARKER: marker, FAKE_MODE: 'ok' },
      }
      const outcome = await runArktsCheck(ctx, options, code, new AbortController().signal)
      expect(outcome.status).toBe('ok')
      const recorded = readMarker(await readFile(marker, 'utf8'))
      expect(recorded.snippet?.replaceAll('|', '\n')).toBe(code)
      expect(recorded.cwd?.split('/').at(-1)).toBe(recorded.project?.split('/').at(-1))
      expect(recorded.project).toContain('dsh-deveco-arkts-')
      expect(recorded.profile).toContain('compatibleSdkVersion')
      expect(existsSync(recorded.project ?? '')).toBe(false)
    } finally {
      await rm(directory, { recursive: true, force: true })
    }
  })

  posixOnly('surfaces checker diagnostics and still removes the scratch project', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'arkts-check-test-'))
    try {
      const { executable, marker } = await fakeCli(directory)
      const ctx = await subprocessContext()
      const outcome = await runArktsCheck(ctx, {
        executable,
        env: { ...process.env, FAKE_MARKER: marker, FAKE_MODE: 'errors' },
      }, 'broken', new AbortController().signal)
      expect(outcome.status).toBe('errors')
      expect(outcome.status === 'errors' && outcome.diagnostics).toEqual(['snippet.ets:1:7 - error: Expected ";".'])
      const recorded = readMarker(await readFile(marker, 'utf8'))
      expect(existsSync(recorded.project ?? '')).toBe(false)
    } finally {
      await rm(directory, { recursive: true, force: true })
    }
  })
})
