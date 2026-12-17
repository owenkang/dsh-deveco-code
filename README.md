# dsh-deveco-code

English | [中文](README.zh.md)

HarmonyOS agent capability for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness), ported from [DevEco Code](https://gitcode.com/openharmony-sig/deveco-code). Installing this bundle adds five agent presets, publishes six HarmonyOS skills, injects the ArkTS ruleset DevEco Code gives every ArkTS-writing agent, and registers `devecocli`-backed tools plus the `spec_write` SDD artifact tool.

`devecocli` stays the execution surface, exactly as upstream: DevEco Code drives that command line through its shell tool, and so does this package.

## Requirements

| Requirement | Detail |
|---|---|
| DeepSeek Harness | `^0.3.0-rc.1` (declared as `engines.dsh`) |
| Node.js | `>=24.22.3` |
| DevEco Studio | Required for builds, signing, emulators, and device deployment. Its command-line tools provide `devecocli`. |
| `devecocli` | Must resolve through `PATH`, `~/.local/bin/devecocli`, or the `devecocliPath` option |

Set `DEVECO_HOME` to the DevEco Studio installation root when `devecocli` needs it. On macOS the application bundle is normally `/Applications/DevEco-Studio.app/Contents`; the plugin never guesses this value, so pass it through the `devecoHome` option or the host environment.

## Install

From the plugin market, add the published `index.json` address as an index source, then install `dsh-deveco-code`. A Git source needs the repository's root `index.json`, which this project generates after the first release (`git+https://github.com/owenkang/dsh-deveco-code.git`). Or install the bundle directly into a profile:

```sh
dsh plugin --profile <name> add dsh-deveco-code@0.1.0
```

Git installs pin a commit:

```sh
dsh plugin --profile <name> add git+https://github.com/owenkang/dsh-deveco-code.git#<commit>
```

The bundle joins the profile's `dsh.profile.bundles` only after it is enabled; enable it in **Plugins** or with the `plugin_manager` tool.

## Presets

| Preset | Role | Prompt mode |
|---|---|---|
| `harmony` | HarmonyOS / ArkTS application development | DevEco Code's build prompt plus the ArkTS ruleset |
| `harmony-debug` | Sticky ArkTS debugging: runtime errors, crashes, blank screens | Debug prompt plus the ruleset |
| `harmony-dfx` | Isolated fault analysis for AppFreeze, CppCrash, JSCrash; read-only file tools | DFX prompt plus the ruleset |
| `harmony-full` | Everyday use: every standard tool plus the HarmonyOS capability | Build prompt plus the ruleset |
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
| `spec_write` | Writes `spec.md`, `plan.md`, or `tasks.md` and reports the structural validation result |

The bundled `deveco-cli` skill documents the complete command surface. Its text was synchronized against `@deveco/deveco-cli-common@1.3.12`, the newest stable CLI release; the commands a given machine accepts follow the CLI version it installs. A tool result reports the exact command line, its exit status, and the captured output, so a build or check failure reads the way `devecocli` prints it.

The skill marks build, run, and device commands as `[Outside sandbox]`. Those commands reach the host through `ctx.subprocess`, so they run outside the session's workspace sandbox whether the model calls `harmony_build` or the shell tool.

## Configuration

Every option is a validated field of the plugin's `Config`, settable from `cordis.yml`:

| Option | Default | Meaning |
|---|---|---|
| `assetRoot` | the package's `assets/` | Absolute directory holding `skills/` and `prompts/` |
| `prompt` | `rules` | `rules` injects the ArkTS ruleset; a named mode (`full`, `debug`, `ask`, `plan`, `explore`, `dfx`, `goal`, `spec-implementation`, `spec-verify`) prepends that upstream agent prompt; `none` injects nothing |
| `devecocliPath` | `devecocli` | Command name or absolute path resolved through `ctx.subprocess` |
| `devecoHome` | unset | Value exported to `devecocli` as `DEVECO_HOME`; unset inherits the host environment |
| `toolTimeoutMs` | `900000` | Deadline for one `devecocli` invocation |
| `maxOutputBytes` | `65536` | Per-stream capture window |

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
| `@deveco/deveco-cli-common@1.3.12` `skills/*` — `deveco-cli`, `hmos-arkui-develop-skill`, `hmos-dfx-analyzer` | `assets/skills/` |
| `@deveco/deveco-cli-common@1.3.14-alpha` `skills/hmos-one-sdk-skill` — no stable release carries it yet | `assets/skills/` |
| `packages/opencode/src/agent/prompt/*.txt` | `assets/prompts/` |
| Upstream ArkTS ruleset (`rules/common.txt`, injected by DevEco Code's Harness) | `assets/prompts/rules/common.txt` |
| `spec_write` tool and its document validator | `src/spec-write.ts`, `src/document-validation/` |

## Synchronization

Two sources feed this package. The DevEco Code repository supplies `customize-deveco`, `hmos-design-to-arkts`, the agent prompts, and the ArkTS ruleset; `@deveco/deveco-cli-common` supplies three CLI skills at its stable version and `hmos-one-sdk-skill` at the alpha version that first carries it. This release tracks repository `develop` at commit `3035eb6d83d567923290dcf3879ecbeece402a4f`, CLI `1.3.12`, and `hmos-one-sdk-skill` from `1.3.14-alpha`. See [CHANGELOG.md](CHANGELOG.md) for the per-release sources and the exact differences.

Two upstream decisions shape the port:

- **Four skills moved out of the repository into `@deveco/deveco-cli-common`.** This package copies them from that package; refreshing them means bumping the tracked CLI version. `ui-verification-with-deeplink` has no source in either place and is not bundled.
- **Upstream replaced `build` and `plan` prompts with a placeholder.** DevEco Code now receives those prompts from its Harness (`[PROMPT DEFINED BY HARNESS]`). This package keeps the last complete in-tree versions so `prompt: full` and `prompt: plan` still produce a usable system prompt; it deliberately does not copy the placeholder.

## Build and test

```sh
pnpm install
pnpm run build      # tsc -p tsconfig.build.json → lib/
pnpm run typecheck  # src and tests, no emit
pnpm run test       # vitest
```

The published package carries `lib/`, `src/`, `assets/`, `locale/`, `cordis.patch.yml`, `icon.svg`, and `index.json`.

## Market metadata

Release steps live in [PUBLISHING.md](PUBLISHING.md).

| Field | Value |
|---|---|
| Bundle declaration | `dsh.bundle.patch: ./cordis.patch.yml`, `dsh.manifestVersion: 1` |
| DSH compatibility | `engines.dsh: ^0.3.0-rc.1` |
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
