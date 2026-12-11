# Changelog

## 0.1.0 (2026-12-11)

First standalone release. Extracted from `@deepseek-ai/dsh-deveco-harmony`
0.2.3-alpha.4 in the DeepSeek Harness repository and prepared for independent
publication.

### Synchronized from DevEco Code

Two sources feed this package:

- The repository `https://gitcode.com/openharmony-sig/deveco-code`, branch
  `develop`, commit `3035eb6d83d567923290dcf3879ecbeece402a4f` (2026-12-11,
  `feat(deveco): steer prompts without interrupting active turns`). No asset
  changed between this commit and `94fad251d8` where the asset port started.
- The npm package `@deveco/deveco-cli-common` (Apache-2.0), which ships the
  skills DevEco Code's Harness installs. The stable line is tracked at `1.3.12`;
  `hmos-one-sdk-skill` is taken from `1.3.14-alpha`, the first release that
  carries it, because no stable release does yet.

Updated:

- `assets/skills/hmos-design-to-arkts` — new capability packs
  `hmos-d2a-html-to-arkui` and `hmos-d2a-multidevice-adaptation`; new references
  `device-screenshot.md`, `html-facts.md`, `input-avoidance.md`, and
  `adaptation-matrix.schema.json`; refreshed instructions, stage catalogs, and
  Figma / Lanhu / MasterGo workflows.
- `assets/skills/customize-deveco` — built-in agent table now lists four
  user-facing agents: the `goal` agent is gone and the tool-permission notes for
  `build` were corrected.
- `assets/skills/deveco-cli`, `assets/skills/hmos-arkui-develop-skill`,
  `assets/skills/hmos-dfx-analyzer` — refreshed from `1.3.12`.
  `deveco-cli` gains its `docs/` directory (`arkts-rules.md`,
  `design2arkts.md`); `hmos-arkui-develop-skill` refreshes the quick-API
  references; `hmos-dfx-analyzer` gains `changelog/` and drops the old
  `FILES.md` whitelist, which no code here read.
- `assets/skills/hmos-one-sdk-skill` — new, 2491 files: the HarmonyOS SDK Kit
  router with `hmos-sdk-basic-skill`, `hmos-sdk-advance-skill`, and
  `hmos-sdk-dfx-skill`, taken from `1.3.14-alpha`. Its own `SKILL.md` declares
  MIT and the Huawei Developer Team as author; see THIRD_PARTY_NOTICES.md.
- `assets/prompts/ask.txt` — new: DevEco Code's read-only Q&A agent prompt.
- `src/prompt.ts`, `src/index.ts` — `ask` joined the `PromptMode` union.
- `cordis.patch.yml` — new `harmony-ask` preset mounting `prompt: ask` with
  read-only file tools.

Deliberately not synchronized:

- `build.txt` and `plan.txt`. Upstream replaced both with the placeholder
  `[PROMPT DEFINED BY HARNESS]`; this package keeps the last complete in-tree
  versions so `prompt: full` and `prompt: plan` still produce a system prompt.
- `ui-verification-with-deeplink` is removed rather than synchronized: neither
  the repository nor the CLI package publishes it, so the previous in-tree
  snapshot is no longer bundled.
- `spec_write`. Upstream migrated the tool to its Harness (`source: "custom"` in
  its tool registry). This package keeps its own implementation and document
  validator; behavior is unchanged.

### Standalone packaging

- Package name changed from `@deepseek-ai/dsh-deveco-harmony` to
  `dsh-deveco-code`. The bundle patch's plugin row name follows the package
  name; presets, skill names, tool names, prompt section name, and configuration
  keys are unchanged.
- `workspace:*` dependencies replaced with the published `0.2.3-alpha.4`
  versions on npm. `@deepseek-ai/cordis` moved to `peerDependencies` so the
  runtime supplies the single Cordis instance.
- `engines.dsh: ^0.2.3-alpha.4` and `engines.node: >=24.22.3` declared.
- Build is plain `tsc` (`tsconfig.build.json`), producing `lib/`; no monorepo
  project references remain.
- Tests run under `vitest` inside this repository.

### Host platform handling

- `devecocli` lookup now falls back to the installer's per-user location
  (`~/.local/bin/devecocli`, `devecocli.cmd` on Windows) before failing, and the
  failure names the fix (`devecocliPath`).
- New `devecoHome` option exports `DEVECO_HOME` to `devecocli`; it never guesses
  an application path.
- Windows still swaps the bash row for `dsh-tool-pwsh`; `PATHEXT` resolution is
  the host's.

### Market metadata

- `dsh.manifestVersion: 1`, `dsh.bundle.patch`, `icon.svg`, eight `locale/`
  files, `index.json` (market index format 1), `LICENSE` (Apache-2.0), `NOTICE`,
  and `THIRD_PARTY_NOTICES.md`.
- No machine-specific path, user name, host name, credential, or internal
  organization reference is present in the tracked tree; `pnpm run
  verify:desensitize` enforces this.

### Sanitization of ported assets

Four absolute paths from upstream contributors' machines were replaced; the
remaining text is unchanged:

- `assets/skills/hmos-design-to-arkts/.../component-practice-index.md` — three
  references to a developer's corpus directory became `<corpus-root>`.
- `assets/skills/hmos-dfx-analyzer/references/cppcrash/references/rosen_text.md` —
  one build-machine path in a sample stack trace became `<build-root>`.

The scan also reported placeholder material in the SDK documentation —
`/home/user/` and `/Users/xxx/` examples, `demo_pwd`-style sample credentials,
and `-----BEGIN PRIVATE KEY-----` headers quoted by the certificate API reference
without a key body. Those stay as published upstream; the check distinguishes a
placeholder from a value, so a real key body or a concrete password still fails.

`index.json` carries the release commit, so generate it after the release commit
exists: `node scripts/build-market-index.mjs --source git --commit <sha>`, then
commit the generated file.

### Compatibility

- Existing profiles that enabled `@deepseek-ai/dsh-deveco-harmony` must install
  `dsh-deveco-code` and enable the new bundle; the old package name is not an
  alias.
- Presets keep their ids (`harmony`, `harmony-debug`, `harmony-dfx`,
  `harmony-full`); `harmony-ask` is new. Existing saved selections remain valid.
- `prompt: goal` still works and still reads `assets/prompts/goal.txt`, although
  upstream no longer ships that agent.
