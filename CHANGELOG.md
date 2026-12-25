# Changelog

## 0.3.0 (2026-12-25)

Targets DeepSeek Harness `0.3.0-rc.5`.

### Compatibility

- `engines.dsh`: `^0.3.0-rc.1` → `^0.3.0-rc.5`.
- Every `@deepseek-ai/dsh-*` peer and dev dependency moved to `0.3.0-rc.5`;
  the declared peer set is unchanged because the rc.5 peer closure matches rc.1.
- `@deepseek-ai/cordis` peer `~4.2.0` → `~4.2.1`, dev dependency `4.2.0` → `4.2.1`;
  `@deepseek-ai/schemastery` `^3.20.0` → `^3.20.1`.
- `devecocliPath` now accepts a pinned `npm:<name>@<version>` spec run through
  `npx --yes`, alongside plain command names and absolute paths. Its default
  moved from `devecocli` to `npm:@deveco/deveco-cli@1.3.14-alpha`, so the
  bundled tools and `arkts_static_check` use the CLI version the bundled
  `deveco-cli` skill documents. The first `npm:` run downloads the CLI into the
  npm cache; point `devecocliPath` at a local command or path to avoid network
  access.
- The installed upgrade guides for `v0.3.0-rc.1` and `v0.3.0-rc.2` (five items)
  only change Computer Use and Chat preset surfaces; none reaches this bundle.
  `defineTool`, `SkillProvider`, `systemPrompt.section`, `ctx.subprocess`, and
  `ctx.workingDirectory.ensure` are unchanged from rc.1. No existing `src/`
  behavior needed a compatibility fix; the 19 pre-existing tests pass under rc.5.

### New capabilities

- `arkts_static_check` (ported from DevEco Code `45366aa`): checks one complete
  ArkTS code block with `devecocli check arkts` inside a fresh temporary
  project, removes the scratch directory on every path, parses `.ets:line:col`
  diagnostics, treats exit 0 or `No errors found` as passed, and reports a
  killed, timed-out, or missing checker as failed without blocking the answer.
  The deadline is 20 seconds (or the configured `toolTimeoutMs` when lower).
  The tool is registered in every preset that mounts this bundle and does not
  hard-refuse a second call per question because DSH exposes no last-user-message
  id to tool execution; the ask prompt still calls it at most once.
- Project skills: skill lookups now also discover
  `.deveco/skill/**/SKILL.md` and `.deveco/skills/**/SKILL.md` from the working
  directory up to the Git worktree root. Project skills use rank 100
  (`source: project-dsh`), so a same-name project skill replaces a bundled one;
  manifests without valid YAML frontmatter or a kebab-case name are skipped.
  Outside Git only the working directory is scanned and symbolic links are not
  followed. Results follow DSH's skill-catalog cache, so disk edits take effect
  at the next catalog refresh (new session or reload).

### Synchronized from DevEco Code

- Repository `develop` at `367fe65bbbcd4db3b8e1661609424239cc5f722a`
  (2026-12-24, "fix(plugin): stabilize session panel interactions"), previously
  `3035eb6d83d567923290dcf3879ecbeece402a4f`.
  - `hmos-design-to-arkts`: D2A fidelity checks and the Figma asset check
    (`scripts/figma-asset-check.mjs`, `scripts/workflow.mjs`, updated adaptation
    contracts), MasterGo preflight and intake prompts merged into one message,
    and refreshed multi-device and build-marker guidance.
  - `assets/prompts/ask.txt` gains the single-verification-round
    `arkts_static_check` step. Upstream `build.txt` and `plan.txt` remain
    placeholders and are not copied (see the prompt-ownership bullet below).
- `@deveco/deveco-cli-common@1.3.14-alpha` (previously `deveco-cli`,
  `hmos-arkui-develop-skill`, and `hmos-dfx-analyzer` from `1.3.12`, plus
  `hmos-one-sdk-skill` from `1.3.14-alpha`):
  - `deveco-cli` gains `docs/arkts-rules.md`, `docs/design2arkts.md`, and the
    `debug`, `workflow`, `profiler`, and `plugin` command documentation.
  - `hmos-dfx-analyzer` gains `references/report-encoding-pitfalls.md`,
    multi-`--input` report merging, and the no-script fallback delivery rules.
  - `hmos-arkui-develop-skill` and `hmos-one-sdk-skill` are identical to the
    previous copy.

### DSH adaptations of ported assets

- Prompt ownership moved to DSH: the retired upstream agent prompts
  (`plan`, `explore`, `goal`, `spec-implementation`, `spec-verify`,
  `compaction`, `summary`, `title`), the `parts/` fragments, and the
  `deveco-studio/` mirror are no longer bundled. `full` prepends a DSH-native
  build prompt (`assets/prompts/build.txt`) plus the ArkTS ruleset; `debug`,
  `ask`, and `dfx` keep DSH-adapted prompts; `rules` and the retired `plan`,
  `explore`, `goal`, `spec-implementation`, and `spec-verify` modes are
  ruleset-only compatibility aliases. No prompt asks the model to call
  `verify_ui`, `save_ui_screenshot`, `get_ui_verification_log`, `homegraph_*`,
  `debug_exit`, or a DevEco slash command; the visual-calibration stage wording
  no longer names `verify_ui`.
- Host tool names rewritten in executable instructions: `todowrite` →
  `todo_write` (71 files, excluding `customize-deveco`), `` `question` `` →
  `` `ask_user_question` ``, `websearch` → `web_search`, and `task`/`general`
  subagent wording → `subagent`.
- `hmos-design-to-arkts` and two capability instructions drop the upstream
  `d2aBuildRunDir` telemetry parameter because the DSH shell has no such
  parameter; the `workdir` and one-command-per-build rules remain.
- `debug.txt` replaces `debug_exit` and `/debug clear` with an explicit statement
  that the preset cannot switch itself and guidance to switch presets, and
  refers to a debugging request without an upstream slash command. `dfx.txt`
  enters through the `harmony-dfx` preset rather than an upstream `/analyze`
  child session.
- Two upstream corpus paths were replaced with `/Users/<developer>/` and
  `/Users/<ci>/` so `verify:desensitize` stays clean.
- Not ported, with DSH-native alternatives: upstream `ux_truncation_check`
  needs DevEco Code's built-in multimodal model, so use a DSH model with image
  input when available plus `harmony_ui` / `devecocli ui screenshot` and user
  review; hdc-guard is DevEco Code's host guard, so DSH's sandbox, permissions,
  and approval policy govern command execution; IDE-only panels and MCP
  features are outside a DSH plugin, and the equivalent `devecocli` commands
  (`profiler`, `debug`, `workflow`, …) remain reachable through the shell or
  the `harmony_*` tools.

### Verification

- `pnpm run typecheck`, `pnpm run test` (34 tests), `pnpm run build`, and
  `pnpm run verify` pass on the rc.5 dependencies.
- `arkts_static_check` was exercised against real `devecocli` `1.3.14-alpha`:
  a complete ArkTS component returned "ArkTS check passed"; a truncated block
  returned `snippet.ets:9:1 - error: '}' expected.` Both scratch projects were
  removed.
- The default `npm:@deveco/deveco-cli@1.3.14-alpha` path was exercised through
  `runDevecocli` (npx resolved the pinned CLI and returned its version); an
  invalid unpinned or shell-containing `npm:` spec is rejected before spawning.

## 0.2.3 (2026-12-17)

### Fixes

- The `harmony` preset now mounts the `planning` group (`@deepseek-ai/dsh-plan-mode`),
  so `/plan`, `/plan off` and `exit_plan_mode` work there as they already did in
  `harmony-full`. Before, `/plan` in `harmony` was an unregistered command and
  the client answered "unknown or malformed command".
- `workingDirectory` joined the plugin's `inject` list. The `harmony_*` tools and
  `spec_write` resolve the agent working directory through
  `ctx.workingDirectory.ensure()`; without the declaration cordis 4.2 rejects
  the access and every call failed with
  `cannot get property "workingDirectory" without inject`.

## 0.2.2 (2026-12-16)

### Packaging

- All 39 `@deepseek-ai/dsh-*` packages moved from `dependencies` to
  `peerDependencies` (`^0.3.0-rc.1`). The DSH plugin manager warns when a
  plugin lists DSH's own packages as dependencies, because the profile would
  install a second copy next to the ones DSH ships.
- `dependencies` now holds only `@deepseek-ai/schemastery` and `js-yaml`.
- The packages used only for building and testing are in `devDependencies`.

## 0.2.1 (2026-12-15)

### Localization

- `locale/zh.json` declares `meta.detail: README.zh.md` and `locale/en.json`
  declares `meta.detail: README.md`. The DSH plugin detail page resolves the
  document through the locale chain, so a Chinese UI now shows the Chinese
  README instead of falling back to the English package README.

## 0.2.0 (2026-12-14)

Targets DeepSeek Harness `0.3.0-rc.1`. Version `0.1.0` remains the last release
that runs on the `0.2.x` line; this release does not claim both.

### Compatibility

- `engines.dsh`: `^0.2.3-alpha.4` → `^0.3.0-rc.1`.
- Every `@deepseek-ai/dsh-*` dependency pinned to `0.3.0-rc.1`, including the
  four devDependencies and the market index generator.
- Added the seven packages `0.3.0-rc.1` requires as install-time peers but this
  bundle did not declare: `dsh-agent`, `dsh-error`, `dsh-llm`, `dsh-scope`,
  `dsh-session`, `dsh-system-prompt`, `dsh-user-approval`.
- `@deepseek-ai/cordis` peer `^4.1.0` → `~4.2.0`; the devDependency is `4.2.0`.
- `@deepseek-ai/schemastery` `^3.19.0` → `^3.20.0`, which `dsh-settings`
  requires as a peer.
- Added `@deepseek-ai/dsh-agent-loop-testkit` as a devDependency.

### Source

No `src/` change was needed: `defineTool`, `SkillProvider`, `Subprocess`,
`WorkingDirectory.ensure`, `PromptSection`, the bundle manifest fields, and every
patch row and configuration field this bundle uses are unchanged in 0.3.0-rc.1.

The test mount gained `MemorySessionDataService` because `SystemPrompt` now
injects `sessionProjections`; without it the prompt and tool services stay
inactive and the plugin's `inject` list never resolves.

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
