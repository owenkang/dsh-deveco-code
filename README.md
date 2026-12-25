# dsh-deveco-code

English | [中文](README.zh.md)

HarmonyOS agent capability for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), ported from [DevEco Code](https://gitcode.com/openharmony-sig/deveco-code). Installing this bundle adds five agent presets, publishes six HarmonyOS skills, discovers project skills under `.deveco/skill(s)/**/SKILL.md`, injects the ArkTS ruleset DevEco Code gives every ArkTS-writing agent, and registers `devecocli`-backed tools, the `arkts_static_check` verifier, and the `spec_write` SDD artifact tool.

`devecocli` stays the execution surface, exactly as upstream: DevEco Code drives that command line through its shell tool, and so does this package.

## Requirements

| Requirement | Detail |
|---|---|
| DeepSeek Harness | `^0.3.0-rc.5` (declared as `engines.dsh`) |
| Node.js | `>=24.22.3` |
| DevEco Studio | Required for builds, signing, emulators, and device deployment. Its command-line tools provide `devecocli`. |
| `devecocli` | Resolved through `devecocliPath`, which defaults to the pinned npm spec `npm:@deveco/deveco-cli@1.3.14-alpha` run via `npx --yes` |

Set `DEVECO_HOME` to the DevEco Studio installation root when `devecocli` needs it. On macOS the application bundle is normally `/Applications/DevEco-Studio.app/Contents`; the plugin never guesses this value, so pass it through the `devecoHome` option or the host environment.

`devecocliPath` accepts a command name, an absolute path, or an `npm:<name>@<version>` spec; npm specs must pin one exact version and run through `npx --yes` (npm/npx ship with Node.js). The first run downloads the CLI into the npm cache; later runs reuse it. Point `devecocliPath` at an installed CLI if you prefer no network access or a different version; `arkts_static_check` needs a CLI with `check arkts` (`1.3.14-alpha`, the default, has it).

## Install

From the plugin market, add the published `index.json` address as an index source, then install `dsh-deveco-code`. A Git source needs the repository's root `index.json`, which this project generates after the first release (`git+https://github.com/owenkang/dsh-deveco-code.git`). Or install the bundle directly into a profile:

```sh
dsh plugin --profile <name> add dsh-deveco-code@0.3.0
```

Git installs pin a commit:

```sh
dsh plugin --profile <name> add git+https://github.com/owenkang/dsh-deveco-code.git#<commit>
```

The bundle joins the profile's `dsh.profile.bundles` only after it is enabled; enable it in **Plugins** or with the `plugin_manager` tool.

## Presets

| Preset | Role | Prompt mode |
|---|---|---|
| `harmony` | HarmonyOS / ArkTS application development | DSH-native build prompt plus the ArkTS ruleset |
| `harmony-debug` | Sticky ArkTS debugging: runtime errors, crashes, blank screens | Debug prompt plus the ruleset |
| `harmony-dfx` | Isolated fault analysis for AppFreeze, CppCrash, JSCrash; read-only file tools | DFX prompt plus the ruleset |
| `harmony-full` | Everyday use: every standard tool plus the HarmonyOS capability | DSH-native build prompt plus the ruleset |
| `harmony-ask` | Read-only HarmonyOS Q&A over the project and `devecocli docs` | Ask prompt plus the ruleset |

`harmony` and `harmony-full` mount plan mode, so `/plan <message>` enters plan mode and `/plan off` leaves it; the other presets do not register that command.

The capability mounts with the profile, not globally, so a session that never selects a preset pays no catalog or tool-schema cost.

## Tools

Builds, runs, checks, documentation search, and device control go through `devecocli`, both directly through the shell tool and through these tools:

| Tool | Command |
|---|---|
| `harmony_build` | `devecocli build` / `devecocli build clean` |
| `harmony_run` | `devecocli run` |
| `harmony_check` | `devecocli check lint` / `compat` / `arkts` |
| `harmony_docs` | `devecocli docs search` / `read` / `catalog` |
| `harmony_ui` | `devecocli ui layout` / `screenshot` / `click` / `swipe` / `text` … |
| `arkts_static_check` | `devecocli check arkts` on one complete `.ets` block in a throwaway scratch project |
| `spec_write` | Writes `spec.md`, `plan.md`, or `tasks.md` and reports the structural validation result |

`harmony_check` runs a check inside the current project; `arkts_static_check` verifies a single standalone ArkTS code block in a fresh temporary project and never writes to the workspace. It has a 20-second ceiling (the configured `toolTimeoutMs` lowers it when smaller) and is available in every preset that mounts this bundle. The ask prompt asks for at most one call per question; DSH does not hard-refuse a second call because tool execution exposes no last-user-message id.

The bundled `deveco-cli` skill documents the complete command surface. Its text was synchronized against `@deveco/deveco-cli-common@1.3.14-alpha`, the newest published CLI release; the commands a given machine accepts follow the CLI version it installs. A tool result reports the exact command line, its exit status, and the captured output, so a build or check failure reads the way `devecocli` prints it.

The `harmony_*` tools and `arkts_static_check` call that CLI through the configured `devecocliPath` (default `npm:@deveco/deveco-cli@1.3.14-alpha`), so their commands use the same CLI version the bundled skill documents.

The skill marks build, run, and device commands as `[Outside sandbox]`. Those commands reach the host through `ctx.subprocess`, so they run outside the session's workspace sandbox whether the model calls `harmony_build` or the shell tool.

## Project skills

Every skill lookup also scans `.deveco/skill/**/SKILL.md` and `.deveco/skills/**/SKILL.md` in the working directory and each ancestor up to the Git worktree root. Project skills carry rank 100 (`source: project-dsh`), so a repository can replace a bundled skill by using the same name. Manifests with invalid frontmatter or a non-kebab-case name are skipped, symbolic links are not followed, and outside a Git checkout only the working directory's `.deveco` is scanned. The DSH skill registry caches a directory lookup, so adding or editing project skills takes effect at the next catalog refresh (a new session or reload). The standard `.dsh/skills` and `.agents/skills` roots remain owned by `dsh-skill-filesystem`.

## Configuration

Every option is a validated field of the plugin's `Config`, settable from `cordis.yml`:

| Option | Default | Meaning |
|---|---|---|
| `assetRoot` | the package's `assets/` | Absolute directory holding `skills/` and `prompts/` |
| `prompt` | `rules` | `rules` injects the ArkTS ruleset; `full` prepends the DSH-native build prompt; `debug`, `ask`, and `dfx` prepend their DSH-adapted prompts; `plan`, `explore`, `goal`, `spec-implementation`, and `spec-verify` are compatibility aliases that inject the ruleset only; `none` injects nothing |
| `devecocliPath` | `npm:@deveco/deveco-cli@1.3.14-alpha` | Command name or absolute path resolved through `ctx.subprocess`, or an `npm:<name>@<version>` spec run through `npx --yes` |
| `devecoHome` | unset | Value exported to `devecocli` as `DEVECO_HOME`; unset inherits the host environment |
| `toolTimeoutMs` | `900000` | Deadline for one `devecocli` invocation |
| `maxOutputBytes` | `65536` | Per-stream capture window |

The retired upstream agent prompt files are no longer bundled. `full` uses `assets/prompts/build.txt` (a DSH-native prompt); `ask`, `debug`, and `dfx` use their DSH-adapted files under `assets/prompts/`. See [CHANGELOG.md](CHANGELOG.md) for the prompt-ownership change.

## Platform support

| Host | Status |
|---|---|
| macOS (`darwin`) | Built and unit-tested on macOS; `PATH`, `~/.local/bin`, and version-manager shims (volta, nvm, homebrew) all resolve |
| Linux (`linux`) | Same code path as macOS; not exercised on a Linux host in this release |
| Windows (`win32`) | The bundle patch swaps the bash row for `dsh-tool-pwsh`, and `devecocli` resolves through `PATHEXT` (`devecocli.cmd`). Not exercised on a Windows host in this release |

No source file contains a machine-specific path. Executable lookup asks the host's `ctx.subprocess`; the only built-in fallback is the installer's per-user location `~/.local/bin`, resolved from `os.homedir()`.

## What is ported

| Upstream asset | Here |
|---|---|
| `packages/opencode/resources/skills/customize-deveco` | `assets/skills/customize-deveco` |
| `packages/opencode/resources/skills/hmos-design-to-arkts` | `assets/skills/hmos-design-to-arkts` |
| `@deveco/deveco-cli-common@1.3.14-alpha` `skills/*` — `deveco-cli`, `hmos-arkui-develop-skill`, `hmos-dfx-analyzer`, `hmos-one-sdk-skill` | `assets/skills/` |
| `packages/opencode/src/agent/prompt/` — `ask`, `debug`, and `dfx` text adapted for DSH, plus the DSH-native `build` prompt | `assets/prompts/` |
| Upstream ArkTS ruleset (`rules/common.txt`, injected by DevEco Code's Harness) | `assets/prompts/rules/common.txt` |
| `packages/opencode/src/tool/arkts_static_check.{ts,txt}` | `src/arkts-check.ts` |
| Project `.deveco/skill(s)/**/SKILL.md` discovery | `src/skills.ts` |
| `spec_write` tool and its document validator | `src/spec-write.ts`, `src/document-validation/` |

## Synchronization

Two sources feed this package. The DevEco Code repository supplies `customize-deveco`, `hmos-design-to-arkts`, the ArkTS ruleset, and the upstream text from which the DSH-adapted `ask`, `debug`, and `dfx` prompts are derived; `@deveco/deveco-cli-common` supplies the four CLI skills at its published version. This release tracks repository `develop` at commit `367fe65bbbcd4db3b8e1661609424239cc5f722a` (2026-12-24) and CLI `1.3.14-alpha`. See [CHANGELOG.md](CHANGELOG.md) for the per-release sources and the exact differences.

Two upstream decisions shape the port:

- **Four skills moved out of the repository into `@deveco/deveco-cli-common`.** This package copies them from that package; refreshing them means bumping the tracked CLI version. `ui-verification-with-deeplink` has no source in either place and is not bundled.
- **Upstream prompts assume DevEco Code's host.** DevEco Code now receives `build` and `plan` from its Harness, and its other legacy agent prompts (`goal`, `explore`, `spec-*`, compaction/summary/title) refer to tools and slash commands DSH does not provide. This package no longer copies those files: `full` prepends a DSH-native build prompt, `ask`/`debug`/`dfx` use DSH-adapted prompts, and `rules` plus the retired `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify` modes inject the ArkTS ruleset only. DSH handles planning, compaction, summaries, and titles itself.

DSH-specific adaptations of the ported text:

- Host tool names are rewritten to the names DSH exposes: `todowrite` → `todo_write`, `question` → `ask_user_question`, `websearch` → `web_search`, and `task`/`general` subagent wording → `subagent`. `customize-deveco` keeps its original DevEco Code permission-key names.
- The `hmos-design-to-arkts` skill and its two capability instructions drop the upstream `d2aBuildRunDir` build-telemetry parameter because the DSH shell has no such parameter; the single-command build and `workdir` rules remain. The debug prompt's `debug_exit` / `/debug clear` steps become preset-switch guidance, and the DFX prompt enters through the `harmony-dfx` preset instead of an upstream `/analyze` child session.
- Not ported, with DSH-native alternatives: upstream `ux_truncation_check` needs DevEco Code's built-in multimodal model, so use the DSH model's own image input when it accepts images together with `harmony_ui` / `devecocli ui screenshot` and user review; hdc-guard is DevEco Code's host guard, so DSH's own sandbox, permissions, and approval policy govern command execution; IDE-only panels and MCP features are outside a DSH plugin, and the equivalent `devecocli` commands (`profiler`, `debug`, `workflow`, …) remain available through the shell or the `harmony_*` tools.

## Build and test

```sh
pnpm install
pnpm run build      # tsc -p tsconfig.build.json → lib/
pnpm run typecheck  # src and tests, no emit
pnpm run test       # vitest (34 tests)
```

The published package carries `lib/`, `src/`, `assets/`, `locale/`, `cordis.patch.yml`, `icon.svg`, and `index.json`.

## Market metadata

Release steps live in [PUBLISHING.md](PUBLISHING.md).

| Field | Value |
|---|---|
| Bundle declaration | `dsh.bundle.patch: ./cordis.patch.yml`, `dsh.manifestVersion: 1` |
| DSH compatibility | `engines.dsh: ^0.3.0-rc.5` |
| Display metadata | `locale/<language>.json` `meta.title` / `meta.description` |
| Icon | `icon.svg` (referenced by `index.json`) |
| Index | `index.json`, format 1 of the DSH plugin market index |

Regenerate the index after a release commit:

```sh
pnpm run market:index                 # records HEAD as the install commit
node scripts/build-market-index.mjs --check
```

The index is published by Git: commit `index.json` and push. The document is read from the default branch, and its version entry pins the release commit a client installs.

## License

Apache-2.0. The ported skills, prompts, and rules remain Apache-2.0 material from DevEco Code; see [NOTICE](NOTICE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
