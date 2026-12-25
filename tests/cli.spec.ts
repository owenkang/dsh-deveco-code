import { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import SubprocessLocal from '@deepseek-ai/dsh-subprocess-local'
import {
  DEFAULT_DECVOCLI_PATH,
  devecocliTarget,
  formatDevecocliResult,
  resolveDevecocli,
  runDevecocli,
  type DevecocliResult,
} from '../src/cli.ts'

const contexts: Context[] = []

afterEach(async () => {
  for (const ctx of contexts.splice(0)) await ctx.fiber.dispose()
})

async function subprocessContext(): Promise<Context> {
  const ctx = new Context()
  contexts.push(ctx)
  await ctx.plugin(SubprocessLocal)
  return ctx
}

const limits = { maxBytes: 64 * 1024, timeoutMs: 30_000 }

describe('devecocli runner', () => {
  it('captures stdout and the exit code of a real child process', async () => {
    const ctx = await subprocessContext()
    const result = await runDevecocli(ctx, process.execPath, ['-e', 'process.stdout.write("hello")'], {
      cwd: process.cwd(),
      signal: new AbortController().signal,
      ...limits,
    })
    expect(result.stdout).toBe('hello')
    expect(result.exitCode).toBe(0)
    expect(result.truncated).toBe(false)
  })

  it('reports a non-zero exit without throwing', async () => {
    const ctx = await subprocessContext()
    const result = await runDevecocli(ctx, process.execPath, ['-e', 'process.stderr.write("boom"); process.exit(3)'], {
      cwd: process.cwd(),
      signal: new AbortController().signal,
      ...limits,
    })
    expect(result.stderr).toBe('boom')
    expect(result.exitCode).toBe(3)
  })

  it('marks output that outgrew the capture window', async () => {
    const ctx = await subprocessContext()
    const result = await runDevecocli(ctx, process.execPath, ['-e', 'process.stdout.write("x".repeat(4096))'], {
      cwd: process.cwd(),
      signal: new AbortController().signal,
      maxBytes: 64,
      timeoutMs: 30_000,
    })
    expect(result.truncated).toBe(true)
  })

  it('passes extra environment entries to the child', async () => {
    const ctx = await subprocessContext()
    const result = await runDevecocli(ctx, process.execPath, ['-e', 'process.stdout.write(process.env.DEVECO_HOME ?? "")'], {
      cwd: process.cwd(),
      signal: new AbortController().signal,
      ...limits,
      env: { DEVECO_HOME: '/opt/deveco-studio' },
    })
    expect(result.stdout).toBe('/opt/deveco-studio')
  })
})

describe('devecocli resolution', () => {
  it('returns a configured absolute path', async () => {
    const ctx = await subprocessContext()
    const resolved = await resolveDevecocli(ctx, process.execPath, new AbortController().signal)
    expect(resolved).toBe(process.execPath)
  })

  it('leaves a non-default command to the subprocess error', async () => {
    const ctx = await subprocessContext()
    await expect(resolveDevecocli(ctx, 'devecocli-not-installed-anywhere', new AbortController().signal))
      .rejects.toThrow(/was not found on PATH|is not an executable file/u)
  })
})

describe('devecocliPath targets', () => {
  it('treats a plain command or absolute path as a local executable', () => {
    expect(devecocliTarget('devecocli')).toEqual({ kind: 'command', command: 'devecocli' })
    expect(devecocliTarget('/opt/tools/devecocli')).toEqual({ kind: 'command', command: '/opt/tools/devecocli' })
  })

  it('defaults to the pinned 1.3.14-alpha npm spec', () => {
    expect(DEFAULT_DECVOCLI_PATH).toBe('npm:@deveco/deveco-cli@1.3.14-alpha')
    expect(devecocliTarget(DEFAULT_DECVOCLI_PATH)).toEqual({
      kind: 'npm',
      spec: '@deveco/deveco-cli@1.3.14-alpha',
    })
  })

  it('rejects npm specs without an exact version or with shell syntax', () => {
    expect(() => devecocliTarget('npm:@deveco/deveco-cli')).toThrow(/pin an exact version/u)
    expect(() => devecocliTarget('npm:@deveco/deveco-cli@1.3.14-alpha; rm -rf /')).toThrow(/pin an exact version/u)
    expect(() => devecocliTarget('npm:@deveco/deveco-cli@^1.3.0')).toThrow(/pin an exact version/u)
  })
})

describe('devecocli report', () => {
  it('renders the command, exit status, and output', () => {
    const result: DevecocliResult = {
      exitCode: 0,
      signal: null,
      stdout: 'Built successfully',
      stderr: '',
      truncated: false,
    }
    const report = formatDevecocliResult(['build'], result)
    expect(report).toContain('devecocli build')
    expect(report).toContain('exit 0')
    expect(report).toContain('Built successfully')
  })

  it('renders a signal-terminated command and an empty result', () => {
    const terminated = formatDevecocliResult(['run'], {
      exitCode: null,
      signal: 'SIGTERM',
      stdout: '',
      stderr: '',
      truncated: true,
    })
    expect(terminated).toContain('ended by SIGTERM')
    expect(terminated).toContain('(no output)')
    expect(terminated).toContain('(output truncated to the capture window)')
  })
})
