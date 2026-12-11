# Third-party notices

This package redistributes material from the projects below. Their notices are
preserved as required by their licenses.

## DevEco Code

- Source: <https://gitcode.com/openharmony-sig/deveco-code>
- License: Apache License 2.0 (`LICENSE`)
- Copyright: 2025-present DevEco Code Contributors
- Material used: the HarmonyOS skills under `assets/skills/` (originally
  `packages/opencode/resources/skills/`), the agent prompts under
  `assets/prompts/` (originally `packages/opencode/src/agent/prompt/`), the ArkTS
  codegen rules (`rules/common.txt`), and the `spec_write` artifact tool with its
  document validator (`packages/opencode/src/tool/spec.ts` and
  `document-validation/` in the versions this port started from).

## DevEco CLI common package

- Source: <https://www.npmjs.com/package/@deveco/deveco-cli-common>
- Versions used: `1.3.12` (stable line) and `1.3.14-alpha` (`hmos-one-sdk-skill`
  only; no stable release carries it yet)
- License: Apache License 2.0 (the package ships its own `LICENSE` and `NOTICE`)
- Material used: `skills/deveco-cli`, `skills/hmos-arkui-develop-skill`,
  `skills/hmos-dfx-analyzer`, and `skills/hmos-one-sdk-skill`, copied into
  `assets/skills/` and published through this bundle's skill provider.

`hmos-one-sdk-skill/SKILL.md` declares its own MIT license and the Huawei
Developer Team as author; that declaration travels with the copied skill.

## OpenCode

- Source: <https://github.com/anomalyco/opencode>
- License: MIT (`LICENSES/MIT.txt`), sublicensed under Apache-2.0 in DevEco Code
- Copyright: 2025 opencode
- Material used: indirectly, through the DevEco Code material above.

## Runtime dependencies installed from npm

These are declared in `package.json` and are not bundled into this repository.
Each publishes its own license file.

| Package | License |
|---|---|
| `@deepseek-ai/dsh-*` | MIT |
| `@deepseek-ai/cordis` | MIT |
| `@deepseek-ai/schemastery` | MIT |
| `js-yaml` | MIT |

## Not distributed here

DevEco Studio and its `devecocli` command are prerequisites supplied by the user;
this package neither bundles nor redistributes them.
