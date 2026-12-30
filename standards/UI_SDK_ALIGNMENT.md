# Valar UI SDK 统一化追踪台账

2026-12-30 · Button Group、Dropdown Menu、Select。保留现有 SDK 的浮层挂载、菜单交互与归焦。按钮组只计算参与拼接的子控件，Svelte、React 和 Vue 共用 `style-valar.css` 中的端点与接缝规则。组件编辑器预览和写回使用相同的控件范围，写回仅接受固定端点选择器和圆角档位。回归见 `docs/e2e/button-group-shape.spec.ts` 和 `docs/tests/workbench.test.ts`。没有新增 SDK、运行依赖或公开属性。

2026-12-30 · [Playground 调参栏](PLAYGROUND_COMPONENTS.md)使用仓库内的 Accordion 单开模式、Collapsible、Select、Switch、Slider、Input 与悬浮 Scroll Area。分组、短标签、全局只读值折叠及窄屏对照逻辑限于工作台。SDK 接口、默认样式及运行依赖保持不变。交互回归见 `docs/e2e/design-controls.spec.ts`。

2026-12-30 · [四个样板的设计参数](PLAYGROUND_FIELDS.md)复用 Valar Button、Input、Select、Switch、Slider、Collapsible 与悬浮 Scroll Area。搜索、分组、联动范围与版本校验归属文档站。Edge Aura 调用现有 Canvas 引擎，Issue Composer 通过组件作用域内的样式变量和原有弹层、菜单、附件处理扩展。没有新增 SDK 原语、运行依赖或目录计数。验收见 `docs/tests/design-controls.test.ts` 和 `docs/e2e/design-controls.spec.ts`。

2026-12-30 · [组件 Playground](PLAYGROUND.md) 的尺寸和版本菜单复用 Valar Select，数值用 Slider 配合 Input，工具栏沿用 Button、Toggle Group、Popover、Dialog，长列表使用 Scroll Area。Card、Button 和 Edge Aura 渲染真实组件，Issue Composer 在同源画布内复用真实弹窗和菜单。参数历史、画布通信和用法生成属于文档站，未添加新的交互原语或第三方控件。复核入口为 `docs/e2e/playground.spec.ts`。

2026-12-30 · [Theme Studio](PLAYGROUND.md) 复用现有 Button、Select、Slider、Color Picker、Dialog、Scroll Area 等组件。参数状态与历史由无框架依赖的 TypeScript 管理，画布隔离和草稿存储属于文档站。未新增 SDK 原语、注册表组件目录或运行依赖，不改变下列计数。

> 基准版本：`@ui-sdk/{core,svelte,react,vue}@0.1.0-beta.17`（Apache-2.0）
> 最近全库复核：2026-12-16
> 适用范围：`docs/src/lib/registry/ui/` 全部 95 个组件目录（2026-12-22 增量复核 Effects 八项；并含本地新增 `edge-aura`，同步追踪后续跨框架收口）。

本台账用于记录全库每个组件的底层交互引擎归属、是否已统一至 `UI SDK`，以及尚未统一项的具体原因与**版本升级复核触发条件**。

- **新增交互组件规则**：新增任何交互组件前，必须先核对当前 `@ui-sdk/*` 是否已提供对应原语并优先使用它搭建；若当前版本尚未提供或存在合同缺口，允许暂用其他实现，但必须在本文第四节登记原因与升级复核条件。
- **版本升级复核规则**：每次 `@ui-sdk/*` 升级新版本时，须按文末「版本升级复核流程」逐项查漏补缺。

---

## 状态标签说明

| 状态 | 含义 |
| --- | --- |
| `已统一 UI SDK` | 底层核心交互逻辑由 `@ui-sdk/*` 驱动。 |
| `部分统一` | 已接入 `@ui-sdk/*`，但保留旧引擎回退或仍有少量过渡依赖，后续需继续收口。 |
| `待迁移（SDK 已支持）` | 当前 `beta.17` 已有对应子路径，按批次迁移并补齐测试与转换记录。 |
| `暂留原实现（待新版复核）` | 当前 `beta.17` 存在已核实的能力/合同缺口，暂保留原实现；升级 SDK 时优先复核。 |
| `纯样式 / 展示 / 图表 / 组合` | 纯静态展示、数据可视化或由已迁移 Valar 原语组合而成，无需独立交互 SDK。 |

---

## 一、已统一 UI SDK（30 项）

| 组件 | UI SDK 子路径 | 备注 / 迁移记录 |
| --- | --- | --- |
| `accordion` | `@ui-sdk/svelte/accordion` | 已迁移 |
| `alert-dialog` | `@ui-sdk/svelte/dialog` | 见 [dialog-alert-dialog-sheet](porting-records/dialog-alert-dialog-sheet-legacy-to-ui-sdk.md) |
| `attachment` | `@ui-sdk/svelte/button` | 见 [batches-9-10](porting-records/batches-9-10-legacy-to-ui-sdk.md) |
| `button` | `@ui-sdk/svelte/button` | 已迁移 |
| `checkbox` | `@ui-sdk/core/checkbox` + `primitive` | 见 [toggle-controls](porting-records/toggle-controls-legacy-to-ui-sdk.md) |
| `collapsible` | `@ui-sdk/svelte/collapsible` | 已迁移 |
| `color-picker` | `@ui-sdk/svelte/color-picker` | 见 [overlays-dates](porting-records/overlays-dates-legacy-to-ui-sdk.md) |
| `context-menu` | `@ui-sdk/svelte/menu` | 见 [menus-tooltip-hover-card](porting-records/menus-tooltip-hover-card-legacy-to-ui-sdk.md) |
| `dialog` | `@ui-sdk/svelte/dialog` | 见 [dialog-alert-dialog-sheet](porting-records/dialog-alert-dialog-sheet-legacy-to-ui-sdk.md) |
| `dropdown-menu` | `@ui-sdk/svelte/menu` | 见 [menus-tooltip-hover-card](porting-records/menus-tooltip-hover-card-legacy-to-ui-sdk.md) |
| `hover-card` | `@ui-sdk/svelte/hover-card` | 见 [menus-tooltip-hover-card](porting-records/menus-tooltip-hover-card-legacy-to-ui-sdk.md) |
| `input` | `@ui-sdk/svelte/input` | 已迁移 |
| `input-otp` | `@ui-sdk/svelte/otp-input` | 第 12 批已迁（替换 Bits UI PinInput）；见 [rating-input-otp](porting-records/rating-input-otp-legacy-to-ui-sdk.md) |
| `label` | `@ui-sdk/svelte/label` | 已迁移 |
| `menubar` | `@ui-sdk/svelte/menubar` + `menu` | 见 [menus-tooltip-hover-card](porting-records/menus-tooltip-hover-card-legacy-to-ui-sdk.md) |
| `popover` | `@ui-sdk/svelte/popover` | 见 [popover-select](porting-records/popover-select-legacy-to-ui-sdk.md) |
| `progress` | `@ui-sdk/svelte/progress` | 已迁移 |
| `radio-group` | `@ui-sdk/svelte/radio` | 见 [toggle-controls](porting-records/toggle-controls-legacy-to-ui-sdk.md) |
| `rating` | `@ui-sdk/svelte/rating` | 第 12 批已迁（替换手写实现）；见 [rating-input-otp](porting-records/rating-input-otp-legacy-to-ui-sdk.md) |
| `ruler-slider` | `@ui-sdk/core/gesture` | 共享 Core 弹簧与回弹数学；见 [batches-9-10](porting-records/batches-9-10-legacy-to-ui-sdk.md) |
| `scroll-area` | `@ui-sdk/svelte/scroll-area` | 已迁移 |
| `select` | `@ui-sdk/svelte/select` | 见 [popover-select](porting-records/popover-select-legacy-to-ui-sdk.md) |
| `separator` | `@ui-sdk/svelte/separator` | 已迁移 |
| `sheet` | `@ui-sdk/svelte/dialog` | 模态路径已迁；保留非模态 `Sheet.Panel` |
| `stepper` | `@ui-sdk/core` (`isComposing`) | 见 [batches-9-10](porting-records/batches-9-10-legacy-to-ui-sdk.md) |
| `switch` | `@ui-sdk/svelte/switch` | 见 [toggle-controls](porting-records/toggle-controls-legacy-to-ui-sdk.md) |
| `tabs` | `@ui-sdk/svelte/tabs` | 见 [toggle-tabs](porting-records/toggle-tabs-legacy-to-ui-sdk.md) |
| `textarea` | `@ui-sdk/svelte/textarea` | 已迁移 |
| `toggle` | `@ui-sdk/svelte/toggle` | 见 [toggle-tabs](porting-records/toggle-tabs-legacy-to-ui-sdk.md) |
| `tooltip` | `@ui-sdk/svelte/tooltip` | 见 [menus-tooltip-hover-card](porting-records/menus-tooltip-hover-card-legacy-to-ui-sdk.md) |

---

## 二、部分统一（混合过渡，4 项）

| 组件 | 当前混合情况 | 收口条件 / 复核点 |
| --- | --- | --- |
| `avatar` | 已引入 `@ui-sdk/svelte/avatar`，部分类型仍引用 `bits-ui` | 清理残留的 `bits-ui` 类型引用，完成纯 SDK 出口 |
| `carousel` | 默认路径用 `@ui-sdk/svelte/carousel`，传 `opts`/`plugins`/`setApi` 时回退 Embla | 仅当 SDK 支持自定义插件/API 或业务不再依赖 Embla 插件时可完全收口 |
| `pagination` | 主交互用 `@ui-sdk/svelte/pagination`，少量类型/辅助仍引用 `bits-ui` | 剥离残留的 `bits-ui` 依赖，统一类型定义 |
| `trace` | 折叠面板用 `@ui-sdk/svelte/collapsible`，少量类型/引用待清理 | 清理残留旧引用，保持与 Collapsible 单一上下文 |

---

## 三、待迁移（当前 SDK `beta.17` 已有原语，13 项）

按迁移风险与工作量分为后续批次，逐批实施并执行类型检查、单元测试与独立分发验收：

| 批次 | 组件 | 当前实现 | 对应 UI SDK 子路径 | 重点核对合同 |
| --- | --- | --- | --- | --- |
| 第 13 批 | `slider` | `bits-ui` | `@ui-sdk/svelte/slider` (`@stable`) | 单值/双值范围、`largeStep` 键盘步进与修饰键穿透、`SliderField` 联动 |
| 第 13 批 | `toggle-group` | `bits-ui` | `@ui-sdk/svelte/toggle` / `toolbar` / `segmented-control` | 单选/多选模式、工具栏键盘导航、无外部聚焦环 |
| 第 13 批 | `field` | 纯 Svelte | `@ui-sdk/svelte/field` | 自动关联 `label`/`description`/`error` ID、`disabled` 上下文传递 |
| 第 13 批 | `file-tree` | 自研 Svelte | `@ui-sdk/svelte/tree` | 键盘树导航、展开/收起、单/多选与勾选 |
| 第 14 批 | `autocomplete` | 自研 Svelte | `@ui-sdk/svelte/autocomplete` | 过滤、高亮、中文 IME、清空与弹层定位 |
| 第 14 批 | `number-field` | 自研 Svelte | `@ui-sdk/svelte/number-input` | 编辑中态（`-` / `1.`）、悬停步进、scrub 拖拽、长按连发、表单提交 |
| 第 14 批 | `tags-input` | 自研 Svelte | `@ui-sdk/svelte/token-input` | IME 防误触发、去重/上限、Backspace 删除焦点、表单值序列化 |
| 第 14 批 | `navigation-menu` | `bits-ui` | `@ui-sdk/svelte/navigation-menu` | `null` 与空串选中值差异、共享 viewport 定位与键盘切换 |
| 第 15 批 | `combobox` | `bits-ui` | `@ui-sdk/svelte/combobox` | 搜索与选值分离、多选 Chips、放进 Dialog 内的两级 Escape 归焦 |
| 第 15 批 | `command` | `bits-ui` | `@ui-sdk/svelte/command` | 弹窗/内联双模式、IME 保护、链接项与滚动高亮 |
| 第 15 批 | `sonner` | `svelte-sonner` | `@ui-sdk/svelte/toast` | 队列、Promise 状态流转、动作按钮与无障碍播报 |
| 按需评估 | `gauge` / `tick-meter` | 自研 SVG | `@ui-sdk/svelte/meter` | 若仅需 `role="meter"` 语义，可接入 SDK Meter 管理 ARIA 数值夹紧 |

---

## 四、暂留原实现（受限于 SDK `beta.17`，需随新版复核，16 项）

| 组件 | 当前实现 | 对应 SDK 子路径 | `beta.17` 阻塞原因（升级复核触发条件） |
| --- | --- | --- | --- |
| `calendar` | `bits-ui` | `@ui-sdk/svelte/calendar` | SDK 为 ISO 字符串模型，暂不直接兼容 `@internationalized/date` 的 `DateValue` 公共 API；需复核新版是否支持日期适配器与年月下拉 |
| `range-calendar` | `bits-ui` | `@ui-sdk/svelte/calendar` | 同上，且需验证未完成区间、跨月受控区间与窄屏分行 |
| `date-picker` | 组合实现 | `@ui-sdk/svelte/date-picker` | SDK 仅支持单日/双日 ISO，不覆盖 Valar 的 `{ date, grain }`（日/月/季/半年/年）多粒度与区间校验；待新版支持自定义粒度或仅日模式接入 |
| `drawer` | `vaul-svelte` | `@ui-sdk/svelte/drawer` | SDK `side`/`snapPoints`/`driver` 与 Vaul 四向手势阈值、滚动接力及嵌套遮罩合同不等价；待新版手势能力完善后复核 |
| `resizable` | `paneforge` | `@ui-sdk/svelte/resizable` | `beta.17` 分隔器热区固定为 10/24px 且不支持 handle 级 `hitAreaMargins` 覆盖，会误截获相邻控件；待新版支持自定义热区后复核 |
| `message-scroller` | 自研 Svelte | `@ui-sdk/core` (`stick-to-bottom`) | SDK 仅含基础贴底，不支持消息 ID 锚点、历史前插定位、spacer 与虚拟列表；待新版补齐锚点滚动原语后复核 |
| `questionnaire` | 自研 Svelte | 无专用原语 | SDK 无多步问卷原语，拆成独立 Radio/Checkbox 会破坏原生多题表单校验与跳过逻辑；待新版评估 |
| `wheel-picker` | 自研 Svelte | 无专用原语 | SDK 暂无滚轮选择器原语；待新版新增时复核 |
| `border-beam`、`thinking-orbs`、`liquid-gooey`、`metal-fx`、`img-fx`、`distortion-waves` | Svelte + 上游绘制引擎 | 无专用原语 | 常规布局或按钮不能提供轮廓融合、粒子、材质和图像转场。SDK 新增对应绘制能力后，按[原版对照](porting-records/libraries-effects.md)复核参数、指针、减动与释放 |
| `voice-glow`、`voice-ring` | Svelte + Web Audio | 无专用原语 | SDK 无音频分析及可视化引擎；支持后复核共享输入、暂停及麦克风释放 |

---

## 五、纯样式 / 展示 / 图表 / 业务组合（无需独立交互 SDK，32 项）

- **纯样式与基础布局（14 项）**：`alert`、`aspect-ratio`、`badge`、`breadcrumb`、`button-group`（已组合 SDK Separator）、`card`、`empty`、`input-group`、`item`（已组合 SDK Separator）、`kbd`、`native-select`、`page-layout`、`skeleton`、`spinner`
- **数据展示、可视化与动效材质（10 项）**：`chart`、`code-block`、`contribution-graph`、`donut-chart`、`edge-aura`（纯 Canvas 2D 边缘流光，三端共享零依赖 MIT 引擎）、`number-display`、`sparkline`、`table`、`texture-fill`、`waffle-chart`
- **表单组合与业务/AI 装配（8 项）**：`bubble`、`form`（Formsnap/Superforms 校验桥接）、`issue-composer`、`issue-detail`、`marker`、`message`、`sidebar`（组合已迁 Sheet/Tooltip/Collapsible）、`slider-field`（组合 Slider + NumberField）

---

## 六、UI SDK 版本升级复核 SOP

当 `@ui-sdk/core` / `@ui-sdk/svelte`（以及 React/Vue 适配包）发布新版本时，按以下顺序复核：

1. **比对新增原语与变更**：对比新旧版本的包导出列表与变更日志，标记新增的组件原语（如 `wheel-picker`、`questionnaire` 等）或已修复限制的原语（如 `resizable` 自定义热区、`drawer` 手势、`calendar` 日期模型、`agent` 模块）。
2. **重核第四节「暂留原实现」**：凡是触发条件已满足的组件，移入第三节「待迁移」并安排转换记录与回归测试。
3. **推进第三节「待迁移」批次**：每次迁移前必须阅读 `standards/COMPONENT_PORTING.md`，在 `standards/porting-records/` 留下能力对照、测试与验证证据。
4. **验证三项必跑检查**：组件单元测试（Vitest）、类型检查（`svelte-check`）与构建/注册表一致性验证。
5. **更新本台账顶部基准版本号与各节数量统计**，确保未统一项始终透明可查。
