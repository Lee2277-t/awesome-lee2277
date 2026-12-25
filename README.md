# awesome-lee2277

一个人做的一堆工具。大致分两类：**给 AI agent 用的插件**，和**给会计/审计日常用的离线小工具**。

全部本地运行，绝大多数不联网、不上传数据。所有自有仓库统一 [MIT](LICENSE)；fork 的 awesome-dsh-plugin 为 CC0；第三方内容以各仓库的声明为准。

> Tools I actually use. Mostly two kinds: plugins that give an AI agent new abilities, and offline single-file utilities for accounting/audit work. Everything runs locally; most never touch the network.

---

> **会计/审计专业的同学**：看下面「审计工具包」那一节。六个工具都是双击运行，
> 不用装 Python、不用登录、不会把客户数据传到任何地方。实习前一天装上就够用。
>
> **第一次用，先看这个**：**[审计实习第一天：6 个离线工具 30 分钟上手](docs/audit-toolbox-30min.md)**
> ——按真实工作顺序（抽凭 → 截止 → 勾稽 → 底稿 → 函证 → 对账）写，每个工具只说「什么时候用、准备什么文件、三步怎么点、出来什么」。
>
> **不想下载？** 直接在这儿试：**<https://lee2277-t.github.io/awesome-lee2277/>**
> （同一份代码，纯前端，表格只在浏览器里读）

## 先试这三个项目

| 你想做什么 | 可以先打开什么 |
|---|---|
| 在 Power BI Desktop 查看 Agent 生成的报表 | [PBIP Forge 销售仪表板示例](https://github.com/Lee2277-t/pbip-forge/releases/tag/demo-v1) |
| 在 DaVinci Resolve 导入 Agent 生成的时间线 | [resolve 时间线示例](https://github.com/Lee2277-t/resolve/releases/tag/demo-v1) |
| 用虚构账表试一遍应收应付核对 | [双边对账工具的示例步骤](https://github.com/Lee2277-t/audit-reconciliation-desk#用示例账表试一次) |

## 全宿主 MCP 工具与 DeepSeek Harness 插件

10 个插件/工具仓库已**全部**适配通用 stdio MCP（可直接接入 Antigravity / Claude Code / Codex / Cursor / OpenCode / Windsurf / Cline / DSH）；9 个原无星 `dsh-*` 仓库已去掉前缀并保留原 npm 包名与 GitHub 301 重定向，有星的 `dsh-ocr-light`（⭐2）保留原名。

| 仓库 | 解决什么问题 |
|---|---|
| [skill-index v1.7.0](https://github.com/Lee2277-t/skill-index) | **全宿主 MCP / JS 引擎**：技能多到塞不进系统提示时，用关键词检索本机技能库，先给约 300 token 摘要，确定要用才读全文 |
| [repo-audit v1.2.0](https://github.com/Lee2277-t/repo-audit) | **全宿主 MCP / CLI / pre-commit**：项目公开前体检，凭据特征、高熵候选、本机路径、基线与 SARIF 2.1.0 |
| [miniapp-audit v1.2.0](https://github.com/Lee2277-t/miniapp-audit) | **全宿主 MCP**：微信小程序提审前自查，隐私接口、`requiredPrivateInfos` 缺项、静默失败点、包体积 |
| [zip-verify v1.1.0](https://github.com/Lee2277-t/zip-verify) | **全宿主 MCP / JS 库**：交付包真能原样还原吗：逐条目 CRC 校验、与源目录逐文件对账、中文名编码风险 |
| [aigc-label v1.5.0](https://github.com/Lee2277-t/aigc-label) | **全宿主 MCP / CLI / Action**：给 docx/xlsx/pptx 写入、查验 AIGC 隐式标识（`docProps/custom.xml`）并做 17 项体检 |
| [font-subset v1.1.0](https://github.com/Lee2277-t/font-subset) | **全宿主 MCP / JS 库**：按页面实际用到的字裁剪字体；零依赖直读 `cmap` 报缺字 |
| [resolve v0.3.0](https://github.com/Lee2277-t/resolve) | **全宿主 MCP / JS 库**：用一份声明式剪辑清单生成可导入 DaVinci Resolve 的 `.fcpxml`（含 Studio/免费版桥接） |
| [pbip-forge](https://github.com/Lee2277-t/pbip-forge) | 直接生成完整的 Power BI 工程（`.pbip`）：TMDL 模型、DAX 度量、PBIR 页面 |

前六个已提交到 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 目录，通过审核即可在目录里搜到。

## 审计工具包

**六件工具，一个入口：<https://lee2277-t.github.io/awesome-lee2277/>**

**没头绪就先读这份：[审计实习第一天：6 个离线工具 30 分钟上手](docs/audit-toolbox-30min.md)**
—— 按真实工作顺序（抽凭 → 截止 → 勾稽 → 底稿 → 函证 → 对账）排的 30 分钟路线，每个工具写清「什么时候用、准备什么文件、三步怎么点、输出什么、容易踩的坑」，还带 6 张真操作 GIF。

审计实习最费时间的六件事，各有一个工具。在线试用，或下载 ZIP 双击打开；不装软件、不联网、客户数据不出本机。

| 工具 | 场景 | 在线试用 | 下载 |
|---|---|---|---|
| [底稿填充助手 v0.9.2](https://github.com/Lee2277-t/workpaper-filler/releases/latest) | 序时账按客户汇总，填进底稿明细表，**公式一行不动**；填之前先告诉你填第几行到第几行（支持 `/excel/fill-batch` 批量保真） | [试用](https://lee2277-t.github.io/workpaper-filler/) | [ZIP](https://github.com/Lee2277-t/workpaper-filler/releases/latest) |
| [勾稽助手](https://github.com/Lee2277-t/gouji-reconciler) | 明细表 → 科目余额表 → 试算表三级勾稽，差异、未映射科目、单边项目逐项列出 | [试用](https://lee2277-t.github.io/gouji-reconciler/) | [ZIP](https://github.com/Lee2277-t/gouji-reconciler/releases/latest) |
| [抽凭助手](https://github.com/Lee2277-t/vouching-sampler) | 认表、抽样、生成抽凭表、回录评估，一条流水线 | [试用](https://lee2277-t.github.io/vouching-sampler/) | [ZIP](https://github.com/Lee2277-t/vouching-sampler/releases/latest) |
| [截止测试助手](https://github.com/Lee2277-t/cutoff-tester) | 按资产负债表日切分单据流水，生成截止测试底稿 | [试用](https://lee2277-t.github.io/cutoff-tester/) | [ZIP](https://github.com/Lee2277-t/cutoff-tester/releases/latest) |
| [函证助手](https://github.com/Lee2277-t/confirmation-letter) | 从往来余额表生成函证控制表和询证函 | [试用](https://lee2277-t.github.io/confirmation-letter/) | [ZIP](https://github.com/Lee2277-t/confirmation-letter/releases/latest) |
| [双边对账工具](https://github.com/Lee2277-t/audit-reconciliation-desk) | 应收、应付逐家核对净额；容差核销、差异分析、导出底稿 | [试用](https://lee2277-t.github.io/audit-reconciliation-desk/) | [桌面版](https://github.com/Lee2277-t/audit-reconciliation-desk/releases/tag/v1.0.1) |

**一次下齐**：[审计工具包 v1.2（audit-toolbox-v1.2.zip）](https://github.com/Lee2277-t/awesome-lee2277/releases/tag/v1.2-toolbox)
——6 个工具（含 `workpaper-filler v0.9.2`）+ 离线启动页 + 各工具示例数据 + 一页使用说明，解压双击 `index.html` 即用，断网也能跑。

**全宿主 MCP 一键配置**：<https://lee2277-t.github.io/awesome-lee2277/mcp-config.html>（勾选 12 个 MCP 工具，生成 Antigravity / Claude Code / Cursor / Windsurf / OpenCode / Codex 配置）

![底稿填充助手](docs/workpaper.png)

<sub>底稿填充助手：认不准版式就让你自己填行号，不会把客户写进账龄表。</sub>

<details>
<summary><b>另外五个工具的界面（点开看）</b></summary>

**勾稽助手** — 科目余额表 → 试算表，逐项对账
![勾稽助手](docs/gouji.png)

**抽凭助手** — 认表 → 抽样 → 抽凭表
![抽凭助手](docs/vouching.png)

**截止测试助手** — 按资产负债表日切分单据
![截止测试助手](docs/cutoff.png)

**函证助手** — 往来余额 → 函证控制表
![函证助手](docs/letter.png)

**双边对账工具** — 应收、应付逐家核对净额
![双边对账工具](docs/desk.png)

</details>

## 其他审计/财务工具

| 仓库 | 解决什么问题 | 下载 |
|---|---|---|
| [credit-doc-field-review](https://github.com/Lee2277-t/credit-doc-field-review) | 抽取信贷资料里的字段，点字段能定位回原文，逐项确认后导出结果表 | [ZIP](https://github.com/Lee2277-t/credit-doc-field-review/releases/latest) |

## 文档、翻译与媒体

| 仓库 | 解决什么问题 |
|---|---|
| [pdf-page-tools](https://github.com/Lee2277-t/pdf-page-tools) | 按页、章节、页码范围或关键词拆分 PDF / Word / PPT |
| [document-translator](https://github.com/Lee2277-t/document-translator) | Windows 桌面文档翻译，支持双语输出、扫描件 OCR、本地离线翻译 |
| [jingyin-watermark-remover](https://github.com/Lee2277-t/jingyin-watermark-remover) | 本机批量去除图片与视频水印，三种修复引擎，视频逐帧修复与动态跟踪 |
| [mediakit](https://github.com/Lee2277-t/mediakit) | 给 agent 用的媒体命令行 + MCP 服务：看视频、分析音乐、字幕、配音、卡点剪辑 |
| [material-indexer](https://github.com/Lee2277-t/material-indexer) | 本地媒体编目：离线检索、预览与归档输出，给 Codex / DSH NEXT 用 |

## 系统与发布

| 仓库 | 解决什么问题 |
|---|---|
| [win-cache-relocator](https://github.com/Lee2277-t/win-cache-relocator) | 把 C 盘上会一直长回来的缓存目录搬到别的盘，原路径留 Junction，复制前逐字节校验，可一键撤销 |
| [github-publish-playbook](https://github.com/Lee2277-t/github-publish-playbook) | 从本地到 GitHub Release 的完整手册：隐私清洗、命令速查、排错 |
| [agent-handoff-relay](https://github.com/Lee2277-t/agent-handoff-relay) | 中断的工作如何续接：接力包 + Windows x64 便携版 |

## 技能与索引

| 仓库 | 说明 |
|---|---|
| [agent-skills](https://github.com/Lee2277-t/agent-skills) | 35 个 agent 技能（含少量整理自 MIT/Apache 上游），每个都写明**什么时候不该用** |
| [skill-hub](https://github.com/Lee2277-t/skill-hub) | 把散落各处的技能收拢成一份可检索索引，写进 `AGENTS.md` 让 DSH / Codex / Claude 自动看见 |
| [skill-library](https://github.com/Lee2277-t/skill-library) | 本机技能库本体：106 个技能目录、14 个分类，可路径读取 |

技能库本身也已公开：[skill-library](https://github.com/Lee2277-t/skill-library)（106 个技能目录、14 个分类，合集子技能算上共 180 个 `SKILL.md`）；按需检索见 `skill-index`。

## 其他

| 仓库 | 说明 |
|---|---|
| [kurumi-ysm](https://github.com/Lee2277-t/kurumi-ysm) | 福贺久留美的 Minecraft YSM 自定义模型，10 表情 / 10 动作 / 26 动画 |
| [zjgsu-campus](https://github.com/Lee2277-t/zjgsu-campus) | 浙江工商大学校园服务小程序（纪念归档，云环境已停用） |

---

## 怎么用

**DSH 插件**：在 Harness 里执行

```bash
dsh plugin add <仓库地址>
```

或用内置的插件面板安装。装完工具会出现在工具列表里。

**离线工具**：进仓库，`README` 第一段就写了怎么打开——多数是双击一个 HTML 文件。

## 关于

这些工具都是先有具体问题、再有代码的：对账对到半夜、交付包解压出来是乱码、中文字体 9 MB 拖垮首屏、小程序因为隐私声明被驳回。写下来是为了下次不用重来一遍。

License: [MIT](LICENSE)


---

## 2026-12-09 新增

| 仓库 | 说明 |
|---|---|
| [skill-value-eval](https://github.com/Lee2277-t/skill-value-eval) | 技能价值评测：五类加权静态指标 + 真实召回试验 |
| [skill-library-health](https://github.com/Lee2277-t/skill-library-health) | 技能库体检：frontmatter、重复、断链，出离线看板 |
| [kb-doctor v1.2.0](https://github.com/Lee2277-t/kb-doctor/releases/latest) | Markdown 知识库体检：断链、孤立页、重复段落 + SARIF / pre-commit + 单文件检索站 |
| [tool-gate v0.4.0](https://github.com/Lee2277-t/tool-gate) | **全宿主 MCP / JS 引擎 / DSH 插件**：会话级单调工具门控，用不到的工具有需要时再放出来 |
| [dsh-ocr-light v0.5.0](https://github.com/Lee2277-t/dsh-ocr-light) | **全宿主 MCP / DSH 插件**（⭐2）：本地离线 OCR（PP-OCRv6）：`ocr_image` / `ocr_pdf` / `ocr_status` |
| [dsh-subagent-bridge](https://github.com/Lee2277-t/dsh-subagent-bridge) | Codex / Claude Code 与 DSH 互相派活（上游镜像，非本人作品） |

> 另外两个 fork 不计入索引：[dsh-market](https://github.com/Lee2277-t/dsh-market) 与 [awesome-dsh-plugin](https://github.com/Lee2277-t/awesome-dsh-plugin) 均为上游副本，不是本人作品。

## 2026-12-13 ~ 12-22 新增

| 仓库 | 说明 |
|---|---|
| [project-tools v0.2.0](https://github.com/Lee2277-t/project-tools) | **全宿主 MCP / DSH 插件**：用一份 `tools.json` 把本机既有项目注册成 Agent 工具（`project_list` / `project_run`） |
| [workpaper-quickfill v0.2.1](https://github.com/Lee2277-t/workpaper-quickfill/releases/latest) | Word 与 Excel 审计底稿批量填写、配置草稿、EQ 辅助、卫生/SARIF 透传与零金额留空（与单页 HTML 版 `workpaper-filler` 互补） |
| [workpaper-verifier v1.2.0](https://github.com/Lee2277-t/workpaper-verifier/releases/latest) | 底稿自动验收门禁：公式保真、循环引用/硬编码等卫生检查（`--check-hygiene`）、SARIF 2.1.0、错误值、SUM 截断、占位符、旧年份、勾稽核平与 EQ 扫描件校验 |
| [bank-statement-extractor](https://github.com/Lee2277-t/bank-statement-extractor) | 银行对账单自动识别：离线扫描 PDF 提取账号与期末余额并导出发函清单 |
| [bank-confirmation-tool](https://github.com/Lee2277-t/bank-confirmation-tool) | 银行询证函批量生成：从发函清单生成标准《银行询证函（格式一）》Word/PDF |
| [word-batch-generator](https://github.com/Lee2277-t/word-batch-generator) | Word 模板批量生成：按 Excel 清单保留原格式批量替换、合并打印、转 PDF |
