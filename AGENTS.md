# Valar Svelte

## 组件设计与 Linear 对齐

- 新增、调整或组合组件前，阅读 [组件设计规范](standards/DESIGN.md) 和 [Linear 对齐清单](standards/LINEAR_ALIGNMENT.md)。对齐记录须覆盖对应界面、图标、间距、相邻组件、浅深主题、适用交互状态和验收证据。
- 基础组件按整体验收。逐项核对普通调用、对应的变体和适用状态，并在实际组合中验证。单个默认状态、场景变体或预览通过后记为部分对齐。完成整体验收并记录证据后，才加入基础组件目录、导航和搜索。
- 改动尺寸、间距、图标、定位或内嵌控件时，要按 [布局验收](standards/DESIGN.md#布局验收) 复核父布局和相邻控件。在真实预览中量间距、检查遮挡和裁切。已复现的问题应有能在修复前失败的回归测试。
- 新增或修改组件时，焦点提示使用边框变色、内描边、底色或下划线。禁止在组件边界外绘制聚焦环，保留键盘焦点可见性。
- 先复用和调整已有组件；组合与新增原语按实际能力缺口决定。Valar 独有组件沿用相同的表面、文字、尺寸和交互反馈规则。
- 每批交付后更新对齐清单的当前交付和下一批工作，记录文档预览、注册表与共享包的实际入口和验收结果。

## 主题与调参

- 涉及预览、调参或主题时先阅读 [Valar 调参设计规范](standards/PLAYGROUND.md)。只有全局 Token 与组件两种编辑范围。保留真实预览、历史、差异审查与作用域隔离，示例数据不得写回设计配置。

## 跨框架组件转换：开始前必读

- 将 React、Vue、Svelte 等任意框架的组件转换为另一框架，或替换组件底层交互库时，所有 AI 与人工贡献者必须先阅读 [Valar 跨框架组件转换规范](standards/COMPONENT_PORTING.md)，再开始设计和实现。
- 后续补缺任务见[组件补充清单](standards/COMPONENT_BACKLOG.md)。实施前核对已有能力，完成后更新状态及验收记录链接；清单中的待办不代表已经提供的组件。
- 全库组件的 UI SDK 统一进度、未统一原因标记与版本升级复核清单见[UI SDK 统一化追踪台账](standards/UI_SDK_ALIGNMENT.md)。**新增交互组件时必须优先查验并使用 `@ui-sdk/*` 对应原语搭建**；若当前版本暂无对应能力或存在已核实缺口，须在台账中登记原因与升级复核条件；每次新增、迁移组件或升级 `@ui-sdk/*` 版本后均须同步更新该台账。
- 调参功能、首页与全局 token 的路线图和**下一步任务**见[工作台说明](standards/WORKBENCH.md)开头的“路线图与下一步”；完成一步后更新其中的状态表。
- 使用[转换记录模板](standards/templates/COMPONENT_PORTING_RECORD.md)，将能力对照、状态与行为差异、逐项验收及实际证据保存到 `standards/porting-records/<component>-<source>-to-<target>.md`。
- 外观相似或编译通过不代表转换完成；约定范围内的必要能力或验证仍有缺口时，必须标记部分实现或待验证，不能宣称完整转换。
- 不自动读取 `AGENTS.md` 的 AI 工具须在任务上下文中显式收到本文件、规范与模板。未来新建 Valar 的其他框架仓库时同步这套入口和规范，并保留版本信息。

## 仓库约定

- 用户于 2026-10-30 明确要求：以 shadcn-svelte 的完整上游源码为基础深度定制，并允许创建全新组件。本仓库不沿用父目录的 Arc 组件选型要求。
- 根目录是完整上游 monorepo；组件位于 `docs/src/lib/registry/ui/`，不是此前起始工程的 `src/lib/components/ui/`。`_archive/initial-starter/` 仅作归档，不继续在其中实现功能。
- 使用 `.nvmrc` 指定的 Node 24.22.2 与 packageManager 指定的 pnpm 12.14.0；不要使用 npm install 管理本 monorepo。
- 上游基线见 README.md 和 upstream-source-manifest.json。不要自动覆盖本地定制；更新上游前先审阅差异。
- 使用 Svelte、TypeScript、Tailwind CSS 和 shadcn-svelte registry；交互组件优先保留 Bits UI 的键盘与无障碍行为。
- 主题使用语义 token，同时维护浅色与深色。新增组件提供示例及 registry 条目。
- 保留第三方许可证和版权；不引入或分发 Arc Pro 源码。
- 开发改动后按范围执行 pnpm build:cli、pnpm --filter docs check、pnpm build 等检查；明确区分源码完整性验证与运行时验证。
- 上游 GitHub Actions 已归档，自有包已切换为 Valar 命名并保持 private。提交推送不应触发发布或部署；未经授权不发布 npm 包或部署站点。

- 2026-10-30 品牌更新：Valar 是系列名，Svelte 是当前框架后缀；不得将未来 React/Vue 版本写成已提供。
- 自有包使用 @valar/svelte-*，目前全部 private，未发布；安装说明使用仓库内 CLI 与本地 tarball。默认 registry 仅为本地开发地址，不回退上游。
- 不重新引入原站广告、赞助、社群、统计脚本和自动发布工作流；上游来源及许可放在专门说明中保留。
