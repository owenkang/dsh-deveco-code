# dsh-deveco-code

[English](README.md) | 中文

把 [DevEco Code](https://gitcode.com/openharmony-sig/deveco-code) 的 HarmonyOS 智能体能力移植到 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)。安装这个 bundle 会新增五个预设，发布六个 HarmonyOS 技能，注入 ArkTS 规则集，并注册以 `devecocli` 为执行面的工具与 `spec_write` 产物工具。

`devecocli` 仍是唯一执行面，与上游一致：DevEco Code 通过 shell 工具调用它，这里也一样。

## 前置条件

| 项 | 要求 |
|---|---|
| DeepSeek Harness | `^0.3.0-rc.1`（声明在 `engines.dsh`） |
| Node.js | `>=24.22.3` |
| DevEco Studio | 编译、签名、模拟器、真机部署都需要；其命令行工具提供 `devecocli` |
| `devecocli` | 能从 `PATH`、`~/.local/bin/devecocli` 或 `devecocliPath` 选项解析到 |

`devecocli` 需要 DevEco Studio 安装目录时，设置 `DEVECO_HOME`。macOS 上应用包通常在 `/Applications/DevEco-Studio.app/Contents`；插件不猜这个值，通过 `devecoHome` 选项或宿主环境传入。

## 安装

在插件市场把发布后的 `index.json` 地址加为索引源，然后安装 `dsh-deveco-code`。Git 源需要仓库根目录的 `index.json`，本项目在首次发布后生成（`git+https://github.com/owenkang/dsh-deveco-code.git`）。也可直接装进 profile：

```sh
dsh plugin --profile <name> add dsh-deveco-code@0.1.0
```

Git 安装需固定提交：

```sh
dsh plugin --profile <name> add git+https://github.com/owenkang/dsh-deveco-code.git#<commit>
```

bundle 只有在启用后才进入 profile 的 `dsh.profile.bundles`；在 **插件** 页或 `plugin_manager` 工具中启用。

## 预设

| 预设 | 用途 | 提示词模式 |
|---|---|---|
| `harmony` | HarmonyOS / ArkTS 应用开发 | DevEco Code 的 build 提示词加 ArkTS 规则集 |
| `harmony-debug` | 常驻 ArkTS 调试：运行时错误、崩溃、白屏 | debug 提示词加规则集 |
| `harmony-dfx` | 隔离的故障分析（AppFreeze、CppCrash、JSCrash），文件工具只读 | DFX 提示词加规则集 |
| `harmony-full` | 日常使用：全部标准工具加 HarmonyOS 能力 | build 提示词加规则集 |
| `harmony-ask` | 只读的 HarmonyOS 问答，依据项目与 `devecocli docs` 回答 | ask 提示词加规则集 |

`harmony` 与 `harmony-full` 挂载了计划模式，可用 `/plan <说明>` 进入、`/plan off` 退出；其余预设不注册该命令。

能力随预设挂载，不全局生效；不选这些预设的会话不承担目录行与工具 schema 的 token 成本。

## 工具

编译、运行、检查、文档检索、设备控制都走 `devecocli`，既可经 shell 工具直接调用，也可经以下工具：

| 工具 | 命令 |
|---|---|
| `harmony_build` | `devecocli build` / `devecocli build clean` |
| `harmony_run` | `devecocli run` |
| `harmony_check` | `devecocli check lint` / `compat` / `arkts` |
| `harmony_docs` | `devecocli docs search` / `read` / `catalog` |
| `harmony_ui` | `devecocli ui layout` / `screenshot` / `click` / `swipe` / `text` … |
| `spec_write` | 写入 `spec.md`、`plan.md` 或 `tasks.md`，并返回结构校验结果 |

命令全集见内置的 `deveco-cli` 技能。该技能文本对齐 `@deveco/deveco-cli-common@1.3.12`（最新稳定版 CLI）；具体机器能用的命令以它安装的 CLI 版本为准。工具结果给出实际命令行、退出状态与捕获输出，编译或检查失败读起来与 `devecocli` 原生输出一致。

技能把编译、运行、设备命令标为 `[Outside sandbox]`。这些命令经 `ctx.subprocess` 直达宿主，因此无论模型调用 `harmony_build` 还是 shell 工具，都在会话工作区沙箱之外执行。

## 配置

每个选项都是插件的 `Config` 字段，可在 `cordis.yml` 中设置：

| 选项 | 默认 | 含义 |
|---|---|---|
| `assetRoot` | 包内 `assets/` | 存放 `skills/` 与 `prompts/` 的绝对目录 |
| `prompt` | `rules` | `rules` 注入 ArkTS 规则集；命名模式（`full`、`debug`、`ask`、`plan`、`explore`、`dfx`、`goal`、`spec-implementation`、`spec-verify`）先输出对应上游提示词；`none` 不注入 |
| `devecocliPath` | `devecocli` | 经 `ctx.subprocess` 解析的命令名或绝对路径 |
| `devecoHome` | 未设置 | 作为 `DEVECO_HOME` 传给 `devecocli`；未设置时继承宿主环境 |
| `toolTimeoutMs` | `900000` | 单次 `devecocli` 调用期限 |
| `maxOutputBytes` | `65536` | 每路输出的捕获窗口 |

## 平台支持

| 宿主 | 状态 |
|---|---|
| macOS（`darwin`） | 已在 macOS 构建并通过单元测试；`PATH`、`~/.local/bin` 与版本管理器 shim（volta、nvm、homebrew）都能解析 |
| Linux（`linux`） | 与 macOS 同一代码路径；本次发布未在 Linux 主机实测 |
| Windows（`win32`） | bundle patch 在 Windows 上换成 `dsh-tool-pwsh`，`devecocli` 经 `PATHEXT`（`devecocli.cmd`）解析；本次发布未在 Windows 主机实测 |

源码不含任何机器相关路径。可执行文件查找交给宿主的 `ctx.subprocess`，唯一内置回退是安装器的按用户位置 `~/.local/bin`，由 `os.homedir()` 计算。

## 移植内容

| 上游资产 | 本包位置 |
|---|---|
| `packages/opencode/resources/skills/customize-deveco` | `assets/skills/customize-deveco` |
| `packages/opencode/resources/skills/hmos-design-to-arkts` | `assets/skills/hmos-design-to-arkts` |
| `@deveco/deveco-cli-common@1.3.12` 的 `skills/*`：`deveco-cli`、`hmos-arkui-develop-skill`、`hmos-dfx-analyzer` | `assets/skills/` |
| `@deveco/deveco-cli-common@1.3.14-alpha` 的 `skills/hmos-one-sdk-skill`（稳定版尚未包含） | `assets/skills/` |
| `packages/opencode/src/agent/prompt/*.txt` | `assets/prompts/` |
| 上游 ArkTS 规则集（`rules/common.txt`，由 DevEco Code 的 Harness 注入） | `assets/prompts/rules/common.txt` |
| `spec_write` 工具及文档校验器 | `src/spec-write.ts`、`src/document-validation/` |

## 同步来源

本包由两个来源供给。DevEco Code 仓库提供 `customize-deveco`、`hmos-design-to-arkts`、agent 提示词与 ArkTS 规则集；`@deveco/deveco-cli-common` 以稳定版提供三个 CLI 技能，`hmos-one-sdk-skill` 取首个包含它的 alpha 版本。本版本跟踪仓库 `develop` 提交 `3035eb6d83d567923290dcf3879ecbeece402a4f`、CLI `1.3.12`，以及来自 `1.3.14-alpha` 的 `hmos-one-sdk-skill`。每次发布的来源与具体差异见 [CHANGELOG.md](CHANGELOG.md)。

上游的两个决定影响了移植方式：

- **四个技能移出仓库，进入 `@deveco/deveco-cli-common`。** 本包从该包复制，刷新方式就是升级跟踪的 CLI 版本。`ui-verification-with-deeplink` 在两个来源里都没有，不再随包提供。
- **`build` 与 `plan` 提示词被上游换成占位符。** DevEco Code 改为由其 Harness 注入（`[PROMPT DEFINED BY HARNESS]`）。本包保留仓库内最后一份完整版本，使 `prompt: full` 与 `prompt: plan` 仍能产出可用系统提示词；不复制占位符。

## 构建与测试

```sh
pnpm install
pnpm run build      # tsc -p tsconfig.build.json → lib/
pnpm run typecheck  # src 与 tests，不产出
pnpm run test       # vitest
```

发布包携带 `lib/`、`src/`、`assets/`、`locale/`、`cordis.patch.yml`、`icon.svg`、`index.json`。

## 市场元数据

发布步骤见 [PUBLISHING.md](PUBLISHING.md)。

| 字段 | 值 |
|---|---|
| bundle 声明 | `dsh.bundle.patch: ./cordis.patch.yml`，`dsh.manifestVersion: 1` |
| DSH 兼容 | `engines.dsh: ^0.3.0-rc.1` |
| 展示元数据 | `locale/<language>.json` 的 `meta.title` / `meta.description` |
| 图标 | `icon.svg`（`index.json` 引用） |
| 索引 | `index.json`，DSH 插件市场索引格式 1 |

发布提交后重新生成索引：

```sh
pnpm run market:index                 # 记录 HEAD 为安装提交
node scripts/build-market-index.mjs --check
```

索引通过 Git 发布：提交并推送 `index.json`。索引文档从默认分支读取，其中的版本条目固定客户端安装的提交。

## 许可证

Apache-2.0。移植的技能、提示词与规则仍是 DevEco Code 的 Apache-2.0 内容；见 [NOTICE](NOTICE) 与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
