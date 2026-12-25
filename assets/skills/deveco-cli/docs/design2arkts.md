# Design2ArkTS 使用指南

使用 `devecocli design2arkts`（别名 `d2a`）和内置的 `hmos-design2arkts` Skill（别名 `hmos-d2a`）将 Pixso、Figma、蓝湖或 MasterGo 设计稿还原为 ArkUI 页面。先打开目标设计图，再按需读取节点、样式和资源。

## 使用条件与共同参数

1. **环境。** Node.js 要求 22+。设备截图和已有 check/build/run 命令需要各自的工具链组件；`score` 另需安装 Pillow 的 Python。`doctor` 检查项目、配置、Node 可执行性及 Engine 文件可读性和 checksum，不验证来源连通性、Python/Pillow 或整套工具链和设备就绪情况。
2. **项目。** `--project <path>` 默认当前目录，业务操作从该位置向上发现 HarmonyOS 工程；Skill 安装使用传入目录，不向上发现，安装时应指定实际项目根目录。文件参数通常相对调用时的工作目录，不是相对 project。
3. **数据目录。** 默认 `.deveco/design2arkts/`；仅有 `.deveco/d2a/` 或旧 `.deveco/design2arkui/` 时复用该目录。多个目录并存须指定 `--directory design2arkts|d2a|design2arkui`。导入始终检查三处历史，只有选定目录接收本次记录，旧记录不自动迁移或改写。workflow 无需项目且不创建 run；普通 init、help、doctor 不创建 run，配置和业务写入按需创建相应目录。
4. **输出。** `--output text|json` 默认 text，指定的是结果格式，不是输出文件路径。JSON 结果写 stdout，错误与 D2A 调试写 stderr。失败退出码和具体检查结果都要读取，不能只判断 JSON 是否可解析。
5. **来源与 run。** runId 为 UUID v4。resolve 必须传 `--source pixso|figma|lanhu|mastergo`；已有 run 的来源/模式须与记录一致。export、import、inspect、preview、verify、report 可传预期 source，来源不匹配就拒绝，不会转换已有输入的格式。
5. **来源与 run。** runId 为 UUID v4。设计来源有 `pixso`、`figma`、`lanhu`（蓝湖）、`mastergo`、`others-html`（本地 HTML 设计稿）和 `others-visual`（设计稿截图）。`resolve` 只接受四种平台来源（`pixso` / `figma` / `lanhu` / `mastergo`）；`others-html` / `others-visual` 的设计输入由 Skill 阶段 1 直接发布到 run 的 `source/`，由 `inputs-manifest.json` 记录，下游命令读取该记录而不需要 `resolve.json`。已有 run 的来源/模式须与记录一致。export、import、inspect、preview、verify、report 可传预期 source，来源不匹配就拒绝，不会转换已有输入的格式。

## 按需加载流程

获取当前任务的执行指引：

```bash
devecocli d2a workflow --output json
```

运行此命令无需工程或已有 run。读取返回的 `instructionPath` 执行默认 Fast 流程，在返回的 `skillRoot` 下查阅对应的 `references/` 文件。用户或项目的 `defaultVariant` 指定 Full 时，加 `--variant full` 并依次读取 `instructionPath`、`integrationPath`。

只需要视觉校准、HDS 迁移、Figma JSX 转换、页面方案设计或前端测试时，使用下文[独立能力子命令](#独立能力子命令)，直接读取返回的能力指引，不必先加载完整流程。

按需并行读取独立设计资料，复用仍适用于当前候选的证据。需要汇报时间或 token 用量时，按[执行效率约定](../packages/design2arkts-engine/resources/skill/references/execution-efficiency.md)填写实际记录，缺少用量时标记 `unavailable`。

## 两种开发模式

| 模式 | 实现方式 | 验收与交付 |
| --- | --- | --- |
| `fast`（默认） | Agent 自主实现并执行视觉校准 | 批次保存范围和候选，构建与视觉始终验收，默认执行场景测试并简要汇报 |
| `full` | 按来源对应的阶段执行，保留方案确认与视觉校准 | 默认执行场景测试并简要汇报，按阶段 Gate 验收 |

```bash
devecocli d2a workflow --variant fast --output json
# 可选：为新项目配置来源与默认模式
devecocli d2a configure --project ./MyApp --source figma --variant fast
```

已有项目配置时直接复用。`configure`、`run create` 和 `resolve` 用 `--variant fast|full` 指定模式。在 Skill 请求中使用 `--fast` 或 `--full`，两者选一。恢复旧版分阶段 Fast 批次时，用原 Controller 和 `workflow-state.json` 继续原阶段。

创建 Fast 批次前，Agent 将测试模式写入 `scope.json.frontendTesting.mode`。用户未指定时直接保存 `test-only`，无需提问或等待确认。

| 适用条件 | 保存值 | 执行范围 |
| --- | --- | --- |
| 默认或明确要求测试且未要求报告 | `test-only` | 执行业务、交互和导航场景检查，简要交付 |
| 用户明确要求测试报告 | `test-and-report` | 执行同样的场景测试，使用内置 `frontend-test` 生成 HTML 和 Markdown 报告并关联当前批次 |
| 用户明确要求跳过场景测试 | `skip` | 保留完整实现范围、静态检查、构建、视觉校准和视觉验收。交付时标明场景测试未执行 |

Fast 的单页和多页任务都创建 `variant: "fast"` 的批次。以下子命令均以 `devecocli d2a` 开头。输入文件示例见 [Fast 模式指引](../packages/design2arkts-engine/resources/skill/references/fast-workflow.md)。

| 命令 | 输入与作用 |
| --- | --- |
| `batch create --file <scope.json>` | 提交目标、需求、测试模式和验收范围，保存返回的批次 ID 和各目标的 run |
| `batch source --batch <id> --file <sources.json>` | 登记宿主 MCP 或真实本地输入，格式为 `{"targets":[{"id":"目标ID","evidence":["项目相对路径.png"]}]}`；已取稿的页面／状态至少一张有效 PNG；外部阻塞用 `{ "id": "目标ID", "status": "blocked", "reason": "原因" }` 登记，同一 ID 提交证据后恢复 |
| `batch candidate --batch <id> --file <impact.json>` | 实现并接入至少一页后，用 `pages` 将已实现页面映射到各自非空的 `.ets` 文件。分批提交时保留上一批的映射 |
| `scoring-workflow --page <已有ETS> --reference <设计PNG> --route <真实入口或状态> --max-rounds 2` | 取得校准指引，由主 Agent 在当前 Fast 批次中执行。调用时省略 `--run`。最多两轮有效评分，含基线 |
| `batch candidate --batch <id>` | 校准后复用源码映射，重新生成最终候选，按返回的 `requiredCaseIds` 验收 |
| `batch record --batch <id> --file <acceptance.json>` | 合并当前候选的实际验收结果，沿用 `candidateId`、`device`、`appBuild`、`entry`、`results` 格式；视觉通过项须含有效 PNG 真机截图 |
| `batch status --batch <id>` | 检查缺项与变化后的复验范围，全部必要结果通过后才 `complete=true` |

所有命令支持 `--project`、`--directory` 和 `--output json`。`--file` 相对调用目录，JSON 中的证据与源码路径相对项目根目录。来源 MCP 已绑定到 CLI 时，也可用 `batch acquire` 取稿。

按每页规划 `build` 和 `visual`，每个设计状态都要有 `visual` 检查。执行场景测试时，使用 `page`、`state` 和 `navigation` 验证实际入口、业务需求和跨页导航。选择 `skip` 时保留完整需求清单，验收计划只列 `build` 和 `visual`。遇到阻塞时先做其余独立页面，保留待验和失败项。源码或证据变化后，按 `requiredCaseIds` 补验。

每轮校准保留截图、原始分数和像素指标，逐项检查遮挡、裁切等缺陷。低于默认参考分 80 时复查差异，已有明确分数要求时传 `--score-threshold`。需要复评且还有轮次时，集中修复 1 至 3 个主要问题，重新部署后在同一设备、同一状态截图复评。每个目标含基线最多两轮，重试沿用原轮次。确认最终候选，记录残留差异和阻塞。

## 可选的显式 Skill 安装

仅当用户要求把专用 Skill 注册到 Agent 目录时使用以下命令；按需执行流程不依赖安装。示例统一使用 `./MyApp`；`--agent` 传 CLI 支持的 Agent 标识，多个以逗号分隔，缺省时按统一检测规则选择目标。

1. **安装与读取。** 先查询 canonical 名和别名，复用已可用的安装；用户要求安装且两者都没有时，再安装并读取返回 `directory` 中的 `SKILL.md` 和 `references/cli-integration.md`。不为第一次使用自动 update 或 force。

   ```bash
   devecocli d2a skills list --project ./MyApp --agent <agents> --output json
   devecocli d2a skills list --project ./MyApp --agent <agents> --name hmos-d2a --output json
   devecocli d2a skills install --project ./MyApp --agent <agents> --output json
   ```

   `devecocli init --skill` 只安装总 CLI Skill，不安装完整 D2A 专用 Skill 或四个独立能力。安装 CLI 本身不会使 Agent 自动读取总 Skill。

2. **`skills catalog` 与 `skills list`。** catalog 返回内置 Skill 名称、别名、版本和支持的 Agent；list 返回目标目录和安装状态，不安装文件。名称默认 hmos-design2arkts，别名需显式 `--name hmos-d2a`。不传 agent 时使用 CLI 的统一 Agent 检测规则选择目标，未发现时要求显式指定。安装目录也复用统一配置，例如多个 Agent 共用项目下或用户主目录下的 `.agents/skills/`。应读取返回的 directory，不自行拼接旧目录。
3. **`skills install`、`skills update`、`skills uninstall`。** 均支持 `--agent`、`--name`、`--global`、`--force`。默认项目级，global 使用用户级目录；install/update 安装当前 CLI 携带的完整 Skill，不独立从网络升级。安装和卸载复用通用 SkillInstaller：实体保存在项目 `.deveco-cli/skills/store/<name>` 或全局 CLI 数据目录的 `skills/store/<name>`，Agent 入口（含 `.agents/skills/`）链接到实体，链接失败时回退为复制。更新实体会影响同一范围内所有链接的 Agent；通用安装器在同一范围与名称锁内记录共享入口的显式 Agent 使用关系，即使本机还没有 Agent 配置目录，也会在分别卸载时保留其余使用者，最后一位退出后清理共享入口和实体。旧安装没有使用记录时沿用统一 Agent 检测。别名使用独立名称目录及对应的 Skill 名称。

   未修改的已有 install 可以跳过；update 更新受管实体，并可将受管复制安装迁移为链接。修改过的受管 Skill 在替换或删除前需审阅并显式 force，force 也不能覆盖或删除未受管目录。卸载不移除 CLI、来源配置或私有 registry。

   ```bash
   devecocli d2a skills catalog --output json
   devecocli d2a skills update --project ./MyApp --agent <agents>
   devecocli d2a skills uninstall --project ./MyApp --agent <agents>
   ```

   通用入口 `devecocli skills add --skill hmos-design2arkts --project ./MyApp --agent <agents>` 及 hmos-d2a 别名也支持内置安装，不读取远程目录或下载 Skill；`skills remove --skill <名称>` 使用相同的归属与本地修改保护。自定义 `--path` 不能与 agent/project 合用，直接安装到该目录，不创建共享实体。Agent 目录中的受管安装有本地修改时，审阅后可使用 `d2a skills uninstall --force`；该命令不支持自定义 `--path`。

## 配置 Pixso/Figma/蓝湖/MasterGo 来源服务

Full 或旧版分阶段 Fast 转换 Figma 前，按[目标范围检查](../packages/design2arkts-engine/resources/skill/references/figma/full/stages/01-acquire-figma-react-source.md#转换前的目标范围检查)区分单页和多页面容器，记录缺少的来源能力。Full 的多页面容器按[多页面批次](../packages/design2arkts-engine/resources/skill/references/multi-page-workflow.md)登记所有页面、状态和整体验收项。

已通过宿主 MCP 取稿时，Fast 可直接用 `batch source` 登记证据，或用 `resolve --input` 保存取得的本地文件。要由 CLI 取稿时，先按下文配置来源，再对单个目标执行 `resolve --url`。失败时读取错误码、原因及重试提示，按[取稿失败恢复](../packages/design2arkts-engine/resources/skill/references/source-tools.md#取稿失败恢复)处理。

1. **先确认真实接口。** 按来源和链接选择服务。缺少配置时，Agent 使用任务中已有资料，只询问缺失的启动方式或地址、身份验证方式、工具 schema 及输入/输出样例；交互登录和授权由用户完成，绑定文件由 Agent 编写。CLI 不猜测工具名称或响应字段。
2. **`mcp configure --file <bindings.json>`：第一次保存绑定。** JSON 顶层以服务名为键，每项指定 source、transport 和能力绑定。以下工具名仅为格式示意，必须替换成真实接口。

   ```json
   {
     "pixso-local": {
       "source": "pixso",
       "transport": {
         "type": "stdio",
         "command": "/absolute/path/to/server",
         "args": [],
         "env": { "API_TOKEN": "PIXSO_TOKEN" }
       },
       "snapshot": {
         "tool": "YOUR_SNAPSHOT_TOOL",
         "arguments": { "url": "${url}", "workspaceRoot": "${workspaceRoot}" },
         "kind": "json",
         "pointer": ""
       }
     }
   }
   ```

   ```bash
   devecocli d2a mcp configure --project ./MyApp --file ./bindings.json
   devecocli d2a mcp sources --project ./MyApp --output json
   ```

   配置保存在选定数据目录的 `source-services.json`，不自动覆盖已有文件。已有文件需在保留其余条目的前提下编辑补充，不删除重建。

3. **传输与身份验证。** 支持 stdio 和 Streamable HTTP。HTTP transport 格式为 `{ "type": "http", "url": "https://...", "headerEnv": { "Authorization": "MCP_AUTHORIZATION" } }`。env/headerEnv 的值是环境变量名，不是密钥；运行时从环境读取实际值。
4. **工具参数与响应。** arguments 支持 `${url}`、临时 `${workspaceRoot}`、链接中的 `${fileKey}`/`${nodeId}`，资源导出另支持 `${imageId}`/`${resourceName}`；其余参数显式填写。结果优先取 structuredContent，否则拼接 text；pointer 为 JSON Pointer。kind=json 保存选定 JSON，kind=text 保存选定字符串，kind=file 读取服务在 workspaceRoot 内写入的文件，适用于 Figma JSX。
5. **截图与资源。** screenshot/componentScreenshot 可用 kind=file 返回 workspaceRoot 内 PNG 路径，或 kind=image 返回单个 MCP PNG image block。assetsDirectory 是 workspaceRoot 内资源目录的相对路径；HTTP 服务不能写本地临时目录时，快照用 json/text、PNG 用 image 返回。imageExport 是逐图导出绑定，componentRecognition 是只接收识别图像及要求、产生识别文件的网关，完整契约见[专用 Skill 接入约定](../packages/design2arkts-engine/resources/skill/references/cli-integration.md)。
6. **倍率与目标。** screenshotScale 可为 1/2；有通用截图绑定时，默认 Pixso 为 1、Figma 为 2。componentScreenshot 固定为 1x。两张图必须来自同一目标节点，不能通过缩放文件或改倍率标签补造第二张图。
7. **`mcp sources` 与真实验证。** sources 只列配置名称、来源、传输和已绑定工具，不输出身份验证值，也不测试连通性。多个同来源快照服务时，用 resolve 的 mcp 选择，或在项目 config.json 的 mcpServices 中指定默认。保存配置后，仍需真实 resolve 验证；返回 runId 只说明输入已保存，后面仍要检查生成及资源。来源异常、缺失字段、路径越界会失败，不回退为空快照；调用超时 60 秒，连接与临时目录按调用结束清理。现有协议夹具覆盖不能替代真实 Pixso/Anchor 服务联调。

## 获取输入与导出页面

1. **`configure`：可选的项目默认值。** `--source pixso|figma|lanhu|mastergo` 默认 pixso，`--variant fast|full` 默认 fast，可传 module 作为 targetModule。第一次创建 config.json，不覆盖已有配置，不获取设计或创建 run。
1. **`configure`：可选的项目默认值。** `--source pixso|figma|lanhu|mastergo|others-html|others-visual` 默认 pixso，`--variant fast|full` 默认 fast，可传 module 作为 targetModule。第一次创建 config.json，不覆盖已有配置，不获取设计或创建 run。

   ```bash
   devecocli d2a configure --project ./MyApp --source pixso --variant fast --module entry
   ```

2. **`run create`：需要先准备材料时分配空 run。** 可传 source/variant，优先级为显式参数、项目默认值、pixso/fast。返回 UUID runId、runDirectory 和 run.json；只分配产物存储，不管理 Skill 阶段。独立工具也可以直接让 resolve 创建 run。
3. **`resolve`：保存本地输入或按链接获取。** 必须 source，input/url 必须二选一。可传 run 填充尚未保存输入的目录；variant 必须与已有 run 一致。本地附件使用 screenshot、screenshot-scale、component-screenshot、assets；URL 路径不能混用这些本地附件参数。

   ```bash
   devecocli d2a resolve --project ./MyApp --source pixso --input ./page.dsl.json --screenshot ./reference.png --assets ./images --output json
   devecocli d2a resolve --project ./MyApp --source figma --input ./page.jsx --screenshot ./reference-2x.png --screenshot-scale 2 --component-screenshot ./components-1x.png --assets ./images --output json
   devecocli d2a resolve --project ./MyApp --source pixso --url <设计链接> --mcp pixso-local --output json
   ```

   以上是不同输入方式，分别产生自己的 run；后续使用实际返回的 runId。原始快照和附件保存后不能覆盖。Pixso 快照为 source/page.dsl.json，Figma 新快照在 source/figma/；Figma JSX 只供只读分析，不执行。Figma Full 及旧版分阶段 Fast 阶段要求独立 2x 参考图和 1x 组件识别图，工具保存成功不能替代阶段材料验收。

    `others-html` 与 `others-visual` 没有 `resolve` 通道：完整流程的阶段 1 直接把设计输入发布到 run 目录 —— HTML 冻结为 `source/html/**/input.html` 并产出 `stage1/layout-facts.json` 与 `source/html/reference/`，截图保存为 `source/visual/screenshot.png` 并产出 `stage1/visual-probe.json`，两者都由 `inputs-manifest.json` 记录路径与 SHA-256。`export arkts-page --input`、`resources prepare`、`import page`、`inspect`、`verify`、`report`、`score` 读取该记录；阶段 1 未完成时这些命令会明确提示缺少设计输入，而不是回退为空快照。

4. **`export arkts-page`：Pixso 确定性生成。** 必须 run/page-name，可传预期 source；校验快照及 Engine 后生成 `.ets`、imageIds.json、raw.json、result.json、page.json。raw 是当前 Engine 的中间产物，尚未确认为稳定的对外 ArkUI IR。

   ```bash
   devecocli d2a export arkts-page --project ./MyApp --run <runId> --page-name DetailPage --output json
   ```

5. **`export arkts-page --input ... --image-ids ...`：接收 Agent 产物。** 两项文件参数须成对提供；imageIds 是资源名的 JSON 数组。Figma 由 Agent 分析 JSX、识别证据和资源后编写 ETS；`others-html` / `others-visual` 由 Agent 按布局事实与视觉规格实现页面后同样走此路径。工具校验结构名、资源声明与文件一致性，不表示编译或视觉已通过。

   ```bash
   devecocli d2a export arkts-page --project ./MyApp --run <runId> --page-name DetailPage --input ./DetailPage.ets --image-ids ./imageIds.json --output json
   ```

6. **`resources prepare`：准备真实 PNG。** 必须 run/page-name；assets 默认使用快照附件中的资源，可提供 JSON/CSV/Markdown mapping，映射路径相对资源目录。也可通过显式 imageExport 绑定逐图 fetch。资源缺失或对应有歧义时阻塞，不使用占位图或模糊匹配。

   ```bash
   devecocli d2a resources prepare --project ./MyApp --run <runId> --page-name DetailPage --assets ./images --mapping ./mapping.json --output json
   devecocli d2a resources prepare --project ./MyApp --run <runId> --page-name DetailPage --fetch --url <设计链接> --mcp pixso-local --output json
   ```

7. **输入与命名限制。** 原始输入最大 50 MiB；单个附件/PNG 最大 10 MiB，附件总计最大 50 MiB、最多 1000 个。页面名大写开头、Page 结尾，仅 ASCII 字母/数字/下划线，最多 100 字符。导出目录已有时拒绝覆盖。读取材料校验归属、真实路径和 SHA-256，哈希一致不证明设计真实性、编译或视觉正确。

## 独立能力子命令

### 前端测试与报告

1. 运行 `devecocli d2a frontend-test --output json`，读取 `instructionPath`。独立测试无需已有设计 run。按 `planTemplatePath` 在本轮测试目录保存 `test-plan.json`，写明场景、前置条件和预期结果。
2. 首次构建或执行场景前，运行 `devecocli d2a frontend-test start --project <工程> --test-dir <测试目录> --output json`。测试属于当前批次时加 `--batch <批次ID>`。执行用例时按 `runtimeCommands.event` 记录实际起止，按 `resultsTemplatePath` 保存结果和证据。
3. 评估视觉时，先运行 `prepareVisualsScriptPath`，将返回的 `resultsPath` 交给 `visualEvaluationScriptPath`。核对整页、组件及同级排列和间距，记录原始分数与未覆盖项。视觉评分需要 Pillow。
4. 运行 `runtimeCommands.status`，按 `remainingWork` 补验并如实记录失败或阻塞。默认简要汇报。用户要求报告时，用 Python 3.9+ 执行 `reportScriptPath` 生成 HTML 和 Markdown，再核对状态。

### 准备独立执行材料

运行下列四个子命令时加 `--output json`。返回 `status=ready-for-agent` 后，读取 `instructionPath` 和 `integrationPath`，核对 `inputs` 与 `options`，在 `workDirectory` 中执行对应任务。调用记录见 `invocationPath`。

直接输入模式无需 resolve、来源 MCP 或 Controller。文件路径相对当前工作目录，`--project` 指定目标工程；方案设计也接受普通背景目录。入口在选定数据目录的 `capabilities/<command>/<UUID>/` 保存输入副本和调用记录，不创建 run，不安装 Skill。参考图支持 PNG/JPEG/WebP，由 Agent 实际打开分析。

```bash
# 一张参考图 + 已实现页面：构建、截图、评分、修复并复评
devecocli d2a scoring-workflow --project ./MyApp --page ./MyApp/entry/src/main/ets/pages/DetailPage.ets --reference ./design.png --route pages/DetailPage --output json
# 任意已有 ArkUI 页面或组件
devecocli d2a arkui2hds --project ./MyApp --page ./MyApp/entry/src/main/ets/pages/DetailPage.ets --output json
# React/JSX + 参考图 + 需求
devecocli d2a react-to-arkui --project ./MyApp --input ./page.jsx --reference ./design.png --requirements ./requirements.md --page-name DetailPage --output json
# 设计图或代码/设计文本 + 需求，生成方案
devecocli d2a solution-design --project ./MyApp --reference ./design.png --requirements ./requirements.md --output json
devecocli d2a solution-design --project ./MyApp --input ./Page.ets --requirements ./requirements.md --output json
```

直接模式返回 `inputMode=direct`、输入副本及 SHA-256、工作目录和指引。HDS/视觉校准还返回 `targetPage.writePolicy`：普通页面由 Agent 在审阅差异、重验当前基线后修改；D2A 受管页面自动关联原 run，仍走页面/资源修订、dry-run 和 apply。归属不明、历史损坏、原流程未完成或受管页面已被直接修改时拒绝准备。命令不修改目标页面，不能把准备成功当作校准完成；普通页面的写入由 Agent 执行，并非 CLI 通用写入事务。

`--run` 与 `--page/--input/--reference` 互斥。以下为 **run 兼容用法**：需要已保存输入的 `--run` 和 `--page-name`，已有完整流程的 run 必须完成；直接输入是独立使用能力的默认方式。

1. **`solution-design`：页面方案设计。** 仅提供页面模板，不提供通用模块、网络、存储、多媒体或设备能力方案模板。 从 Pixso/Figma/蓝湖/MasterGo 输入和需求生成页面技术方案。必需 `--requirements <UTF-8文本文件>`，可选 `--module <已有模块名>`。Figma 需要同节点 1x 组件识别图和 2x 参考图。Agent 完成实际设计分析，把 `design-doc.md` 写入本次工作目录；此能力不写页面或工程配置。

   ```bash
   devecocli d2a solution-design --project ./MyApp --run <runId> --page-name DetailPage --requirements ./requirements.md --output json
   ```

2. **`react-to-arkui`：Figma JSX 转 ArkUI。** 仅接受 Figma run，要求保存真实 JSX、1x 识别图和 2x 参考图。必需 `--requirements <UTF-8文本文件>`，可选 `--module <已有模块名>`。Agent 完成分析、方案设计和代码生成；已有同名导出时拒绝覆盖，需选择新页面名。工程接入仍使用 export/resources/import 和真实检查。

   ```bash
   devecocli d2a react-to-arkui --project ./MyApp --run <runId> --page-name DetailPage --requirements ./requirements.md --module entry --output json
   ```

3. **`arkui2hds`：已导入页面的 HDS 迁移。** `--page-name` 必须属于该 run 的成功导入记录。入口校验当前页面、资源和成功代码修订；Agent 在工作副本中完成 HDS 迁移，使用页面修订候选、dry-run 和 apply 写回原页面，不直接覆盖工程 ETS。

   ```bash
   devecocli d2a arkui2hds --project ./MyApp --run <runId> --page-name DetailPage --output json
   ```

4. **`scoring-workflow`：多轮视觉校准。** 要求已导入页面、run 中唯一的通用参考截图，以及 `--route <目标路由或页面进入说明>`。可选 `--device <名称或序列号>`、`--max-rounds <1到2>`（默认 2）、`--score-threshold <0到100>`（默认 80）。Agent 实际打开页面、截图、评分、修复、部署和重新比较；需要设备与可用图像工具。现有 `score` 仍只执行一轮图片计算，两者职责不同。

   ```bash
   devecocli d2a scoring-workflow --project ./MyApp --run <runId> --page-name DetailPage --route pages/DetailPage --device <设备> --max-rounds 2 --output json
   ```

需求文件相对路径以命令当前工作目录解析，最多 1 MiB；命令保存本次需求副本。使用 run 时，四个入口的产物目录为 `<runDirectory>/capabilities/<子命令>/<UUID>/`。Full 或旧版分阶段 Fast 中调用独立能力后，仍须按当前阶段提交结果。

后续工具继续使用原 runId、项目路径和返回的 `options.directory`。工程页面和图片的修改仍须候选、计划审阅及授权范围内 apply，并读取最终 verify 结果。完整性一致不代表编译、运行或视觉验证通过。

## 审阅计划与写入项目

在 `build-profile.json5` 中选择唯一注册的 `entry`、`feature` 或 `shared`（HSP）模块。`srcPath` 可以指向工程外目录。导入路径及其祖先须避开符号链接。模块配置或目标变化后重新运行 dry-run。

从管理该模块导入历史的 App 执行 dry-run 和 apply，升级后首次导入也使用原 App。导入失败时保留 `src/main/.d2a-import-owner.json`，按原 App 的历史核对目标文件后重试。核对工程外模块的 build/run 产物时，以模块自己的 `build` 目录为准。

初次导入默认写入模块 `src/main/ets/pages`。如需其他子目录，在 dry-run 时传 `--target-dir components/truelove`，仅使用 `src/main/ets` 下的规范相对路径。后续导入和修订沿用原目录，apply 直接使用计划。

1. **`import page --dry-run`：生成计划和 diff，不写项目页面。** 必须 run，目标 module 也可来自 config.targetModule；有多份导出时用 page-name 选择。返回实际 planPath 及差异文件，必须审阅这些产物。

   ```bash
   devecocli d2a import page --project ./MyApp --run <runId> --dry-run --module entry --page-name DetailPage --output json
   ```

2. **`import page --apply`：显式应用已审阅计划。** 必须 run/plan；dry-run 与 apply 互斥，apply 不能重新传 module/page-name/resource-revision/page-revision。按用户已有授权范围执行，Skill 原有确认点仍需满足，工具不替代用户确认。

   ```bash
   devecocli d2a import page --project ./MyApp --run <runId> --apply --plan <planPath> --output json
   ```

3. **过期和冲突保护。** apply 重新校验输入、导出、资源、run/项目/模块归属、目标基线和预期计划，拒绝编辑过或过期计划。路径及符号链接检查仍有效；同一 run 的其余页面也受保护。文件冲突按实际身份判断，大小写别名和硬链接不能绕过；相同图片字节的合法共享仍允许。不能改写计划、哈希、历史或锁来强行继续。
4. **历史保护。** 无论 directory 选择哪个名称，均合并检查 design2arkts/d2a/design2arkui 三目录下的 import-history、旧 run-index 及 Full/Fast Skill 路由索引。损坏或符号链接记录会阻止导入，缺少 import-history 也不跳过其余历史；仅向选定目录登记本次导入，不移动或改写其余目录记录。项目数据目录及祖先的符号链接会阻止配置、来源、私有注册和 run 写入。
5. **导入失败或中断后恢复。** 在原 App 对照计划、目标页面、资源和导入历史，保留其他进程的修改，然后重新生成并审阅计划。导入成功后验证失败时，按下文的页面或资源修订流程处理。继续按 Skill 接入 Index 和业务路由，执行检查、构建、运行和截图比对。

6. **导入后修正图片。** `resources prepare --revise` 要求同一 run 已导入此页面且资源仍与成功导入记录一致；保留原 imageIds，暂存目录须包含全部对应 PNG，支持原 assets/mapping 或 fetch/url/mcp 参数。返回 resourceRevision UUID，新版本保存在 `resource-revisions/<PageName>/<UUID>/`，不覆盖已有 source、exports、resources 和修订版本。再用 `import page --dry-run --resource-revision <UUID>` 为原模块/页面生成只包含图片的计划，按原 apply 命令应用；不覆盖项目 ETS，也不替页面后续改动重写哈希。可连续修订，基于旧版本的候选会失效，共享图片及另一数据目录的历史保护仍有效。若工程图片已被直接覆盖，操作拒绝继续；保留证据并处理真实阻塞，不能手改历史把它变成成功导入。

   ```bash
   devecocli d2a resources prepare --project ./MyApp --run <runId> --page-name DetailPage --assets ./corrected-images --revise --output json
   devecocli d2a import page --project ./MyApp --run <runId> --dry-run --module entry --page-name DetailPage --resource-revision <返回的UUID> --output json
   devecocli d2a import page --project ./MyApp --run <runId> --apply --plan <返回的planPath> --output json
   devecocli d2a verify --project ./MyApp --run <runId> --output json
   ```

   修正后继续实际构建、部署和截图核对；最后一次修正后和最终汇报前必须读取 verify 的实际检查项与报告路径。完整性失败不能报告完整通过；未执行的编译、运行或视觉检查不因一致性通过而算通过。Agent 的操作细节见[专用 Skill 资源修订](../packages/design2arkts-engine/resources/skill/references/resource-revisions.md)。

7. **导入后补全交互或修正代码。** 在 run 工作副本中修改 ETS，使用 `export arkts-page --revise --input <ETS> --image-ids <JSON数组文件>` 保存不可覆盖的代码候选，返回 pageRevision。再用 `import page --dry-run --page-revision <UUID>` 为原页面/模块生成仅写 ETS 的计划，审阅后按同一 apply 命令写入。候选校验输入、原导出、成功记录及实际工程文件；只更新 ETS 哈希和代码指针，保留图片版本、旧导出和候选。原图片名称集合必须不变，不能与 resource-revision 混用。直接改过工程页面或图片时拒绝继续，不补记哈希；成功后再次修改须生成新候选。普通重导入和 verify 跟随成功版本。具体步骤和 Pixso 图片名称约定见[专用 Skill 页面代码修订](../packages/design2arkts-engine/resources/skill/references/page-revisions.md)。

   ```bash
   devecocli d2a export arkts-page --project ./MyApp --run <runId> --page-name DetailPage --input ./staged/DetailPage.ets --image-ids ./staged/media-names.json --revise --output json
   devecocli d2a import page --project ./MyApp --run <runId> --module entry --page-name DetailPage --dry-run --page-revision <返回的UUID> --output json
   devecocli d2a import page --project ./MyApp --run <runId> --apply --plan <返回的planPath> --output json
   devecocli d2a verify --project ./MyApp --run <runId> --output json
   ```

## 检查、识别、预览与评分

1. **`doctor`。** 只读基础环境检查，失败时返回检查项并以非零状态退出；检查范围见本文开头，不创建 run。
2. **`inspect --run <id> [--section ...]`。** section 为 all/input/assets/layout/risks/fallbacks，默认 all。校验并汇总输入、附件和资源线索；Pixso 有节点及边界摘要，Figma 布局未分析，语义/视觉风险及降级仍需 Agent。未分析、未评估不是通过。
3. **`recognize --run <id> --requirements <文本文件>`：可选外部识别服务。** 完整 Skill 默认由宿主 Agent 看图识别，不要求额外模型配置，详见 [宿主视觉识别](../packages/design2arkts-engine/resources/skill/references/host-vision.md)。此命令只上传保存的 Figma 1x 识别图和要求，不上传 JSX。mcp 选择 componentRecognition 网关，model-config 选择兼容视觉模型配置，两者互斥。保存识别证据与收据，不确认用户需求或推进阶段。实际通道、模型和身份验证必须可用，配置格式及证据复用规则见[Skill 接入约定](../packages/design2arkts-engine/resources/skill/references/cli-integration.md)。

   ```bash
   devecocli d2a recognize --project ./MyApp --run <runId> --requirements ./recognition-focus.txt --mcp <网关名> --output json
   ```

4. **`preview --run <id> --mode device`。** 保存当前设备画面，不构建、不部署、不导航、不评分。先启动应用并进入正确页面；device 接受名称或序列号，多设备时必须选择。

   ```bash
   devecocli d2a preview --project ./MyApp --run <runId> --mode device --device <名称或序列号> --output json
   ```

5. **`score --run <id> --candidate <PNG> --round <正整数>`。** run 中须有且仅有一张通用参考截图。使用固定脚本执行一轮参考图与候选图比较，保存 scoring/round-N 中的结果、图片和收据；已有轮次拒绝覆盖。候选图必须在本 run 内，相对路径以 run 为基准；解释器依次探测 python3、python、py 并选用第一个 Python 3，也可用 `--python` 指定，需要 Pillow。阈值、轮数、校准、修改重试和最终验证由 Skill 决定，工具不会自动迭代。

   单独验收按钮或评论面板时，先在参考图和实际截图中核实组件边界，再按[组件区域校验](../packages/design2arkts-engine/resources/skill/references/capabilities/hmos-d2a-ui-reconstruction-score/references/component-scoring.md)向 Python 脚本传入 `--regions <JSON>`。分别检查组件外观、页面坐标和尺寸，整页另行验收。`--regions` 仅适用于脚本。

   ```bash
   devecocli d2a score --project ./MyApp --run <runId> --candidate previews/<预览ID>/device.png --round 1 --output json
   ```

6. **`verify --run <id>`。** 默认只校验输入、附件、导出、资源和已导入文件的一致性。可传 page-name 选择页面；checks 显式请求 arkts/lint/build/run/visual，module 用于 build/run，device 用于 run。CLI host 复用现有命令并记录退出码、stdout/stderr；没有导入 ETS 时项目检查记为 not-run，visual 仍要求 Agent 实际比较。读取每项结果及 passed/failed/partial，未执行项不能记为通过。

   ```bash
   devecocli d2a verify --project ./MyApp --run <runId> --checks arkts,lint,build,run --module entry --device <设备> --output json
   ```

7. **`report --run <id>`。** 保存当前完整性验证和 inspect 报告，不构建运行，不重放以前的项目检查；报告不是整个 Skill 完成证明。doctor/verify/report 的业务 ok=false 时，CLI 输出结果后以非零状态退出。

   ```bash
   devecocli d2a report --project ./MyApp --run <runId> --output json
   ```

## 项目私有 Skill

1. **`register --skill <目录>`。** replace/before/after 必须且只能选一个。replace 目标为 hmos-design2arkts 或 hmos-d2a；before/after 目标为 resolve/export/preview/inspect/import，不是任意阶段编号。CLI 复制并登记私有 Skill，不执行私有脚本或覆盖 Agent 全局 Skill。

   ```bash
   devecocli d2a register --project ./MyApp --skill ./private-skill --before export --output json
   ```

2. **`registry`。** 读取并校验项目私有登记的路径和文件哈希，未登记返回空列表。Agent 根据登记加载替代入口或在工具边界执行插入 Skill；私有指令不扩大授权，也不能绕过导入保护。

   ```bash
   devecocli d2a registry --project ./MyApp --output json
   ```

## 当前限制与恢复

1. Figma 没有确定性 codegen，必须保留 Agent 的分析和实现步骤；共用来源配置流程不等于共用生成器。`others-html` / `others-visual` 同样没有确定性 codegen，也没有 `resolve` 通道：输入由阶段 1 的取证脚本/复制发布，下游命令读取 `inputs-manifest.json`。
2. 当前提供 ArkTS 页面导出与设备截图。评分 HTML 报告仅用于图片比较。
3. 工具记录的一致性、设备当前截图、实际编译和视觉验收分别提供不同证据。缺少环境或材料时如实说明未验证，不能补写成功报告、空快照或占位资源。
4. 恢复 Full 或旧版分阶段 Fast 时，运行 `devecocli d2a workflow --variant full --output json`，使用返回的 `controllerPath` 查询原阶段并继续。用 `devecocli d2a stage-complete` 提交结果。指令版本变化时，按[Skill 接入约定](../packages/design2arkts-engine/resources/skill/references/cli-integration.md)核对版本和原证据，再执行迁移。重新开始完整流程时分配新 run，保留已有记录。
5. `export arkts-page` 或 `inspect` 报引擎校验和错误时，运行 `devecocli d2a doctor` 检查 CLI 安装，恢复完整安装后重试。

## 开发指引与文档查证

首次生成或修改 `.ets` 前加载 `hmos-arkui-develop-skill`。按[编码指引](../packages/design2arkts-engine/resources/skill/references/code-guidelines.md)实现并检查当前页面。遇到 API、参数或版本疑点时，用 `devecocli docs search` 查找文档，再用 `devecocli docs read` 读取正文并核对目标 SDK。

## 测试效率与收尾

同一候选集中部署、检查和修复。按既有授权使用 Mock，单列生产协议待验证项。固定最终候选后，保留与该版本对应的评分、回归证据和评审结果，完成复核再清理环境。见 [测试执行与收尾](../packages/design2arkts-engine/resources/skill/references/verification-execution.md)。

新 Full run 在阶段 1 将测试模式写入 `requirement-clarification.json.frontendTesting.mode`，默认为 `test-only`。质量阶段准备用例，校准阶段执行场景测试，总结阶段简要汇报。`test-and-report` 同时交付 HTML 和 Markdown，`skip` 标明未执行的场景。恢复旧版分阶段 Fast 时沿用原测试安排。
4. Controller 使用 `d2a workflow` 返回的 `controllerPath`（或显式安装的 scripts/workflow.mjs）；workflow 只定位指引，不提供 init/status/stage-start/stage-complete/confirm/capability/build 子命令。既有 CLI 流程状态不自动迁移；既有输入以工具校验结果为准，完整新流程分配新 run 并保留既有记录。Controller 指令摘要变更也可能要求新 run，不改写既有状态或 Gate 绕过检查。原阶段操作及恢复规则见[Skill 接入约定](../packages/design2arkts-engine/resources/skill/references/cli-integration.md)。
5. `packages/design2arkts-engine/pixso-arkts.mjs` 是压缩形态的引擎产物（esbuild `--minify` 生成，单行长代码，在 diff 中按 generated 文件折叠），入口只有 `pixsoToArkTs` 与 `pixsoToRawNewRoot`。更新引擎需整文件替换，并同步更新同目录 `package.json` 的 `checksums`；`d2a export arkts-page` 与 `d2a inspect` 每次执行前校验该校验和，不匹配即拒绝运行。不就地编辑该文件。
6. `others-html` / `others-visual` 的 Controller 证据校验是首版：阶段 1–4 的基础产物（清单、布局事实/取样、视觉规格、生成页与构建报告、质量审计）会被校验，但时间戳因果、视觉校准完整性、实现保真复算和文本清单逐条溯源尚未移植；**视觉校准强度与 Figma 相同**，候选/参考/分数一致性由 Agent 自检。另外保留了比 Figma 严的总结 ledger、阶段 2 页面/注册接线、引用帧与 run-index 完整性检查，它们属于数据完整性与“防跳过必需能力”，不是宽严取舍。`others-html` 阶段 1 的浏览器取证需要宿主显式传 `--playwright <目录>` 并取得用户信任确认（`--trusted`），缺失时按 `dependency_unavailable` 阻塞。
