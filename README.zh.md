# dsh-deveco-code

[English](README.md) | 中文

把 [DevEco Code](https://gitcode.com/openharmony-sig/deveco-code) 的 HarmonyOS 智能体能力移植到 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)。安装这个 bundle 会新增五个预设，发布六个 HarmonyOS 技能，发现项目 `.deveco/skill(s)/**/SKILL.md` 下的技能，注入 ArkTS 规则集，并注册以 `devecocli` 为执行面的工具、`arkts_static_check` 校验工具与 `spec_write` 产物工具。

`devecocli` 仍是唯一执行面，与上游一致：DevEco Code 通过 shell 工具调用它，这里也一样。

## 前置条件

| 项 | 要求 |
|---|---|
| DeepSeek Harness | `^0.3.0-rc.5`（声明在 `engines.dsh`） |
| Node.js | `>=24.22.3` |
| DevEco Studio | 编译、签名、模拟器、真机部署都需要；其命令行工具提供 `devecocli` |
| `devecocli` | 经 `devecocliPath` 解析，默认是固定 npm 规格 `npm:@deveco/deveco-cli@1.3.14-alpha`，通过 `npx --yes` 执行 |

`devecocli` 需要 DevEco Studio 安装目录时，设置 `DEVECO_HOME`。macOS 上应用包通常在 `/Applications/DevEco-Studio.app/Contents`；插件不猜这个值，通过 `devecoHome` 选项或宿主环境传入。

`devecocliPath` 接受命令名、绝对路径或 `npm:<name>@<version>` 规格；npm 规格必须固定一个精确版本，经 `npx --yes` 执行（npm/npx 随 Node.js 提供）。首次运行会把 CLI 下载到 npm 缓存，之后复用。若希望离线或换用其它版本，可把 `devecocliPath` 指向本机已安装的 CLI；`arkts_static_check` 需要支持 `check arkts` 的 CLI（默认的 `1.3.14-alpha` 支持）。

## 安装

在插件市场把发布后的 `index.json` 地址加为索引源，然后安装 `dsh-deveco-code`。Git 源需要仓库根目录的 `index.json`，本项目在首次发布后生成（`git+https://github.com/owenkang/dsh-deveco-code.git`）。也可直接装进 profile：

```sh
dsh plugin --profile <name> add dsh-deveco-code@0.3.0
```

Git 安装需固定提交：

```sh
dsh plugin --profile <name> add git+https://github.com/owenkang/dsh-deveco-code.git#<commit>
```

bundle 只有在启用后才进入 profile 的 `dsh.profile.bundles`；在 **插件** 页或 `plugin_manager` 工具中启用。

## 预设

| 预设 | 用途 | 提示词模式 |
|---|---|---|
| `harmony` | HarmonyOS / ArkTS 应用开发 | DSH 自有的 build 提示词加 ArkTS 规则集 |
| `harmony-debug` | 常驻 ArkTS 调试：运行时错误、崩溃、白屏 | debug 提示词加规则集 |
| `harmony-dfx` | 隔离的故障分析（AppFreeze、CppCrash、JSCrash），文件工具只读 | DFX 提示词加规则集 |
| `harmony-full` | 日常使用：全部标准工具加 HarmonyOS 能力 | DSH 自有的 build 提示词加规则集 |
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
| `arkts_static_check` | 在一次性临时工程中对单个完整 `.ets` 代码块运行 `devecocli check arkts` |
| `spec_write` | 写入 `spec.md`、`plan.md` 或 `tasks.md`，并返回结构校验结果 |

`harmony_check` 检查当前工程；`arkts_static_check` 在全新临时工程中校验单个独立 ArkTS 代码块，不会写入用户工作区。它的检查上限为 20 秒（配置的 `toolTimeoutMs` 更小时取较小值），在所有挂载本包的预设中可用。ask 提示词要求每个问题最多调用一次；DSH 的工具执行上下文不提供最后一条用户消息 ID，因此不会硬拒绝第二次调用。

命令全集见内置的 `deveco-cli` 技能。该技能文本对齐 `@deveco/deveco-cli-common@1.3.14-alpha`（最新发布的 CLI）；具体机器能用的命令以它安装的 CLI 版本为准。工具结果给出实际命令行、退出状态与捕获输出，编译或检查失败读起来与 `devecocli` 原生输出一致。

`harmony_*` 工具与 `arkts_static_check` 通过配置的 `devecocliPath`（默认 `npm:@deveco/deveco-cli@1.3.14-alpha`）调用该 CLI，因此实际执行的命令版本与内置技能描述一致。

技能把编译、运行、设备命令标为 `[Outside sandbox]`。这些命令经 `ctx.subprocess` 直达宿主，因此无论模型调用 `harmony_build` 还是 shell 工具，都在会话工作区沙箱之外执行。

## 项目技能

每次技能查找还会扫描工作目录及其每一级父目录（直到 Git 工作树根）下的 `.deveco/skill/**/SKILL.md` 与 `.deveco/skills/**/SKILL.md`。项目技能使用 rank 100（`source: project-dsh`），因此仓库可以用同名技能替换内置技能。frontmatter 非法或名称不符合 kebab-case 的清单会被跳过，不跟随符号链接；不在 Git 仓库内时只扫描工作目录自己的 `.deveco`。DSH 技能注册表会缓存按目录的查找结果，所以新增或编辑项目技能要在下一次目录刷新（新会话或重载）后生效。标准的 `.dsh/skills` 与 `.agents/skills` 仍由 `dsh-skill-filesystem` 负责。

## 配置

每个选项都是插件的 `Config` 字段，可在 `cordis.yml` 中设置：

| 选项 | 默认 | 含义 |
|---|---|---|
| `assetRoot` | 包内 `assets/` | 存放 `skills/` 与 `prompts/` 的绝对目录 |
| `prompt` | `rules` | `rules` 注入 ArkTS 规则集；`full` 先输出 DSH 自有的 build 提示词；`debug`、`ask`、`dfx` 先输出各自 DSH 适配提示词；`plan`、`explore`、`goal`、`spec-implementation`、`spec-verify` 是仅注入规则集的兼容别名；`none` 不注入 |
| `devecocliPath` | `npm:@deveco/deveco-cli@1.3.14-alpha` | 经 `ctx.subprocess` 解析的命令名或绝对路径，或经 `npx --yes` 执行的 `npm:<name>@<version>` 规格 |
| `devecoHome` | 未设置 | 作为 `DEVECO_HOME` 传给 `devecocli`；未设置时继承宿主环境 |
| `toolTimeoutMs` | `900000` | 单次 `devecocli` 调用期限 |
| `maxOutputBytes` | `65536` | 每路输出的捕获窗口 |

不再随包携带已退役的上游 agent 提示词文件。`full` 读取 `assets/prompts/build.txt`（DSH 自有提示词）；`ask`、`debug`、`dfx` 读取 `assets/prompts/` 下各自的 DSH 适配文件。提示词归属的变化见 [CHANGELOG.md](CHANGELOG.md)。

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
| `@deveco/deveco-cli-common@1.3.14-alpha` 的 `skills/*`：`deveco-cli`、`hmos-arkui-develop-skill`、`hmos-dfx-analyzer`、`hmos-one-sdk-skill` | `assets/skills/` |
| `packages/opencode/src/agent/prompt/` — 经 DSH 适配的 `ask`、`debug`、`dfx` 文本，以及 DSH 自有的 `build` 提示词 | `assets/prompts/` |
| 上游 ArkTS 规则集（`rules/common.txt`，由 DevEco Code 的 Harness 注入） | `assets/prompts/rules/common.txt` |
| `packages/opencode/src/tool/arkts_static_check.{ts,txt}` | `src/arkts-check.ts` |
| 项目 `.deveco/skill(s)/**/SKILL.md` 发现逻辑 | `src/skills.ts` |
| `spec_write` 工具及文档校验器 | `src/spec-write.ts`、`src/document-validation/` |

## 同步来源

本包由两个来源供给。DevEco Code 仓库提供 `customize-deveco`、`hmos-design-to-arkts`、ArkTS 规则集，以及 `ask`、`debug`、`dfx` 经 DSH 适配提示词所依据的上游文本；`@deveco/deveco-cli-common` 以其已发布版本提供四个 CLI 技能。本版本跟踪仓库 `develop` 提交 `367fe65bbbcd4db3b8e1661609424239cc5f722a`（2026-12-24）与 CLI `1.3.14-alpha`。每次发布的来源与具体差异见 [CHANGELOG.md](CHANGELOG.md)。

上游的两个决定影响了移植方式：

- **四个技能移出仓库，进入 `@deveco/deveco-cli-common`。** 本包从该包复制，刷新方式就是升级跟踪的 CLI 版本。`ui-verification-with-deeplink` 在两个来源里都没有，不再随包提供。
- **上游提示词假定了 DevEco Code 的宿主。** DevEco Code 现在由其 Harness 提供 `build` 与 `plan`，其余遗留 agent 提示词（`goal`、`explore`、`spec-*`、compaction/summary/title）也引用了 DSH 没有的工具与斜杠命令。本包不再携带这些文件：`full` 先输出 DSH 自有的 build 提示词，`ask`/`debug`/`dfx` 使用 DSH 适配提示词，`rules` 以及退役的 `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify` 模式只注入 ArkTS 规则集。规划、压缩、摘要与标题由 DSH 自己处理。

移植文本的 DSH 适配：

- 宿主工具名改写为 DSH 实际提供的名称：`todowrite` → `todo_write`、`question` → `ask_user_question`、`websearch` → `web_search`，`task`/`general` 子 agent 表述改为 `subagent`。`customize-deveco` 保留原 DevEco Code 权限配置键名。
- `hmos-design-to-arkts` 技能与两个能力指令去掉上游的 `d2aBuildRunDir` 构建遥测参数要求，因为 DSH 的 shell 没有这个参数；单命令构建与 `workdir` 规则保留。debug 提示词中的 `debug_exit` / `/debug clear` 步骤改为切换预设的指引；DFX 提示词通过 `harmony-dfx` 预设直接进入，而不是上游 `/analyze` 子会话。
- 未移植项在 DSH 侧有对应做法：上游 `ux_truncation_check` 依赖 DevEco Code 内置多模态模型，改用支持图片输入的 DSH 模型配合 `harmony_ui` / `devecocli ui screenshot` 与用户确认；hdc guard 是 DevEco Code 的宿主防护，DSH 侧由自身的沙箱、权限与审批策略约束命令执行；仅限 IDE 的面板与 MCP 功能不属于 DSH 插件范围，等价的 `devecocli` 命令（`profiler`、`debug`、`workflow` 等）仍可通过 shell 或 `harmony_*` 工具使用。

## 构建与测试

```sh
pnpm install
pnpm run build      # tsc -p tsconfig.build.json → lib/
pnpm run typecheck  # src 与 tests，不产出
pnpm run test       # vitest（34 个测试）
```

发布包携带 `lib/`、`src/`、`assets/`、`locale/`、`cordis.patch.yml`、`icon.svg`、`index.json`。

## 市场元数据

发布步骤见 [PUBLISHING.md](PUBLISHING.md)。

| 字段 | 值 |
|---|---|
| bundle 声明 | `dsh.bundle.patch: ./cordis.patch.yml`，`dsh.manifestVersion: 1` |
| DSH 兼容 | `engines.dsh: ^0.3.0-rc.5` |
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
