# AGENTS.md — dsh-deveco-code 项目开发上下文

本文件是本仓库所有 AI 辅助开发的基线上下文。开始修改前先读 §0、§5、§6；只读排查至少读 §1、§2、§4。文中的行为描述以仓库当前源码为准，`2026-12-25` 的实测结果与「工作树未提交」状态单独标注，未验证项集中在 §6。

## 0. 文档定位与维护规则

- 定位：记录本项目（DeepSeek Harness 的 HarmonyOS 智能体能力插件，包名 `dsh-deveco-code`）的功能定位、业务逻辑、架构设计、技术栈、模块划分、核心流程、开发规范与变更历史，作为 AI 会话读取项目事实的第一手依据。
- 唯一可信来源：行为以 `src/` 与 `cordis.patch.yml` 为准，资产以 `assets/` 为准，兼容范围以 `package.json` 的 `engines` 为准。本文件与源码冲突时以源码为准，并在同一次改动中修正本文件。
- 更新触发条件：任何功能变更、架构调整、开发规范更新、依赖或宿主兼容范围变更、版本发布、市场索引变化之后，必须在同一提交或同一批工作内更新本文件。
- 维护动作：
  1. 改写受影响章节，删除或改写已过时的条目，不留两份互相矛盾的描述。
  2. 在本文件末尾「§7 历史开发记录」的**章节末尾追加**一条最新记录，写清变更时间、变更内容、影响范围；历史条目只追加不重写（确需更正时新增一条注明更正）。
  3. 更新 §1 状态表中的版本、当前工作树状态与基线。
  4. 更新本文件后执行 `node scripts/check-sensitive.mjs`（或 `pnpm run verify`）；本文件会被 `verify:desensitize` 扫描，禁止写入本机用户名、主机名、用户主目录绝对路径、数据卷绝对路径、内部项目/厂商名或任何凭据样例（规则见 §5.5）。
- 发布范围：本文件不在 `package.json` 的 `files` 白名单内，不随 npm 包发布，仅供仓库内协作使用。

## 1. 项目概述

`dsh-deveco-code` 是 DeepSeek Harness（DSH）的插件 bundle，把 DevEco Code 的 HarmonyOS 智能体能力移植到 DSH。装上并启用这个 bundle 后，DSH 会增加五个 agent 预设、发布六个内置 HarmonyOS 技能、发现项目内 `.deveco` 技能、向系统提示注入 ArkTS 规则集，并注册以 `devecocli` 为执行面的开发工具、`arkts_static_check` 静态校验工具与 `spec_write` SDD 产物工具。

`devecocli` 是唯一执行面，与上游一致：DevEco Code 通过 shell 工具调用它，本包也通过它（经 `ctx.subprocess`）完成编译、运行、检查、文档检索与设备控制。本包不捆绑 DevEco Studio 或 `devecocli`（默认经 `npx --yes` 按需下载固定版本 CLI），也不实现其中的编译器与设备协议。

| 项 | 事实 |
|---|---|
| 包名 | `dsh-deveco-code`（npm 公开包，`publishConfig.access: public`） |
| 版本 | `0.3.0`（0.3.0 release 提交 `96d61d7`；未推送远端、未发布 npm） |
| 最近已提交版本 | `96d61d7`（`release: 0.3.0 for DeepSeek Harness 0.3.0-rc.5`）与随后的 `chore: publish market index for 0.3.0`；此前为 `f533129`（`chore: publish market index for 0.2.3`）；分支 `main`，跟踪 `origin/main` |
| 市场索引 | `index.json` 的 `dist-tags.latest` 为 `0.3.0`，版本条目 `source.commit` 指向 `96d61d7`，`engines.dsh: ^0.3.0-rc.5` |
| 仓库 | `github.com/owenkang/dsh-deveco-code`（`package.json` 的 `repository.url`、`index.json`、`dsh-market-entry.yml` 三处一致） |
| 运行时 | Node.js `>=24.22.3`；pnpm `11.28.5`；`type: module`（ESM） |
| 宿主兼容 | `engines.dsh: ^0.3.0-rc.5`；`@deepseek-ai/cordis` peer `~4.2.1`；`@deepseek-ai/schemastery` `^3.20.1` |
| 外部前置 | 用户本机安装 DevEco Studio 用于编译、签名与设备部署；`devecocli` 默认经 `devecocliPath` 的 npm 固定规格 `npm:@deveco/deveco-cli@1.3.14-alpha` 由 `npx --yes` 解析（npm/npx 随 Node.js），也可改为本地命令或绝对路径；需要时由用户设置 `DEVECO_HOME` 或本插件 `devecoHome` 选项，项目不猜测路径 |
| 许可 | Apache-2.0（`LICENSE`）；移植的资产保留上游 Apache-2.0 / MIT 声明（`NOTICE`、`THIRD_PARTY_NOTICES.md`、`LICENSES/MIT.txt`） |
| 仓库内状态 | `lib/` 构建产物随仓库提交（Git 源安装无需构建步骤）；源码改动后必须重建并提交 `lib/` |

当前状态（2026-12-25 提交与索引生成后）：

- release 提交前实测：`pnpm run typecheck` 通过；`pnpm run test` 34/34 通过（3 个测试文件）；`pnpm run build` 重建 `lib/`；`pnpm run verify` 输出 `bundle patch OK: 5 presets, 97 rows` 与 `no sensitive content found`。0.3.0 release 提交为 `96d61d7`，随后 `pnpm run market:index` 生成 0.3.0 条目并在 `chore: publish market index for 0.3.0` 中提交 `index.json` 与本文件的最终状态；未推送远端、未发布 npm。
- 本轮用 `runDevecocli` 实测默认的 `npm:@deveco/deveco-cli@1.3.14-alpha`：`resolveDevecocliInvocation` 解析到 `npx`，前缀参数 `['--yes', '@deveco/deveco-cli@1.3.14-alpha']`；`--version` 退出码 0、stdout 为 `1.3.14-alpha`；`check arkts --help` 包含 `Run ArkTS static checks on .ets source files`。
- 提示词资产收敛为 `assets/prompts/{ask,build,debug,dfx}.txt` 与 `rules/common.txt`；退役的上游 agent prompt、`parts/` 与 `deveco-studio/` 镜像已删除并随 0.3.0 release 提交，不再随包携带。

### 上游关系与同步基线

两个上游来源共同喂给本包，来源版本必须写进 `CHANGELOG.md` 与 `README.md` 的 Synchronization 说明：

| 来源 | 当前基线 | 提供内容 |
|---|---|---|
| DevEco Code 仓库 `gitcode.com/openharmony-sig/deveco-code`，分支 `develop` | commit `367fe65bbbcd4db3b8e1661609424239cc5f722a`（2026-12-24） | `customize-deveco`、`hmos-design-to-arkts` 两个技能；DSH 适配的 `ask`/`debug`/`dfx` 提示词的来源文本（`build.txt` 由本包维护）；ArkTS 规则集 `prompts/rules/common.txt` |
| npm 包 `@deveco/deveco-cli-common` | `1.3.14-alpha` | `deveco-cli`、`hmos-arkui-develop-skill`、`hmos-dfx-analyzer`、`hmos-one-sdk-skill` 四个技能的 `assets/skills/*` 副本 |

上游同步的固定约定：

- 提示词归属：`assets/prompts/build.txt` 是本包维护的 DSH 原生 build 提示词；`ask.txt`、`debug.txt`、`dfx.txt` 是 DSH 适配文本；上游 `plan`、`explore`、`goal`、`spec-implementation`、`spec-verify`、`compaction`、`summary`、`title`、`parts/` 与 `deveco-studio/` 不再携带。`prompt: full` 读 `build.txt` + 规则集；`debug`/`ask`/`dfx` 读各自文件 + 规则集；`rules` 与 `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify` 只注入规则集；`none` 不注入。不复制上游 `[PROMPT DEFINED BY HARNESS]` 占位符。
- `ui-verification-with-deeplink`：上游仓库与 CLI 包都不再发布，本包不再捆绑。
- 不移植及 DSH 替代：上游 `ux_truncation_check` 依赖 DevEco Code 内置多模态模型，改用支持图片输入的 DSH 模型配合 `harmony_ui` / `devecocli ui screenshot` 与用户确认；hdc-guard 是 DevEco Code 的宿主防护，DSH 侧由自身沙箱、权限与审批策略约束命令执行；仅 IDE 的面板或 MCP 特性不属于 DSH 插件，等价 `devecocli` 命令（`profiler`、`debug`、`workflow` 等）仍可经 shell 或 `harmony_*` 工具使用。
- `devecocliPath`：默认 `npm:@deveco/deveco-cli@1.3.14-alpha`；`npm:<name>@<exact-version>` 规格经 `npx --yes` 执行，也接受命令名或绝对路径；`devecocli` 字面命令在 PATH 未命中时回退 `~/.local/bin/devecocli`（Windows 为 `.cmd`）。
- 移植文本的 DSH 适配改写（同步上游后必须逐项复查是否仍生效）：宿主工具名 `todowrite` → `todo_write`、`question` → `ask_user_question`、`websearch` → `web_search`、`task`/`general` 子代理措辞 → `subagent`（`customize-deveco` 保留上游原权限键名）；`hmos-design-to-arkts` 及其两项 capability 指令删去上游 `d2aBuildRunDir` 参数（DSH shell 无此参数），保留 `workdir` 与单命令构建规则；调试提示词中 `debug_exit`、`/debug clear` 改为预设切换说明；DFX 通过 `harmony-dfx` 预设进入而非上游 `/analyze` 子会话；上游贡献者个人主目录路径替换为 `<corpus-root>`、`<build-root>` 等占位符（见 `CHANGELOG.md` 0.1.0、0.3.0 记录）。
- 新进展记录到 `CHANGELOG.md` 与 `README.md`；上游新增/删除的技能、提示词或命令面需同步更新 §2、§4 与 §7。

## 2. 核心功能说明

### 2.1 五个 agent 预设（`cordis.patch.yml`）

bundle patch 是一个 YAML 列表，唯一顶层项为 `- insert:`，内含五个 `@deepseek-ai/dsh-agent-preset` 预设。每个预设都有自己的 `deveco-harmony` 插件行（`name: 'dsh-deveco-code'`），因此只有选中这些预设的会话才挂载本能力，不选预设的会话不付目录与工具 schema 成本。

| 预设 id | order | 显示名 | 注入 prompt 模式 | 工具与权限差异 |
|---|---|---|---|---|
| `harmony` | 2 | HarmonyOS | `full` | 标准编码预设（persona、agent-instructions、shell、fs、fs-search、skill、ask-user、todo），含 `planning` 分组（plan-mode，支持 `/plan`、`/plan off`、`exit_plan_mode`）、`compaction`、`delegation`（subagent、subagent_fork、workflow） |
| `harmony-debug` | 3 | HarmonyOS Debug | `debug` | 读写工具、`compaction` 与 `tool-todo`，**不挂** `planning` 与 `delegation`；persona 面向运行时报错、崩溃、白屏定位 |
| `harmony-dfx` | 4 | HarmonyOS DFX | `dfx` | 只读：`tool-fs` 关闭 `write`、`edit`、`applyPatch`；不挂 `planning`、`delegation`、`tool-todo`；persona 要求先加载 `hmos-dfx-analyzer` 技能、不改业务源码 |
| `harmony-full` | 5 | HarmonyOS Full | `full` | 平时使用：全部标准工具，额外挂 `time-context`、`tool-jobs`、`tool-schedule`、`command-goal`、`tool-goal`、`tool-web`（`fetch: true`）、`present`、`tool-plugin-manager`（仅 `ctx.get('profileContext')` 存在时启用，`!!js` 条件），`tool-plugin-market` 行 `disabled: true` |
| `harmony-ask` | 6 | HarmonyOS Ask | `ask` | 只读（`write`/`edit`/`applyPatch` 均 false）；含 `tool-web`（`fetch: true`），不挂 `planning`、`delegation`、`tool-todo`、`time-context`；用于项目与 `devecocli docs` 问答 |

所有预设共同的插件行约定：`persona`（各预设不同前缀）、`agent-instructions`（`maxBytes: 65536`）、`tool-bash`（`disabled: !!js process.platform === 'win32'`）与 `tool-pwsh`（`disabled: !!js process.platform !== 'win32'`），即 Windows 用 pwsh、其余平台用 bash；`tool-fs` 一律 `applyPatch: false`；`tool-fs-search` 一律 `sampleOverCapGlobResults: false`；`skill-filesystem`、`tool-skill`、`tool-ask-user` 常驻；`compaction` 分组（`compaction-basic`、`command-compact`、`tool-result-pruner`，阈值 `thresholdChars: 8192 / headChars: 4096 / tailChars: 1024`）在五个预设中都存在。`planning` 分组只出现在 `harmony` 与 `harmony-full`（隔离键 `planMode: true`），`delegation` 分组只出现在 `harmony` 与 `harmony-full`（隔离键 `workflowEngine: true`；`harmony-full` 另含 `workflow-ptc` 与 `tool-workflow`）。

### 2.2 工具（7 个）

挂载本包即注册 7 个工具，五个预设都可用。五个 `harmony_*` 工具共用执行层 `src/cli.ts`，输出 schema 为 `{ output, exitCode, truncated }`；`arkts_static_check` 与 `spec_write` 的输出 schema 只有 `{ output }`。`output` 是 `formatDevecocliResult` 生成的文本报告（首行 `devecocli <参数>`、第二行退出状态、截断提示、stdout/stderr 正文，空输出为 `(no output)`）。`harmony_*` 命令因信号终止时没有退出码，工具结果里的 `exitCode` 记为 `-1`。

| 工具 | 参数 → 执行的命令 | 说明 |
|---|---|---|
| `harmony_build` | `clean?: boolean`、`product?`、`modules?: string[]`、`buildMode?` → `devecocli build [clean] [--product v] [--build-mode v] [--modules m1 m2…]` | 编译或清理；clean 时 `clean` 紧跟 `build` |
| `harmony_run` | `module?: string[]`、`device?`、`product?`、`buildMode?`、`ability?`、`uninstall?`、`skipBuild?` → `devecocli run [--module m1 m2…] [--device v] [--product v] [--build-mode v] [--ability v] [--uninstall] [--skip-build]` | 部署到真机/模拟器；`--skip-build` 需要先有成功的构建 |
| `harmony_check` | `action: 'lint' \| 'compat' \| 'arkts'`（必填）、`args?: string[]` → `devecocli check <action> …args` | 项目级检查；`args` 原样透传后续标志 |
| `harmony_docs` | `action: 'search' \| 'read' \| 'catalog'`（必填）、`keywords?: string[]`、`documentId?`、`catalog?`、`limit?: number`、`format?` → `devecocli docs <action> …` | `search`：位置参数 keywords，加 `--catalog`、`--format`、`--limit`；`read`：`documentId` 作为位置参数；其它 action（如 `catalog`）：只加 `--format` |
| `harmony_ui` | `action`（必填子命令）、`args?: string[]` → `devecocli ui <action> …args` | 子命令示例：`layout`、`window`、`screenshot`、`click`、`doubleclick`、`longclick`、`swipe`、`fling`、`drag`、`dircfling`、`text`；`args` 透传 |
| `arkts_static_check` | `code: string`（必填，单段完整 `.ets` 代码）→ 临时项目内 `devecocli check arkts <snippet.ets> --project <scratch>` | 三态结果：`ok` / `errors`（返回 `.ets:行:列 - error\|warning: …` 诊断行）/ `failed`；超时上限 20 秒（且不超过 `toolTimeoutMs`）；临时目录总会删除，绝不写用户工作区 |
| `spec_write` | `filePath: string`、`content: string`（均必填）→ 写文件，按文件名追加 SDD 结构校验报告 | `filePath` 可为绝对路径，相对路径相对 agent 工作目录；`basename` 为 `spec.md` / `plan.md` / `tasks.md` 时分别按 `spec` / `design` / `tasks` 规则校验 |

工作目录解析：`harmony_*` 与 `spec_write` 在 `exec.agent` 存在时调用 `ctx.workingDirectory.ensure(exec.agent, exec.signal)` 取 agent 工作目录，否则退回 `process.cwd()`。`arkts_static_check` 不读取工作目录，只在系统临时目录下建临时项目。

`arkts_static_check` 细则（`src/arkts-check.ts`）：

- 临时项目通过 `mkdtemp(join(tmpdir(), 'dsh-deveco-arkts-'))` 创建，写入 `build-profile.json5`（常量 `BUILD_PROFILE`：`app.products[0]` 为 `default`，`compatibleSdkVersion: "5.0.0(12)"`，`runtimeOS: "HarmonyOS"`，`modules[0]` 为 `entry`、`srcPath: "./"`）与 `snippet.ets`；`devecocli` 以该目录为 cwd。`finally` 中 `rm(workspace, { recursive: true, force: true })`。
- 截止时间 `Math.max(1, Math.min(options.timeoutMs ?? 20000, 20000))`，即 `ARKTS_CHECK_TIMEOUT_MS = 20_000` 是硬上限。
- `classifyArktsCheck` 判定顺序：`signal !== null` → `failed`（`checker terminated by <signal>`）；`exitCode === null` → `failed`（`checker timed out after 20s`，文本固定按 20 秒常量显示）；`exitCode === 0` 或合并文本含 `No errors found` → `ok`（`ArkTS check passed: no static errors in the code block. Emit it as planned.`）；否则用正则 `/^.*?\.ets:\d+:\d+\s+-\s+(?:error|warning):\s+.+$/gm` 从去除 ANSI 的 stdout+stderr 提取诊断行，有诊断 → `errors`，无诊断 → `failed`（`The ArkTS checker failed to run (<原因>). Proceed without the check.`）。被信号终止或超时绝不会被判为通过。
- 工具描述要求每次回答最多调用一次、只检查一段完整代码，不在代码片段、伪代码、配置块上调用。DSH 工具执行不暴露 last-user-message id，工具本身不硬性拒绝第二次调用，靠提示词约束（见 §6）。

### 2.3 提示词注入

`src/prompt.ts` 通过 `ctx.systemPrompt.section()` 注册一个 section：名称 `deveco:harmony`（常量 `PROMPT_SECTION_NAME`），`order: 10100`，`interpolate: false`（注入文本可能包含 `{{…}}` 字样，关闭插值避免装配失败）。`prompt: none` 时不注册任何 section。

`promptText(assetRoot, mode)` 的读取规则：`none` 返回空串；`rules` 与退役模式（`plan`、`explore`、`goal`、`spec-implementation`、`spec-verify`）只注入 `prompts/rules/common.txt`；`full` 读 `prompts/build.txt` 并追加 `\n\n` + 规则集；`debug`、`ask`、`dfx` 分别读 `prompts/<mode>.txt` 后追加规则集。`PromptMode` 联合类型保留全部旧值以兼容已有配置。

`PromptMode` 合法值与对应资产：

| 模式 | 读取资产 |
|---|---|
| `rules`（默认） | `assets/prompts/rules/common.txt` |
| `full` | `assets/prompts/build.txt` + 规则集 |
| `debug` / `ask` / `dfx` | `assets/prompts/<mode>.txt` + 规则集 |
| `plan` / `explore` / `goal` / `spec-implementation` / `spec-verify` | 仅 `assets/prompts/rules/common.txt`（退役上游模式的兼容别名） |
| `none` | 无 |

`assets/prompts/` 当前只有 5 个文件：`ask.txt`、`build.txt`、`debug.txt`、`dfx.txt`、`rules/common.txt`，全部会被代码读取。`build.txt` 由本包维护；修改提示词时按上表改对应文件或 `rules/common.txt`。

### 2.4 技能发布与发现（`src/skills.ts`）

技能 provider 名 `dsh-deveco-code`（常量 `PROVIDER_NAME`），每次 `ctx.skills.list()` 返回「内置 + 项目」两类候选：

- 内置（bundled）：`registerSkills` 时用 `discoverSkills(assets/skills)` 一次性扫描 `assets/skills/*/SKILL.md`，按目录名排序；`source: 'bundled'`，`rank: BUNDLED_SKILL_RANK`（来自 `@deepseek-ai/dsh-skill`），`resourceBase` 为技能目录，`invocation: { modelInvocable: true, userInvocable: true }`。六个目录：`customize-deveco`、`deveco-cli`、`hmos-arkui-develop-skill`、`hmos-design-to-arkts`、`hmos-dfx-analyzer`、`hmos-one-sdk-skill`。目录内新增内置技能在重新挂载/重启后才出现。
- 项目（project）：每次 `list` 按 `options.cwd ?? process.cwd()` 重新扫描，范围是 cwd 向上到 Git worktree 根（以「目录下存在 `.git` 条目」为停止条件，`.git` 为文件或目录均可）；若一路到文件系统根都没有 `.git`，只扫描 cwd 这一层。每层检查 `.deveco/skill` 与 `.deveco/skills` 两个根，递归查找名为 `SKILL.md` 的文件，最大递归深度 8（`MAX_PROJECT_SKILL_DEPTH`），按名字排序、不跟随符号链接。`source: 'project-dsh'`、`rank: 100`（`PROJECT_SKILL_RANK`，高于内置，可用同名技能覆盖内置技能）、`locator` 为 `SKILL.md` 绝对路径。
- `parseSkillDocument` 用 `/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/` 提取 YAML frontmatter，要求 `name`、`description` 为非空字符串，正文为 frontmatter 之后的 trim 内容。项目技能还需 `name` 匹配 `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`（kebab-case）。
- 容错：单个项目技能文件损坏、frontmatter 非法、不可读或名字不合规则时跳过该技能，不影响其它技能；调用方取消（`signal.aborted`）时错误照常抛出。
- `get(candidate, options)` 用 candidate 的 `locator` 重新读取磁盘文件并解析正文，返回时去掉 `rank` 与 `locator` 字段。内置候选的正文也可通过同样方式加载。

### 2.5 SDD 产物写入与结构校验（`src/spec-write.ts`、`src/document-validation/`）

`spec_write` 写入文件后，若 `basename(filePath)` 命中 `spec.md` → `spec`、`plan.md` → `design`、`tasks.md` → `tasks`，调用 `validateDocument(filePath, type)` 并把返回的报告追加到 `Wrote file successfully: <filePath>` 之后；未命中三类文件名时只写文件、不校验。工具描述要求只用于新建工件，更新用 `edit` 工具；实现上没有「文件已存在」检查，会直接覆盖写入（属于要实现层防护时必须补的逻辑）。

文档校验器行为：

- `SddMarkdownParser`：按 `#` 数量（1–6 级，ATX 风格 `^(#{1,6})\s+(.+)$`）建立 section 树并记录 `lineNumber`；跳过 fenced code block（` ``` ` 或 `~~~` 开头，闭合需相同字符且长度不短于开启，整行只含标记与空白）；`\r\n` 归一化为 `\n`。提供 `findSection` / `findSections`（深度优先）。
- `normalizeSectionTitle`：去掉 `**`、全角空格（U+3000）转半角、全角冒号 `：` 转 `:`、删除星号包裹的半角括号注记（正则 `\s*\*\([^)]+\)\*`）、合并空白并 trim。
- `validateDocument` 四类检查：缺失必填 section（按 level 与标题匹配；精确匹配不区分大小写；标准标题以 `:` 结尾且 level 为 1 或 2 时允许前缀匹配，如 `# Feature Specification: <name>`）；禁用/多余二级 section（不在 `allowedSections` 的 level 2 标题；`tasks` 文档额外允许 `/^Phase /` 标题）；重复 section（同 `level` + 归一化标题出现多次）；二级 section 数量超 `maxSectionLevel2`。标题别名表 `SECTION_ALIASES` 支持中英文标题互认。
- 三类文档规则（`src/document-validation/config.ts` 的 `FORMAT_RULES`）：`spec` 必填 7 项（`# Feature Specification:` 及 `## Overview`、`User Scenarios & Testing`、`Requirements`、`Success Criteria`、`Assumptions`、`Open Questions`），二级上限 6；`design` 必填 7 项（`# Implementation Plan:` 及 `## Summary`、`Technical Context`、`Project Structure`、`Research & Decisions`、`Data Model`、`Contracts & Interfaces`），二级上限 10，另允许 `Complexity Tracking`、`Quickstart`、`Changelog`；`tasks` 必填 7 项（`# Tasks:` 及 `## Format`、`Path Conventions`、`Dependencies & Execution Order`、`Parallel Example`、`Implementation Strategy`、`Notes`），二级上限 50，另允许 `Dependency Graph`、`Parallel Execution Guide`、`Summary Report`。
- 全部通过返回空串；否则返回以 `--- Document Section Validation ---` 开头、`-----------------------------------` 结尾的报告，分块列出 `Missing required sections:`、`Duplicate sections (not allowed):`、`Extra sections (not allowed):`、`Too many level-2 sections (max N allowed):`。

### 2.6 `devecocli` 执行模型（`src/cli.ts`）

- 解析可执行文件 `resolveDevecocli(ctx, executable, signal)`：先 `ctx.subprocess.resolveExecutable(executable)`；若失败且 `executable === 'devecocli'`（字面值，配置成绝对路径时不走回退），再试 `join(os.homedir(), '.local', 'bin', 'devecocli')`，Windows 为 `devecocli.cmd`；仍失败则抛出错误，提示安装 DevEco Code CLI 或把插件选项 `devecocliPath` 设为绝对路径。
- 目标分类 `devecocliTarget(executable)`：以 `npm:` 开头时按 `NPM_SPEC_PATTERN` 校验为固定版本的包规格（`npm:<name>@<exact-version>`，拒绝无版本、范围、空格与 shell 语法），返回 `{ kind: 'npm', spec }`；其余返回 `{ kind: 'command', command }`。非法 `npm:` 值抛出明确错误。
- 调用解析 `resolveDevecocliInvocation(ctx, executable, signal)`：`npm:` 规格经 `ctx.subprocess.resolveExecutable('npx')` 找到 npx，返回 `prefixArgs: ['--yes', spec]`；`npx` 找不到时抛出带原因的错误；命令/路径走 `resolveDevecocli`，`prefixArgs` 为空。
- 执行 `runDevecocli(ctx, executable, args, options)`：`AbortSignal.any([options.signal, AbortSignal.timeout(options.timeoutMs)])` 施加调用方取消与超时；`ctx.subprocess.spawn({ argv: [program, ...prefixArgs, ...args], cwd, stdio: { stdin: 'ignore', stdout: { maxBytes }, stderr: { maxBytes } }, graceMs: 5000, signal, env })`；等待 `handle.done` 后读取 `handle.collected.stdout/stderr` 的 `readFrom(0)`，`truncated` 取自任一流的 `lossy`。这是独立于 DSH 会话沙箱的宿主机进程（经 `ctx.subprocess`），不经过 shell 解释，参数数组直接形成 argv。
- 默认值：`DEFAULT_DECVOCLI_PATH = 'npm:@deveco/deveco-cli@1.3.14-alpha'`，`DEFAULT_TIMEOUT_MS = 15 * 60 * 1000`（900000 ms），`DEFAULT_MAX_BYTES = 64 * 1024`（65536 字节，单流捕获窗口）。
- 报告格式 `formatDevecocliResult(command, result)`：行序为命令（`devecocli ` + 空格拼接的参数，不含可执行文件名）、状态（`exit 0` / `exit N` / `ended by <signal>`）、截断提示 `(output truncated to the capture window)`（仅截断时）、正文（stdout 与 stderr 各自 trim 后按序换行拼接，均为空时 `(no output)`）。
- `env` 只传额外项（如 `{ DEVECO_HOME }`），省略的条目继承宿主环境；`devecoHome` 未配置时不设置 `DEVECO_HOME`。

## 3. 技术架构

### 技术栈

| 层 | 选型 |
|---|---|
| 语言/模块 | TypeScript 5.9（ES2024，`module: nodenext`，`moduleResolution: nodenext`，ESM `type: module`） |
| 宿主框架 | DeepSeek Harness 0.3.0-rc.5（Cordis 4.2.1 服务/插件体系：`ctx.tools`、`ctx.skills`、`ctx.systemPrompt`、`ctx.subprocess`、`ctx.workingDirectory`） |
| 配置校验 | `@deepseek-ai/schemastery`（`Config` 的 `z.object` 模式） |
| YAML | `js-yaml`（技能 frontmatter、测试与构建脚本解析） |
| 构建 | 纯 `tsc`（`tsconfig.build.json` → `lib/`），无打包器；`rewriteRelativeImportExtensions` 把源码中的 `.ts` 相对导入重写为 `.js` |
| 测试 | Vitest 3.2 + `@deepseek-ai/*` 测试服务（`dsh-agent-loop-testkit`、`dsh-subprocess-local` 等） |
| 运行依赖 | `dependencies` 仅 2 项：`@deepseek-ai/schemastery`、`js-yaml` |
| 宿主包声明 | 40 个 `@deepseek-ai/*` 在 `peerDependencies`（`cordis ~4.2.1` 加 39 个 `dsh-*` `^0.3.0-rc.5`）；15 个包在 `devDependencies` 供构建与测试 |
| 包分发 | npm（可选）+ Git 源市场索引（`index.json` format 1，`icon.svg` 内联为 data URL）；`lib/` 已提交，Git 安装无需构建 |

### 运行时挂载链路

```
cordis.patch.yml  ──► 五个 @deepseek-ai/dsh-agent-preset 预设
                          └─ 每个预设含一行 name: 'dsh-deveco-code'（row id: deveco-harmony, config.prompt: <mode>）
                               │
                               ▼  Cordis 挂载插件 src/index.ts  apply(ctx, config)
         ┌─────────────────────┼──────────────────────┬──────────────────────┐
         ▼                     ▼                      ▼                      ▼
 registerPrompt(ctx,     registerSkills(ctx,    registerSpecWrite(ctx)  registerHarmonyTools(ctx, …)
  assetRoot, prompt)      <assetRoot>/skills)         │                      │
         │                     │                      │                      ├─ 注册 harmony_build / harmony_run /
 ctx.systemPrompt.section   ctx.skills.registerProvider  ctx.tools.register    │   harmony_check / harmony_docs / harmony_ui
 (name: deveco:harmony)     (dsh-deveco-code)         (spec_write)           └─ registerArktsStaticCheck
                                                                                    (arkts_static_check)
                                                                                全部经 src/cli.ts 的 ctx.subprocess 执行 devecocli
```

`src/index.ts` 模块导出：`name = 'deveco-harmony'`（Loader 注册名）、`inject = ['tools', 'skills', 'systemPrompt', 'subprocess', 'workingDirectory']`、`Config`（Schemastery 模式）、`Config` 接口、`apply(ctx, config = {})`。`package.json` 的 `exports` 暴露 `.`（`lib/index.js`）、`./cli`、`./prompt`、`./cordis.patch.yml`、`./locale/*.json`、`./package.json`；`lib/arkts-check.js`、`lib/skills.js`、`lib/spec-write.js`、`lib/document-validation/*` 等不是公开导出路径。

### 插件配置项（`Config`）

| 选项 | 类型/校验 | 默认值 | 作用 |
|---|---|---|---|
| `assetRoot` | `string` min(1) | 包内 `assets/`（由 `import.meta.url` 解析） | 存放 `skills/` 与 `prompts/` 的绝对目录 |
| `prompt` | 11 选一（见 §2.3） | `rules` | 注入的提示词模式；`none` 不注入 |
| `devecocliPath` | `string` min(1) | `npm:@deveco/deveco-cli@1.3.14-alpha` | 命令名/绝对路径经 `ctx.subprocess` 解析；`npm:<name>@<exact-version>` 规格经 `npx --yes` 执行 |
| `devecoHome` | `string` min(1) | 未设置 | 作为 `DEVECO_HOME` 传给子进程；未设置时继承宿主环境，不猜应用安装路径 |
| `toolTimeoutMs` | `number` min(1) | `900000` | 单次 `devecocli` 调用截止时间（毫秒）；`arkts_static_check` 另受 20 秒上限约束 |
| `maxOutputBytes` | `number` min(1) | `65536` | 每个输出流（stdout、stderr 各自）的捕获窗口字节数 |

### 目录结构

```
.
├── package.json              # 包身份、engines、exports、files、脚本、依赖声明
├── tsconfig.json             # 类型检查与测试覆盖（src + tests），严格模式
├── tsconfig.build.json       # 仅 src → lib 的构建配置
├── cordis.patch.yml          # bundle 补丁：五个预设及其插件行
├── index.json                # DSH 插件市场索引（format 1，当前 0.3.0）
├── dsh-market-entry.yml      # awesome-dsh-plugin 社区目录投稿条目
├── locale/*.json             # 8 种语言（de/en/es/fr/ja/pt/ru/zh）的 meta.title/description；en/zh 另有 meta.detail
├── icon.svg / icon-180.png   # 矢量图标与 180×180 栅格商店图标
├── src/                      # TypeScript 源码（见 §4）
├── lib/                      # tsc 构建产物（.js/.d.ts/.map），随仓库提交
├── assets/
│   ├── skills/               # 六个内置技能目录
│   └── prompts/              # ask/build/debug/dfx 提示词与 rules/common.txt
├── scripts/                  # 构建/校验脚本（3 个 .mjs）
├── tests/                    # Vitest 用例（3 个 .spec.ts，共 34 例）
├── LICENSES/MIT.txt          # OpenCode 原始 MIT 许可文本
├── README.md / README.zh.md  # 英文/中文说明（中文版为默认详情页）
├── CHANGELOG.md              # 按版本记录（含上游同步基线）
├── PUBLISHING.md             # 发布与市场收录步骤
├── NOTICE / THIRD_PARTY_NOTICES.md / LICENSE
└── AGENTS.md                 # 本文件（不随包发布）
```

### 发布链路

`package.json` 的版本与 `index.json` 的条目必须一致（市场读取器会拒绝条目与已安装包不一致的情况）。Git 源安装固定到 `index.json` 版本条目里的 `source.commit`，`lib/` 必须已提交，否则安装后 `main: lib/index.js` 不存在。发布顺序与校验命令见 §5.7，完整细节见 `PUBLISHING.md`。

## 4. 模块说明

### src/

| 文件 | 职责与关键事实 |
|---|---|
| `src/index.ts` | 插件入口。解析 `assetRoot` 默认值，依次调用 `registerPrompt`、`registerSkills`、`registerSpecWrite`、`registerHarmonyTools`。`name = 'deveco-harmony'`，`inject` 五个服务，`Config` 为 Schemastery 模式。默认值：prompt `'rules'`、devecocliPath `DEFAULT_DECVOCLI_PATH`（`npm:@deveco/deveco-cli@1.3.14-alpha`）、toolTimeoutMs `900000`、maxOutputBytes `65536`。 |
| `src/prompt.ts` | `PromptMode` 联合类型、`PROMPT_SECTION_NAME = 'deveco:harmony'`、`HARMONY_SECTION_ORDER = 10100`、`AGENT_PROMPT_FILES`（`full`→`build.txt`、`debug`、`ask`、`dfx`）、`promptText`、`registerPrompt`。用 `readFileSync` 同步读资产，`none` 不注册 section；其余未映射到文件的模式只注入规则集。 |
| `src/skills.ts` | `PROVIDER_NAME = 'dsh-deveco-code'`、`PROJECT_SKILL_RANK = 100`、`parseSkillDocument`、`discoverSkills`、`discoverProjectSkills`、`registerSkills`。内置候选在挂载时扫描一次；项目候选每次 `list` 动态扫描；`get` 按 `locator` 重读正文。 |
| `src/tools.ts` | 注册五个 `devecocli` 工具（`harmony_build`、`harmony_run`、`harmony_check`、`harmony_docs`、`harmony_ui`）并调用 `registerArktsStaticCheck`。`ToolOptions`（`executable`、`maxBytes?`、`timeoutMs?`、`env?`）；`cwdOf` 解析工作目录；共用的输出 schema `{ output, exitCode, truncated }`。 |
| `src/arkts-check.ts` | `ARKTS_CHECK_TIMEOUT_MS = 20_000`、`BUILD_PROFILE`、`ArktsCheckReport`、`ArktsCheckOutcome`（`ok` / `errors` / `failed`）、`classifyArktsCheck`、`runArktsCheck`、`registerArktsStaticCheck`。工具输出 schema 只有 `{ output }`。 |
| `src/cli.ts` | 执行层：`DevecocliResult`、`DEFAULT_MAX_BYTES = 64 * 1024`、`DEFAULT_TIMEOUT_MS = 15 * 60 * 1000`、`DEFAULT_DECVOCLI_PATH = 'npm:@deveco/deveco-cli@1.3.14-alpha'`、`GRACE_MS = 5000`、`devecocliTarget`、`resolveDevecocliInvocation`、`resolveDevecocli`、`runDevecocli`、`formatDevecocliResult`。 |
| `src/spec-write.ts` | `DOCUMENT_TYPES` 映射（`spec.md`→`spec`、`plan.md`→`design`、`tasks.md`→`tasks`）、`registerSpecWrite`。创建父目录、UTF-8 写入，命中类型时追加校验报告。 |
| `src/document-validation/models.ts` | `Section` 接口（`level`、`title`、`normalizedTitle`、`content`、`children`、`lineNumber`）。 |
| `src/document-validation/markdown-parser.ts` | `SddMarkdownParser`：构建 fenced code mask、解析标题树、`getContentUntilNextHeader`、`findSection`、`findSections`。 |
| `src/document-validation/section-normalizer.ts` | `normalizeSectionTitle`、`matchesSection`、`matchesFieldLabel`（后两者当前未被 validate 引用）。 |
| `src/document-validation/config.ts` | `FORMAT_RULES`（`spec` / `design` / `tasks` 的必填 section、允许的二级标题、二级上限 `maxSectionLevel2`）以及 `RequiredSection` / `DocumentFormatRules` 类型。 |
| `src/document-validation/validate.ts` | `SECTION_ALIASES` 标题别名表；`validateDocument(filePath, documentType)` 四项检查（缺失、重复、多余二级、二级超量）与报告渲染；`tasks` 允许 `Phase ` 开头的二级标题。 |

源码内所有相对导入都写 `.ts` 扩展名（如 `import { promptText } from './prompt.ts'`），由构建重写为 `.js`；新增文件沿用同一写法并同步 `package.json` 的 `files`/`exports` 如需发布。

### assets/

内置技能目录（`assets/skills/`，每目录一个 `SKILL.md`，部分带 `references/`、`scripts/`、`docs/` 等支撑文件）：

| 目录/技能名 | 来源 | 用途 |
|---|---|---|
| `customize-deveco` | DevEco Code 仓库 | 编辑 DevEco Code 配置（`deveco.json(c)`、`.deveco/` 等）与自定义 agent/子代理/命令/技能/权限规则；保留上游权限键名 |
| `deveco-cli` | `@deveco/deveco-cli-common` | `devecocli` 命令面总览（build/run/check/docs/ui/debug/workflow/profiler/testing 等）；含 `docs/`（`arkts-rules.md`、`design2arkts.md`）等 |
| `hmos-arkui-develop-skill` | `@deveco/deveco-cli-common` | 写 `.ets` 前必读的 ArkTS/ArkUI 约束与 API 查表入口 |
| `hmos-design-to-arkts` | DevEco Code 仓库 | 设计稿（Figma / Pixso / MasterGo / 蓝湖 / 单页 HTML / UI 截图）转 ArkTS 页面工作流；含 Figma 资产校验脚本等；上游 `d2aBuildRunDir` 参数已删 |
| `hmos-dfx-analyzer` | `@deveco/deveco-cli-common` | DFX 故障分析主技能（CppCrash、JSCrash、AppFreeze、白屏等）；`harmony-dfx` 预设在任何分析前要求加载 |
| `hmos-one-sdk-skill` | `@deveco/deveco-cli-common`（1.3.14-alpha 首次引入） | HarmonyOS SDK Kit 路由技能（`hmos-sdk-basic-skill` / `hmos-sdk-advance-skill` / `hmos-sdk-dfx-skill`）；其 `SKILL.md` 自带 MIT 与 Huawei Developer Team 作者声明 |

提示词资产（`assets/prompts/`）：`ask.txt`、`build.txt`（DSH 原生 build 提示词）、`debug.txt`、`dfx.txt`、`rules/common.txt`（ArkTS/ArkUI 代码生成规则集）。全部会被代码读取，集合见 §2.3。

### scripts/、tests/ 与构建产物

| 文件 | 作用 |
|---|---|
| `scripts/build-market-index.mjs` | 生成/校验 `index.json`（format 1）。读取 `package.json` 的 name/version/engines.dsh/dsh.bundle.patch/repository.url/homepage/keywords/description 与 `locale/en.json`、`locale/zh.json` 的 `meta`；`icon.svg` 内联为 `data:image/svg+xml;base64,…`。默认 Git 源（拒绝脏工作树；`--commit <40位小写hex>` 指定提交；`--timestamp <unix秒>` 指定时间），`--source npm` 用 `npm view <name>@<version> time --json` 取发布时间；`--check` 只校验不写。 |
| `scripts/verify-bundle.mjs` | 校验 `dsh.manifestVersion === 1`、`dsh.bundle.patch` 存在、patch 是非空 YAML 列表、每个预设是 `@deepseek-ai/dsh-agent-preset` 且 `config.id` 非空、每个插件行 id 在预设内唯一、行 name 为 `cordis:group` / `cordis:*` 或所属包在 `package.json` 的 dependencies/optionalDependencies/peerDependencies 中、`deveco-harmony` 行的 prompt 模式必须属于其 `promptFiles` 映射表（`rules` → `prompts/rules/common.txt`、`full` → `prompts/build.txt`、`debug`/`ask`/`dfx` → `prompts/<mode>.txt`，这些文件必须存在；`none` 与 `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify` 不需要文件；未知模式报 `unknown prompt mode`）、`assets/skills` 存在。成功输出 `bundle patch OK: N presets, M rows`。 |
| `scripts/check-sensitive.mjs` | 脱敏门禁。扫描仓库根下除 `.git`、`node_modules`、`lib`、`coverage` 外的文本文件（跳过二进制扩展名与含 NUL 的文件，跳过脚本自身）；命中即列出并退出 1；`--report` 只列不失败。规则：字面量（本机开发者主目录、数据卷路径、内部厂商名与英文名、内部项目前缀）、动态项（当前系统用户名、主机名、用户主目录路径）、模式（他人主目录绝对路径、macOS `/private/var` 与 `/private/tmp` 路径、`sk-…`/`ghp_…`/`AKIA…` 令牌形状、带长 base64 体的私钥块、明文赋值的 password/secret/api_key/access_token 样例）。 |
| `tests/arkts-check.spec.ts` | 8 例：6 个 `classifyArktsCheck` 分类用例；2 个 POSIX 用例用 shell 编写的假 `devecocli` 验证临时项目创建、cwd、profile 内容、诊断行返回与临时目录删除（Windows 自动跳过）。 |
| `tests/cli.spec.ts` | 11 例：真实子进程捕获 stdout/退出码/stderr、截断标记 `truncated`、额外 env 透传（`DEVECO_HOME`）、绝对路径解析、未知命令报错、报告渲染（正常、信号终止、空输出、截断提示）；`devecocliPath targets` 3 例验证普通命令/绝对路径归类为 command、默认值等于 `npm:@deveco/deveco-cli@1.3.14-alpha` 且解析为 npm spec、拒绝无版本/版本范围/含 shell 语法的 `npm:` 规格。 |
| `tests/deveco-harmony.spec.ts` | 15 例：六个内置技能目录与正文/资源基路径、fiber dispose 后 provider 注销、提示词（`rules` 规则集、`full` 以 `You are a HarmonyOS / ArkTS application development agent` 开头且不含 `You are DevEco Code`、退役模式只注入规则集、`none` 为空、`ask` 含 `arkts_static_check` 步骤）、`inject` 含 `workingDirectory`、配置 `devecoHome`、7 个工具注册、spec 文档校验缺项与通过、项目技能发现（向上到 worktree 根、同名覆盖、跳过畸形与非法名）。测试用 `mount()` 在独立 Cordis `Context` 中挂载 `MemorySessionDataService`、`SessionProjectionRegistry`、`SkillRegistry`、`SystemPrompt`、`ToolRuntime`、`NativeToolRegistry`、`SubprocessLocal`，并用 `ctx.reflect.provide('workingDirectory', { ensure })` 提供替身。 |
| `lib/` | `tsconfig.build.json` 的 tsc 输出（`.js`、`.d.ts`、`.map`）；`package.json` 的 `main`/`exports` 指向这里。Git 源安装依赖它已提交，所以源码改动后运行 `pnpm run build` 并一并提交（见 §5.6）。 |

### 其他根文件

- `index.json`：市场索引（format 1）。当前 `dist-tags.latest: "0.3.0"`，版本条目 `source: { type: "git", url: "https://github.com/owenkang/dsh-deveco-code", commit: "96d61d7…" }`，`engines.dsh: "^0.3.0-rc.5"`；由 `scripts/build-market-index.mjs` 生成，不手改。
- `dsh-market-entry.yml`：awesome-dsh-plugin 社区目录（`data/plugins/owenkang__dsh-deveco-code.yml`）投稿条目；`category: dev`，`url` 为本仓库，`icon` 指向仓库 `icon-180.png` 的 raw 地址；不含版本号，发版后无需改。投稿流程见 `PUBLISHING.md` §9。
- `locale/*.json`：8 种语言的展示标题与描述；`locale/en.json` 的 `meta.detail: "README.md"`、`locale/zh.json` 的 `meta.detail: "README.zh.md"` 决定插件详情页正文（0.2.1 起中文界面默认显示中文 README）。
- `README.md` / `README.zh.md`：功能、安装、预设、工具、配置、平台支持、移植范围与同步基线；两者内容需同步更新。
- `CHANGELOG.md`：每版本记录兼容性变更、新增能力、上游同步 commit、DSH 适配改写与验证结果；发布前补条目。
- `PUBLISHING.md`：发布前置条件、版本号、校验命令、提交流程、索引生成、安装后验证、撤版与市场收录步骤。
- `NOTICE` / `THIRD_PARTY_NOTICES.md` / `LICENSES/MIT.txt`：第三方声明。`NOTICE` 中的版权名 `dsh-deveco-harmony` 是历史包名，保留不变。

## 5. 开发规范

### 5.1 命令与门禁

| 命令 | 实际行为 | 何时必须跑 |
|---|---|---|
| `pnpm run build` | `tsc -p tsconfig.build.json`，输出 `lib/` | 改动 `src/` 后、提交前 |
| `pnpm run typecheck` | `tsc -p tsconfig.json --noEmit`，覆盖 `src` + `tests` | 每次改代码/测试后 |
| `pnpm run test` | `vitest run`（当前 34 例） | 每次改代码/资产/补丁后；新增行为补用例 |
| `pnpm run verify:bundle` | `node scripts/verify-bundle.mjs` | 改 `cordis.patch.yml`、依赖声明、预设提示词资产后 |
| `pnpm run verify:desensitize` | `node scripts/check-sensitive.mjs` | 改任何被跟踪文本后（含 `AGENTS.md`、README、CHANGELOG、资产） |
| `pnpm run verify` | `verify:bundle && verify:desensitize` | 交付前、提交前 |
| `pnpm run verify:dist` | `git diff --exit-code -- lib`，要求 `lib/` 无未提交差异 | 发布前（`prepublishOnly` 会再跑一次） |
| `pnpm run market:index` | `node scripts/build-market-index.mjs`，按 HEAD 生成 `index.json` | 发版提交之后、工作树干净时 |
| `pnpm run prepublishOnly` | `build && verify:dist && test && verify` | `npm publish` 自动触发；本地交付前等价执行 |

本机环境提示：`pnpm run <script>` 在本机会先尝试 install 并打印 `ERR_PNPM_IGNORED_BUILDS`（`@deepseek-ai/dsh-subprocess-local`、`esbuild`、`koffi`、`node-pty` 的构建脚本未批准）与 `WARN The install that runs before scripts failed…`，但 `typecheck`、`test`、`verify` 退出码为 0、结果有效（2026-12-25 实测）。不要仅为消除该警告而擅自运行 `pnpm approve-builds` 或改动 `pnpm-lock.yaml`。

### 5.2 代码约定

- ESM + `module: nodenext`；源码内相对导入必须带 `.ts` 扩展名（`allowImportingTsExtensions` + `rewriteRelativeImportExtensions`），构建后变为 `.js`。不要写 `../src/x.js` 或省略扩展名。
- `tsconfig.json` 开启 `strict`、`noUncheckedIndexedAccess`、`exactOptionalPropertyTypes`、`noImplicitOverride`、`noFallthroughCasesInSwitch`、`noUnusedLocals`、`noUnusedParameters`；写可选字段时处理 `exactOptionalPropertyTypes`（用条件展开而非传 `undefined`）。类型导入用 `import type`；仅为类型增强的包用 `import type {} from '@deepseek-ai/…'`（如 `tools.ts`、`spec-write.ts` 对 `dsh-working-directory`）。
- 新工具用 `@deepseek-ai/dsh-tools` 的 `defineTool` 定义，输出 schema 保持 `additionalProperties: false`；沿用现有 `presentCall` 风格；新 `devecocli` 工具复用 `src/cli.ts` 的 `runDevecocli` / `formatDevecocliResult`，不另起 shell 调用。
- 需要宿主新服务时先加进 `src/index.ts` 的 `inject`（0.2.3 因未声明 `workingDirectory` 导致全部 `harmony_*` 与 `spec_write` 运行时失败，`cannot get property "workingDirectory" without inject`）；同理测试 `mount()` 要补对应服务替身。
- 依赖归属：运行时必需的非宿主包放 `dependencies`；DSH 官方 `@deepseek-ai/*` 包（`cordis` 及 `dsh-*`）只放 `peerDependencies`（放 `dependencies` 会让插件管理器警告并在 profile 里装第二份）；只用于构建/测试的放 `devDependencies`。升级宿主兼容线时 `engines.dsh`、全部 peer/dev 依赖的版本范围、`package.json` 版本与 `CHANGELOG.md` 同步调整。
- `devecocliPath` 解析：默认值只在 `src/cli.ts` 的 `DEFAULT_DECVOCLI_PATH`（`npm:@deveco/deveco-cli@1.3.14-alpha`）定义，`src/index.ts` 的 `Config` 默认与 `apply` 都引用它；`npm:<name>@<exact-version>` 规格经 `npx --yes` 执行，只接受精确版本（`NPM_SPEC_PATTERN`，拒绝无版本、范围、空格与 shell 语法），非法值在 spawn 前抛错；其它值按命令名/绝对路径经 `ctx.subprocess` 解析。改默认 CLI 版本或 npm 规格规则时同步 `README.md`/`README.zh.md`、`PUBLISHING.md`、`CHANGELOG.md` 与测试。
- 导出面 `package.json` 的 `exports` 只暴露 `.`、`./cli`、`./prompt`、`./cordis.patch.yml`、`./locale/*.json`、`./package.json`；新增包外可见入口时同步 `exports` 与 `files`。
- 不引入未在 `package.json` 声明的运行时依赖；`files` 白名单之外的仓库文件（含 `scripts/`、`tests/`、`AGENTS.md`、`dsh-market-entry.yml`、`icon-180.png`、`LICENSES/`、`pnpm-lock.yaml`）不进 npm 包。

### 5.3 `cordis.patch.yml` 规则

- 维持 `- insert:` 顶层列表结构；每个预设 `name` 为 `@deepseek-ai/dsh-agent-preset`，`config.id` 唯一；预设内每行 `id` 唯一。
- 每行 `name` 必须是 `package.json` 的 `dependencies` / `optionalDependencies` / `peerDependencies` 中某个包（或其子路径，如 `@deepseek-ai/dsh-plugin-manager/tools`），或 `cordis:group` / `cordis:*`；新增插件行必须同时声明依赖，否则 `verify:bundle` 失败。
- 每个预设的 `deveco-harmony` 行 `config.prompt` 模式必须在其映射表中：`rules` → `assets/prompts/rules/common.txt`、`full` → `assets/prompts/build.txt`、`debug`/`ask`/`dfx` → `assets/prompts/<mode>.txt`（这些文件必须存在）；`none` 以及退役兼容别名 `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify` 只注入规则集、不需要文件；未知模式会让 `verify:bundle` 报 `unknown prompt mode`。映射表在 `scripts/verify-bundle.mjs` 的 `promptFiles` 与 `src/prompt.ts` 的 `AGENT_PROMPT_FILES` 两处维护，必须一致。
- 平台差异用 `disabled: !!js process.platform === 'win32'`（bash 行）与 `disabled: !!js process.platform !== 'win32'`（pwsh 行）成对表达；YAML 中 `!!js` 标量是 DSH loader 识别的表达式，`verify-bundle.mjs` 用自定义 tag 原样接受、不求值。
- 改预设的插件清单时同步更新本文件 §2.1 表格与 `README.md`、`README.zh.md` 的 Presets 表。

### 5.4 提示词与技能资产规则

- `assets/prompts/build.txt` 是本包维护的 DSH 原生 build 提示词；`ask.txt`/`debug.txt`/`dfx.txt` 是由上游文本 DSH 适配而来的提示词；`assets/prompts/rules/common.txt` 与 `assets/skills/**` 随上游同步（其中四个 CLI 技能来自 `@deveco/deveco-cli-common@1.3.14-alpha`）。刷新上游时先对照 `CHANGELOG.md` 的「Synchronized from DevEco Code」与「DSH adaptations of ported assets」两节，再重新应用 §1 列出的全部 DSH 适配改写，并运行 `verify:desensitize`（上游文本常含贡献者个人路径）。
- 不再携带退役的上游 agent prompts（`plan`、`explore`、`goal`、`spec-implementation`、`spec-verify`、`compaction`、`summary`、`title`）、`parts/` 与 `deveco-studio/` 镜像；这些 `PromptMode` 值只作为仅注入规则集的兼容别名。不要把上游占位符 `[PROMPT DEFINED BY HARNESS]` 复制进任何提示词资产。新增/删除 `PromptMode` 时同步 `src/prompt.ts` 的 `AGENT_PROMPT_FILES`、`scripts/verify-bundle.mjs` 的 `promptFiles`、测试、`README.md`/`README.zh.md` 与本文件 §2.3。
- 技能 frontmatter 必须含非空 `name` 与 `description`（`parseSkillDocument` 校验，内置技能解析失败会在 `discoverSkills` 抛错）；项目技能另要求 `name` 匹配 kebab-case（`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`）；内置技能的目录名与 `name` 当前一致（测试按目录顺序断言技能集合），修改内置技能时保持二者一致。
- 项目技能（用户仓库内 `.deveco/skill(s)/**/SKILL.md`）是运行时发现的输入，不是本仓库资产；本仓库没有 `.deveco/` 目录。
- 内置技能的 `SKILL.md` 改版会影响 DSH 技能目录缓存，测试后需新会话或 reload 验证。

### 5.5 脱敏与安全

- `scripts/check-sensitive.mjs` 覆盖整棵被跟踪树（除 `.git`、`node_modules`、`lib`、`coverage`），因此 **README、CHANGELOG、PUBLISHING、资源文件、测试、脚本注释、`AGENTS.md` 都不能写入**：真实用户名或主机名、开发者主目录绝对路径、数据卷绝对路径（如 `/Volumes/…` 形式）、内部项目名/厂商名、形似令牌的字符串、带正文的私钥块、明文的 password/secret/api_key/access_token 赋值。需要示意路径时用占位符（如 `/opt/deveco-studio`、`~/…`、`<corpus-root>`、`<build-root>`）。
- 公开的上游文档中出现的示例占位（`demo`/`example`/`placeholder`/`xxx` 类路径与口令示例、只有头部的私钥标题）在现有规则下不视为泄漏；不要把这些占位改成真实值。
- `CHECK-SENSITIVE` 的规则是静态字面量与模式匹配，不是完整秘密扫描；新引入的二进制文件（图片等）不在扫描范围，添加前确认能公开。

### 5.6 `lib/` 构建产物与提交

- 仓库提交了 `lib/`（提交 `32115b3`：Git 源安装无需构建步骤）；`package.json` 的 `main` 与 `exports` 指向 `lib/`。改动 `src/` 后必须 `pnpm run build`，把 `lib/` 下的 `.js`、`.d.ts`、`.map` 新增/修改与源码放同一提交，否则用户从 Git 源安装后运行的是旧版代码。
- `lib/` 是生成物，不手改；`verify:dist`（`git diff --exit-code -- lib`）在发布门禁中确认没有未提交的构建差异。工作树里 `lib/` 有改动时 `verify:dist` 会失败，提交后复核通过。
- `verify:desensitize` 不扫描 `lib/`，脱敏检查针对源码与资产。

### 5.7 版本发布流程

1. 改 `package.json` 的 `version`（`engines.dsh` 只在兼容范围确需变化时改）。
2. 跑 `pnpm install`（如需）→ `pnpm run build` → `pnpm run typecheck` → `pnpm run test` → `pnpm run verify` → `npm pack --dry-run` 检查发布文件清单（确认 `lib/`、`src/`、`assets/`、`locale/`、`cordis.patch.yml`、`icon.svg`、`index.json`、README、LICENSE 等）。
3. 更新 `CHANGELOG.md` 与 `README.md`、`README.zh.md` 中受影响的版本/同步基线描述；更新本文件 §1 状态与 §7 历史记录。
4. `git add -A && git commit -m "release: <version>" && git tag v<version> && git push origin main --tags`（发布提交必须干净）。
5. 在干净工作树运行 `pnpm run market:index`（默认以 `HEAD` 为 commit、以其提交时间为 `publishTimestamp`）→ `node scripts/build-market-index.mjs --check` → 提交 `index.json` 并推送（提交说明沿用 `chore: publish market index for <version>`）。`index.json` 的 `source.commit` 必须指向包含该版本 `package.json` 与 `lib/` 的提交。
6. 安装后验证：`dsh plugin --profile <name> add dsh-deveco-code@<version>`，启用 bundle，确认插件列表与五个预设可见、七个工具存在、项目 `.deveco` 技能被发现；默认 `devecocliPath`（`npm:@deveco/deveco-cli@1.3.14-alpha`）在运行 DSH 的账户下经 `npx` 可解析并返回版本，或配置的本地命令/路径可用并支持 `check arkts`；`DEVECO_HOME` 在需要时已设置。
7. 撤版：从 `index.json` 移除或替换版本条目并提交，同时把 `dist-tags.latest` 指向仍在列表中的版本；已推送的提交保持可达，用后继版本替代出错的发布，不改写历史。
8. 社区目录 `dsh-market-entry.yml` 的条目不含版本号，后续发版不需要更新；仓库地址或名称变化时 `package.json` 的 `repository.url`、`index.json` 的 `source.url`、`dsh-market-entry.yml` 的 `url`/`name` 必须一起改。
9. CLI 版本同步：`src/cli.ts` 的 `DEFAULT_DECVOCLI_PATH`（`@deveco/deveco-cli@1.3.14-alpha`）、四个 CLI 技能的 `@deveco/deveco-cli-common@1.3.14-alpha` 同步基线、`README.md`/`README.zh.md`/`PUBLISHING.md` 的 CLI 版本说明与测试断言一起更新。

### 5.8 文档同步表

| 改了什么 | 必须同步 |
|---|---|
| 新增/修改工具、参数、输出格式 | `src/tools.ts` 或 `src/arkts-check.ts`、测试、`README.md`、`README.zh.md` 的 Tools 表、本文件 §2.2 / §4 |
| 改 `Config` 字段或默认值 | `src/index.ts`、测试、`README.md`、`README.zh.md` 的 Configuration 表、本文件 §3 |
| 改 `PromptMode`、提示词映射或提示词资产 | `src/prompt.ts` 的 `AGENT_PROMPT_FILES`、`scripts/verify-bundle.mjs` 的 `promptFiles`、`cordis.patch.yml`（如新预设用）、测试、本文件 §2.3 / §5.3、`README.md`/`README.zh.md`、`CHANGELOG.md` |
| 改 `devecocliPath` 解析或默认 CLI 版本 | `src/cli.ts`、`src/index.ts`、测试、`README.md`/`README.zh.md`、`PUBLISHING.md`、`CHANGELOG.md`、本文件 §2.6 / §3 / §5.7 |
| 改技能发现逻辑或内置技能集合 | `src/skills.ts`、测试、`README.md`/`README.zh.md` 的 Project skills 与 What is ported、`THIRD_PARTY_NOTICES.md`（新上游技能）、本文件 §2.4 / §4 |
| 改预设或插件行 | `cordis.patch.yml`、`README.md`、`README.zh.md`、本文件 §2.1 |
| 改依赖、engines 或宿主版本 | `package.json`、`pnpm-lock.yaml`、`CHANGELOG.md`、`tests/deveco-harmony.spec.ts` 的 `mount()`、本文件 §1 / §3 / §6 |
| 发版 | `package.json`、`CHANGELOG.md`、`index.json`（发版提交之后生成）、`README.md`/`README.zh.md` 安装版本示例（如有）、本文件 §1 / §7 |
| 改脱敏规则或发布步骤 | `scripts/check-sensitive.mjs` 或 `PUBLISHING.md`、`README.md`、本文件 §5 |

## 6. 已知约束与未验证项

以下为截至 2026-12-25 的已知事实与边界；标「未验证」的项不得在交付说明中写成已通过。

- 平台验证范围：macOS 是本机实际构建与测试的平台（2026-12-25 10:35 在当前工作树快照上实测：`tsc -p tsconfig.json --noEmit` 通过、`vitest run` 34/34、`verify-bundle` 输出 `5 presets, 97 rows`、`check-sensitive` 无命中）。Linux 走与 macOS 相同的代码路径，`PATH` 与 `~/.local/bin` 解析逻辑一致，但本版本未在 Linux 主机实际运行；Windows 通过补丁切换到 `dsh-tool-pwsh`、命令名的 `resolveDevecocli` 查 `devecocli.cmd`，默认 npm 规格依赖 `npx`，代码路径存在但未在 Windows 主机实际运行。测试中的两个临时项目用例在 POSIX 平台执行，Windows 自动跳过。
- 已验证与未验证的链路：真实 `devecocli` `1.3.14-alpha` 的 `arkts_static_check` 通过案例与截断语法错误案例、默认 npm 规格的 `--version` 与 `check arkts --help` 均已在本会话实测（见 `CHANGELOG.md` 0.3.0）；未在本轮实测真实 `build/run/docs/ui` 调用、真实设备部署、插件安装/启用与市场安装路径。
- `arkts_static_check` 的「每个问题最多一次」由 `ask` 等提示词约束，DSH 工具执行不暴露 last-user-message id，工具层不能硬性拒绝第二次调用。
- `classifyArktsCheck` 在 `exitCode === null` 时输出的超时提示文本固定按 `ARKTS_CHECK_TIMEOUT_MS`（20 秒）渲染；若通过 `toolTimeoutMs` 把实际截止时间降到更短，报告中的秒数仍显示 20s，实际截止以 `runArktsCheck` 的 `Math.min` 为准。
- `spec_write` 描述要求只用于新建工件，实现不检查目标文件是否已存在，会覆盖写入；需要防止覆盖现有工件时应先自行确认文件状态。
- `prompt: goal`、`plan`、`explore`、`spec-implementation`、`spec-verify` 保留为仅注入规则集的兼容别名（对应的上游 agent prompt 已不再携带）；上游 DevEco Code 已移除 `goal` agent。给这些模式配置不会得到对应的上游提示词。
- 项目技能发现结果依赖 DSH 技能目录缓存：磁盘上新增或修改 `.deveco/skill(s)/**/SKILL.md` 后，在新会话或 reload 后的下一次目录刷新才生效。内置技能在挂载时扫描一次，新增内置目录需重新挂载。
- 退役的上游提示词文件（`plan`/`explore`/`goal`/`spec-implementation`/`spec-verify`/`compaction`/`summary`/`title`、`parts/`、`deveco-studio/`）已删除并随 0.3.0 release 提交；`assets/prompts/` 只剩 `ask.txt`、`build.txt`、`debug.txt`、`dfx.txt`、`rules/common.txt`。
- 默认 `devecocliPath` 走 `npx --yes npm:@deveco/deveco-cli@1.3.14-alpha`：第一次调用需要 npm/npx 可用并下载 CLI 到 npm 缓存（首次需要缓存或网络，之后复用缓存）；离线或禁网环境应显式把 `devecocliPath` 设为已安装的本地命令或绝对路径。`npm:` 规格只接受精确版本；无版本、版本范围、空格或含 shell 语法的值在 spawn 前抛错。
- 依赖升级风险：DSH 0.3.0-rc.x 版本的升级曾两次迫使测试适配（0.2.0 需要 `MemorySessionDataService` 才能激活 `SystemPrompt` 与工具服务；0.2.3 需要声明 `workingDirectory`）。未来宿主升级若引入新服务依赖，先跑 `typecheck`/`test` 定位缺失的 inject/服务，再改 `src/index.ts` 与 `mount()`。
- 本机 pnpm 会打印 `ERR_PNPM_IGNORED_BUILDS`（esbuild 等构建脚本未批准）与脚本前安装失败的警告，当前不影响 typecheck/test/verify 的退出码与结果（见 §5.1）。
- `verify:dist` 只在 `lib/` 与已提交内容完全一致时通过；工作树存在未提交构建产物时失败属预期，不要把它误判为构建失败。

## 7. 历史开发记录

> 记录规则：每条包含变更时间、变更内容、影响范围；新条目追加在本节末尾，保持时间正序。更早的逐版本明细见 `CHANGELOG.md`。

- **2026-12-11｜0.1.0 首个独立发行**：从 `@deepseek-ai/dsh-deveco-harmony` 0.2.3-alpha.4 抽出并作为 `dsh-deveco-code` 独立发布（包名变更、`engines.dsh: ^0.2.3-alpha.4`、纯 `tsc` 构建、`lib/` 提交、`devecocli` 查找回退 `~/.local/bin`、新增 `devecoHome` 选项与 Windows `devecocli.cmd` 解析、市场元数据 `dsh.manifestVersion: 1`、`icon.svg`、8 个 locale、`index.json`、Apache-2.0 许可与第三方声明）。同步 DevEco Code `develop` `3035eb6…`（新增 `hmos-design-to-arkts` capability、更新 `customize-deveco`/`deveco-cli`/`hmos-arkui-develop-skill`/`hmos-dfx-analyzer`、新增 2491 文件的 `hmos-one-sdk-skill` 技能与 `ask` 提示词，新增 `harmony-ask` 预设与 `PromptMode` 的 `ask`）；不移植 `build.txt`/`plan.txt` 占位符、`ui-verification-with-deeplink` 与 `spec_write` 上游实现（保留本包自有实现）。上游个人路径替换为占位符，新增 `scripts/check-sensitive.mjs` 门禁。影响：整个插件包与发布链路、全部预设/技能/提示词；旧包名不再作为别名，已有 profile 需安装并启用新包。
- **2026-12-14｜0.2.0 兼容 DeepSeek Harness 0.3.0-rc.1**：`engines.dsh` 改为 `^0.3.0-rc.1`，全部 `@deepseek-ai/dsh-*` 依赖与 `@deepseek-ai/cordis`（peer `~4.2.0`）、`@deepseek-ai/schemastery`（`^3.20.0`）升级，补齐 7 个宿主 peer（`dsh-agent`、`dsh-error`、`dsh-llm`、`dsh-scope`、`dsh-session`、`dsh-system-prompt`、`dsh-user-approval`），新增 `dsh-agent-loop-testkit` devDependency；`src/` 行为无需改动；测试 `mount()` 增加 `MemorySessionDataService`。影响：宿主兼容范围与依赖声明、测试装配；不向后兼容 0.2.x 宿主。
- **2026-12-15｜0.2.1 插件详情页本地化**：`locale/zh.json` 声明 `meta.detail: "README.zh.md"`、`locale/en.json` 声明 `meta.detail: "README.md"`，DSH 插件详情页按 locale 链显示对应 README。影响：仅 `locale/zh.json`、`locale/en.json` 与发布索引条目。
- **2026-12-16｜0.2.2 依赖归类修正**：39 个 `@deepseek-ai/dsh-*` 包从 `dependencies` 移到 `peerDependencies`（`^0.3.0-rc.1`），`dependencies` 只保留 `@deepseek-ai/schemastery` 与 `js-yaml`；构建/测试专用包留在 `devDependencies`。影响：`package.json`、`pnpm-lock.yaml`、`lib/` 与 `index.json`；消除插件管理器对重复安装 DSH 包的警告。
- **2026-12-17｜0.2.3 修复 `/plan` 与 `workingDirectory` 注入**：`harmony` 预设挂载 `planning` 分组（`@deepseek-ai/dsh-plan-mode`）恢复 `/plan`、`/plan off`、`exit_plan_mode`；插件 `inject` 增加 `'workingDirectory'`，修复 `harmony_*` 与 `spec_write` 调用 `ctx.workingDirectory.ensure` 时因未注入而被 cordis 4.2 拒绝（`cannot get property "workingDirectory" without inject`）。影响：`cordis.patch.yml`、`src/index.ts`、测试、`README.md`/`README.zh.md`、`index.json`（指向 64c8129）。
- **2026-12-25｜0.3.0 升级到 DSH 0.3.0-rc.5（工作树改动，未提交、未发布）**：`engines.dsh` 改为 `^0.3.0-rc.5`，全部 peer/dev 依赖改为 `0.3.0-rc.5`，`cordis` peer `~4.2.1`、`schemastery` `^3.20.1`。新增 `arkts_static_check` 工具（`src/arkts-check.ts` 移植上游 `45366aa`，20 秒上限，所有挂载本包的预设可用）并更新 `src/tools.ts`/`src/index.ts`；项目技能发现（`src/skills.ts` 增加 `.deveco/skill(s)/**/SKILL.md` 向上扫描到 worktree 根、`rank 100`、kebab-case 校验与容错）；提示词归属改为 DSH 维护（`full` 用本包维护的 `build.txt`，`ask`/`debug`/`dfx` 用 DSH 适配文本；退役上游 prompt 文件 `plan`/`explore`/`goal`/`spec-implementation`/`spec-verify`/`compaction`/`summary`/`title`、`parts/`、`deveco-studio/` 从工作树删除；`rules` 与退役模式只注规则集）；`devecocliPath` 新增 `npm:<name>@<exact-version>` 规格经 `npx --yes` 执行，默认值改为 `npm:@deveco/deveco-cli@1.3.14-alpha`（原 `devecocli` 命令仍可配置，命令名在 PATH 未命中时回退 `~/.local/bin/devecocli`），`src/cli.ts` 新增 `DEFAULT_DECVOCLI_PATH`、`devecocliTarget`、`resolveDevecocliInvocation`；测试增至 34 例（`deveco-harmony` 15、`cli` 11、`arkts-check` 8）；`scripts/verify-bundle.mjs` 增加 `promptFiles` 映射与未知 prompt 模式校验；同步 DevEco Code `develop` `367fe65…`（`hmos-design-to-arkts` 的 D2A 保真检查与 Figma 资产检查、`deveco-cli` 文档扩充、`hmos-dfx-analyzer` 多输入合并与编码注意事项等）以及 `@deveco/deveco-cli-common@1.3.14-alpha` 的四个技能；`README.md`/`README.zh.md`/`PUBLISHING.md`/`CHANGELOG.md`/`dsh-market-entry.yml` 同步更新，`lib/` 已重建。影响范围：`package.json`、`pnpm-lock.yaml`、`src/`、`tests/`、`scripts/verify-bundle.mjs`、`assets/`（含 21 个被删除的上游 prompt 文件）、`lib/`、`README.md`、`README.zh.md`、`PUBLISHING.md`、`CHANGELOG.md`、`dsh-market-entry.yml`。截至 2026-12-25 10:37 核对：HEAD 仍为 `f533129`，`index.json` 仍为 0.2.3，以上改动全部未提交、未发布；工作树状态为 21 删除 / 129 修改 / 10 未跟踪。
- **2026-12-25｜文档：新增并复核 AGENTS.md**：创建本文件，汇总项目定位、五个预设、七个工具、技能与提示词机制、SDD 校验、架构与配置、模块职责、开发与发布规范、已知约束与按时间正序的历史记录，并写入维护规则（功能变更/架构调整/规范更新时同步修订，并在 §7 末尾追加记录）。初稿基于 10:27 快照；并发完成的 prompt 归属收敛与 `devecocliPath` npm 默认值改动后，于 10:35–10:37 按最新源码、测试、`scripts/verify-bundle.mjs` 与工作树状态复核修订（包括 34 例测试、退役 prompt 删除、默认 npm 规格与未提交状态，修正了初稿中把未提交状态写成已提交、测试数 30 与部分预设/模块描述过时的条目）。影响范围：仅仓库根目录新增/更新 `AGENTS.md`，未改动 `package.json`、`files` 白名单或任何源码与发布产物；文件受 `verify:desensitize` 扫描。
- **2026-12-25｜0.3.0 提交与市场索引落地**：release 提交 `96d61d7`（`release: 0.3.0 for DeepSeek Harness 0.3.0-rc.5`）后，在干净工作树运行 `pnpm run market:index` 生成并校验 `index.json`（`dist-tags.latest: "0.3.0"`，`source.commit` 指向 `96d61d7`，`engines.dsh: ^0.3.0-rc.5`），随 `chore: publish market index for 0.3.0` 与本文件最终状态一并提交。未推送远端、未发布 npm；web profile 保持已发布的 0.2.3 不切换（用户反馈「暂时保留」）。本次改动：`devecocliPath` 默认指向 `npm:@deveco/deveco-cli@1.3.14-alpha` 且支持固定版本 `npm:` 规格经 `npx --yes` 解析；提示词集合收敛为 `ask`/`build`/`debug`/`dfx` 与 `rules/common.txt`，退役上游 prompt 与镜像文件删除、对应模式仅注入规则集；未移植能力（`ux_truncation_check`、hdc-guard、IDE 面板与 MCP）在 README/CHANGELOG 给出 DSH 侧替代；测试 34 例全部通过。影响范围：`index.json`、`AGENTS.md`、`src/cli.ts`、`src/prompt.ts`、`src/index.ts`、`tests/`、`assets/prompts/`、两处视觉校准文档、`scripts/verify-bundle.mjs`、`README.md`/`README.zh.md`/`CHANGELOG.md`/`PUBLISHING.md`、`lib/`。
