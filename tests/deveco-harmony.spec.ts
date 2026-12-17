import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Context } from '@deepseek-ai/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import { MemorySessionDataService } from '@deepseek-ai/dsh-agent-loop-testkit'
import SkillRegistry from '@deepseek-ai/dsh-skill'
import SessionProjectionRegistry from '@deepseek-ai/dsh-session-projection'
import SubprocessLocal from '@deepseek-ai/dsh-subprocess-local'
import SystemPrompt from '@deepseek-ai/dsh-system-prompt'
import * as NativeToolRegistry from '@deepseek-ai/dsh-tool-registry-native'
import ToolRuntime from '@deepseek-ai/dsh-tools'
import * as DevecoHarmony from '../src/index.ts'
import { promptText } from '../src/prompt.ts'
import { validateDocument } from '../src/document-validation/validate.ts'

const assets = fileURLToPath(new URL('../assets/', import.meta.url))
const contexts: Context[] = []

afterEach(async () => {
  for (const ctx of contexts.splice(0)) await ctx.fiber.dispose()
})

interface Mounted {
  readonly ctx: Context
  readonly fiber: { dispose(): Promise<void> }
}

async function mount(config: DevecoHarmony.Config = {}): Promise<Mounted> {
  const ctx = new Context()
  contexts.push(ctx)
  await ctx.plugin(MemorySessionDataService)
  await ctx.plugin(SessionProjectionRegistry)
  await ctx.plugin(SkillRegistry)
  await ctx.plugin(SystemPrompt, { includeHarnessIdentity: false })
  await ctx.plugin(ToolRuntime)
  await ctx.plugin(NativeToolRegistry)
  await ctx.plugin(SubprocessLocal)
  ctx.reflect.provide('workingDirectory', { ensure: async () => process.cwd() })
  const fiber = await ctx.plugin(DevecoHarmony, config)
  return { ctx, fiber }
}

describe('deveco-harmony skills', () => {
  it('publishes the six DevEco Code skills and loads their bodies', async () => {
    const { ctx } = await mount()
    const catalog = await ctx.skills.list()
    expect(catalog.map(skill => skill.name)).toEqual([
      'customize-deveco',
      'deveco-cli',
      'hmos-arkui-develop-skill',
      'hmos-design-to-arkts',
      'hmos-dfx-analyzer',
      'hmos-one-sdk-skill',
    ])
    expect(catalog.every(skill => skill.provider === 'dsh-deveco-code' && skill.source === 'bundled')).toBe(true)

    const arkui = await ctx.skills.get('hmos-arkui-develop-skill')
    expect(arkui?.content).toContain('ArkTS/ArkUI 编码约束')
    expect(arkui?.resourceBase).toEqual({
      kind: 'directory',
      path: join(assets, 'skills', 'hmos-arkui-develop-skill'),
    })
  })

  it('removes the provider again when the plugin fiber is disposed', async () => {
    const { ctx, fiber } = await mount()
    expect((await ctx.skills.list()).length).toBe(6)
    await fiber.dispose()
    expect(await ctx.skills.list()).toEqual([])
  })
})

describe('deveco-harmony prompt', () => {
  it('injects the ArkTS ruleset by default', () => {
    const rules = promptText(assets, 'rules')
    expect(rules).toContain('ArkTS / ArkUI codegen rules')
    expect(rules).toContain('V1 and V2 do not share an observation model')
    expect(rules).not.toContain('DevEco Code, an interactive CLI tool')
  })

  it('prepends the complete agent prompt in full mode', () => {
    const full = promptText(assets, 'full')
    expect(full.startsWith('You are DevEco Code')).toBe(true)
    expect(full).toContain('ArkTS / ArkUI codegen rules')
  })

  it('contributes nothing in none mode', () => {
    expect(promptText(assets, 'none')).toBe('')
  })

  it('prepends the read-only Q&A prompt in ask mode', () => {
    const ask = promptText(assets, 'ask')
    expect(ask.startsWith('You are a HarmonyOS Q&A agent.')).toBe(true)
    expect(ask).toContain('ArkTS / ArkUI codegen rules')
  })
})

describe('deveco-harmony configuration', () => {
  it('injects the working directory service its tools resolve', () => {
    expect(DevecoHarmony.inject).toContain('workingDirectory')
  })

  it('accepts an explicit DevEco Studio root without changing the mounted surface', async () => {
    const { ctx } = await mount({ devecoHome: '/opt/deveco-studio' })
    expect((await ctx.skills.list()).length).toBe(6)
    expect(ctx.tools.get('harmony_build')?.name).toBe('harmony_build')
  })
})

describe('deveco-harmony spec_write', () => {
  it('registers the SDD artifact tool and the devecocli tools', async () => {
    const { ctx } = await mount()
    const names = ['spec_write', 'harmony_build', 'harmony_run', 'harmony_check', 'harmony_docs', 'harmony_ui']
    for (const name of names) expect(ctx.tools.get(name)?.name).toBe(name)
  })

  it('reports the upstream section report for an incomplete spec artifact', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'deveco-harmony-'))
    try {
      const path = join(directory, 'spec.md')
      await writeFile(path, '# Feature Specification: Demo\n\n## Overview\n\nText.\n', 'utf8')
      const report = validateDocument(path, 'spec')
      expect(report).toContain('Missing required sections')
    } finally {
      await rm(directory, { recursive: true, force: true })
    }
  })

  it('accepts a complete spec artifact', async () => {
    const directory = await mkdtemp(join(tmpdir(), 'deveco-harmony-'))
    try {
      const path = join(directory, 'spec.md')
      await writeFile(path, [
        '# Feature Specification: Demo',
        '',
        '## Overview',
        '',
        'Text.',
        '',
        '## User Scenarios & Testing',
        '',
        'Text.',
        '',
        '## Requirements',
        '',
        'Text.',
        '',
        '## Success Criteria',
        '',
        'Text.',
        '',
        '## Assumptions',
        '',
        'Text.',
        '',
        '## Open Questions',
        '',
        'Text.',
        '',
      ].join('\n'), 'utf8')
      expect(validateDocument(path, 'spec')).toBe('')
    } finally {
      await rm(directory, { recursive: true, force: true })
    }
  })
})
