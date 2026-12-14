# Iconiq controls 组：React → Svelte、React、Vue 转换记录

规范正文见 [COMPONENT_PORTING.md](../COMPONENT_PORTING.md) 与 [LABS.md](../LABS.md)。本记录覆盖 Valar Labs `controls` 组全部 8 个控件：`checkbox`、`checkbox-group`、`radiogroup`、`switch`、`toggle`、`togglegroup`、`slider`、`rating`。

## 1. 基本信息与范围

| 项目 | 内容 |
| --- | --- |
| 采用的规范版本 | COMPONENT_PORTING 1.0、LABS 1.0 |
| 状态 | 部分实现（第 5/6 轮已完成中栏 6 项正式 Valar 组件主体切换与 `checkbox-group`/`rating` 完善，三端单端构建、类型检查与真实浏览器交互/几何验收通过；正式入库、全站构建、截屏人工视觉复核受上传配额阻塞及跨浏览器/真机验证不在本组或待补） |
| 日期、执行者及审阅者 | 2026-12-14，Amp，未独立审阅 |
| 用户需求及范围依据 | 第 5/6 轮：尽量将中栏 `checkbox`、`radiogroup`、`toggle`、`togglegroup`、`slider` 三端主体替换为各自正式 Valar 组件，完善 `checkbox-group` 和 `rating`，保留场景、差异化交互、键盘和减动；仅修改 `labs/iconiq/{react,vue,svelte}/groups/controls`、`labs/iconiq/groups/controls` 样式测试及本转换记录，不动原版、共享包、右栏和全局 |
| 来源仓库、文件路径 | `edwinvakayil/iconiq`：`labs/iconiq/original/registry/{checkbox,checkbox-group,radiogroup,switch,b-toggle,b-togglegroup,slider,rating}.tsx`；同功能多底层参考文件：`b-checkbox.tsx`、`r-checkbox.tsx`、`b-checkbox-group.tsx`、`b-radio-group.tsx`、`r-radio-group.tsx`、`b-switch.tsx`、`r-switch.tsx`、`r-toggle.tsx`、`r-togglegroup.tsx`、`b-slider.tsx`、`r-slider.tsx` |
| 来源提交 SHA／发布版本 | `236a851dd5ebb4c3a079d81c4646e19ab57d7574` |
| 来源及依赖的许可、保留位置 | MIT（Edwin Vakayil），保留于 `labs/iconiq/original/LICENSE` 及构建产物 `labs/iconiq/dist/Iconiq-MIT.txt`、`labs/iconiq/dist/*/licenses.txt` |
| 目标框架、运行环境及版本 | Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（`<script setup>`）；Node 24.22.2、pnpm 12.14.0、Chromium 159（headless） |
| 原语库和新增依赖的版本、选择理由 | 无新增依赖。原版独立锁依赖运行（React 19.2.7、Motion 12.42.0、`@base-ui/react` 1.5.0、`@radix-ui/react-switch` 1.3.7、`@radix-ui/react-use-controllable-state` 1.2.6、`lucide-react` 0.564.0）；中栏 `checkbox`/`radiogroup`/`switch`/`toggle`/`togglegroup`/`slider` 全部直接复用 `@valar/{svelte,react,vue}-ui` 0.1.0 正式组件主体，仅以作用域样式 `controls.css` 与薄封装叠加 Iconiq 差异化交互；`checkbox-group`/`rating` 保留原生组合实现 |
| 已有等价组件／组合方案检查 | `@valar/*-ui` 已有 `checkbox`、`radio-group`、`switch`、`toggle`、`toggle-group`、`slider`，本次已全部接入中栏主体；`checkbox-group` 因整行按钮交互、无框勾选揭示、`maxVisible` 折叠展开（隐藏已选强制展开）与规范排序，直接套用 Valar `Checkbox` 会导致按钮嵌套或折叠卸载丢状态，故保留原生组合并补强无障碍/表单；Valar 无独立 `rating` 组件，保留原生组合并补强键盘与表单 |
| 支持环境及兼容范围 | 仅客户端 Chromium（宽屏与 280 px 窄栏、浅色/深色、系统减动与 `html.reduce`、RTL）。未声明 Safari/Firefox/移动端真机兼容 |
| 必须保留的能力 | 各控件的受控/非受控状态、事件语义、键盘导航、无障碍角色与属性、原生表单/隐藏域、减动退化、浅深主题 semantic token 与内描边焦点 |
| 有意调整／排除的能力、依据及影响 | 不引入 `motion/react` 弹簧物理引擎，改用 CSS transition/animation 配合语义 token，减动下即时归位；`checkbox` 沿用 Valar 尺寸与内描边焦点，叠加按压缩放、SVG 描边动画与标签淡化；`slider` 改用 Valar 正式 `Slider` 后范围模式升级为双独立可聚焦 `role="slider"` thumb，且因 Valar React/Vue 单值模式 `scalarKeyboard` 未做 RTL 方向反转，在薄封装层补充单值 RTL 左右键适配（不改动共享包）；`rating` 未开放自定义图标 slot |
| 视觉变更范围及依据 | 按 `LABS.md` 与 `DESIGN.md`：全部使用 Valar 语义 token 与正式组件视觉基线，焦点统一为边界内描边，不在组件外绘制聚焦环 |

## 2. 能力对照与真实复用程度

| 控件 | 真实复用程度 | 目标行为／API 与差异化交互 | 实现位置及依赖 | 差异、理由与影响 | 验证证据／缺口 |
| --- | --- | --- | --- | --- | --- |
| `checkbox` | **直接复用正式 Valar `Checkbox` + `Label`**（已删独立封装文件） | 三端 `Demo` 直接使用 `@valar/*-ui/checkbox` + `label`，外层 `.vc-checkbox-fx` 叠加按压缩放、勾选 SVG 描边绘制动画与标签淡化（opacity 0.58），减动下关闭动画 | `Demo.{svelte,tsx,vue}` + `controls.css` | 保留 Valar 正式复选框尺寸、色彩与内描边焦点；原版无 `disabled`，正式组件自带 | `check.mjs` 验证 `[data-slot="checkbox"]`、点击标签、Space 键、`checked` 场景；几何审计确认标签 opacity=0.58 |
| `checkbox-group` | **保留原生组合（不安全替换已说明）** | `IconiqCheckboxGroup` 保留分组标题、描述、`disabled` + `disabledReason`、按选项顺序回传、`maxVisible` 折叠展开（隐藏项已选自动展开）；本轮补齐分组 `role="group"` + `aria-labelledby`、行 `aria-labelledby`/`aria-describedby`、展开按钮 `aria-expanded`、禁用点击守卫、Svelte `untrack` 默认值修复、可选 `name` 隐藏域 | `IconiqCheckboxGroup.{svelte,vue}`、`Controls.tsx` + `data.ts` | 若套用 Valar `Checkbox`（`<button>`），无法保持整行按钮交互而不产生嵌套 `<button>`，且折叠隐藏项卸载与无框勾选视觉和 Valar 填充方框冲突 | `check.mjs` 验证零纵向溢出、3 个分组 `role="group"`、禁用项 `aria-describedby` 与原因、点击排序、`collapsed` `aria-expanded` 3→5、`empty` |
| `radiogroup` | **主体复用正式 Valar `RadioGroup` + `RadioGroupItem` + `Label`** | `IconiqRadioGroup` 薄封装承载正式 `RadioGroup`/`RadioGroupItem`/`Label`，叠加测量驱动的滑动 `.vc-rg-pill`（含 `ResizeObserver` 自适应）、行悬停位移与按压缩放、`Home`/`End` 快捷键及空态提示 | `IconiqRadioGroup.{svelte,vue}`、`Controls.tsx` + `controls.css` | 真实复用 Valar 单选组语义、漫游焦点与方向键，仅补充滑动选中背景与 `Home`/`End` | `check.mjs` 验证 `[data-slot="radio-group"]`、`[data-slot="radio-group-item"]`、点击、`ArrowDown`/`Home`/`End`、`second`/`empty`；几何审计确认滑动背景与选中行偏差 0.27 px |
| `switch` | **直接复用正式 Valar `Switch` + `Label`**（延续上轮） | 三端 `Demo` 直接使用 `@valar/*-ui/switch` + `label`，`.vc-press` 叠加按压滑块形变，减动关闭形变 | `Demo.{svelte,tsx,vue}` + `controls.css` | 保留 Valar 30×20 轨道、14 px 滑块和内描边 | `check.mjs` 验证单焦点、Space、点标签、明暗切换保值、禁用与 RTL 左侧标签 |
| `toggle` | **直接复用正式 Valar `Toggle`**（已删独立封装文件） | 三端 `Demo` 直接使用 `@valar/*-ui/toggle`，叠加 `.vc-toggle-fx` 斜向高光扫过（`data-sheen="1"\|"2"`）、按下内容缩放与按压形变，减动隐藏扫光 | `Demo.{svelte,tsx,vue}` + `controls.css` | 完整沿用 Valar `default`/`outline` 变体、尺寸、焦点与 `aria-pressed` | `check.mjs` 验证 `[data-slot="toggle"].vc-toggle-fx`、点击切换、`outline`、`disabled` |
| `togglegroup` | **直接复用正式 Valar `ToggleGroup` + `ToggleGroupItem`**（已删独立封装文件） | 三端 `Demo` 直接使用 `@valar/*-ui/toggle-group`，叠加 `.vc-toggle-fx` 单项扫光与按压反馈；原生支持 `multiple`/`single`、`horizontal`/`vertical`、`spacing=0` 分段边框与方向键漫游焦点 | `Demo.{svelte,tsx,vue}` + `controls.css` | 三端单选模式统一以 `data-state="on"\|"off"` 表达按下态，保留 `spacing=0` 分段边框与键盘漫游 | `check.mjs` 验证 `[data-slot="toggle-group"]`、多选、`ArrowRight` 漫游聚焦、`single` 互斥、`vertical`、`disabled` |
| `slider` | **主体复用正式 Valar `Slider`** | `IconiqSlider` 薄封装承载正式 `Slider`（`type="single"` / `type="multiple"`），叠加表头与等宽读数、悬停/聚焦轨道增粗（4→6 px）与滑块缩放、可点击刻度、校验错误态（`aria-invalid` + 红色轨道/滑块 + `role="alert"`）、隐藏表单域及三端 RTL `dir` 与单值 RTL 方向键适配 | `IconiqSlider.{svelte,vue}`、`Controls.tsx` + `data.ts` | 范围模式由此前单 `role="slider"` 升级为真实双独立可聚焦 thumb；React/Vue 单值模式因共享包 `scalarKeyboard` 未反转 RTL，在薄封装 `onKeyDown`/`@keydown` 补齐 RTL 左右键 | `check.mjs` 验证 `[data-slot="slider"]`、单/双 thumb 数量、刻度点击、键盘微调、隐藏域、`disabled`、`invalid` 与三端 RTL `ArrowLeft` 递增；几何审计确认轨道 4→6 px |
| `rating` | **保留原生组合（Valar 无正式评分组件）** | `IconiqRating` 保留 `role="radiogroup"` + `role="radio"`、悬停预览、再点清零、错峰缩放、方向键/Shift/Meta/Home/End 与只读态；本轮补齐 `Backspace`/`Delete`/`0` 键盘清零、`1`..`max` 数字直达、聚焦时清除残留悬停预览、Svelte `untrack` 默认值修复与可选 `name` 隐藏域 | `IconiqRating.{svelte,vue}`、`Controls.tsx` + `data.ts` | Valar 无对应正式原语，右栏以 `RadioGroup` 作语义参照 | `check.mjs` 验证点击设分/清零、悬停预览、方向键/Shift/Home/End、`Backspace` 清零、数字 `4` 直达、RTL 方向键与 `readonly` |

## 3. 删除文件清单

本次将 `checkbox`、`toggle`、`togglegroup` 直接迁至各框架正式 Valar 组件后，删除以下 6 个冗余自定义组件文件（并在 React `Controls.tsx` 中移除同名 3 个自定义组件）：

- `labs/iconiq/svelte/groups/controls/IconiqCheckbox.svelte`
- `labs/iconiq/svelte/groups/controls/IconiqToggle.svelte`
- `labs/iconiq/svelte/groups/controls/IconiqToggleGroup.svelte`
- `labs/iconiq/vue/groups/controls/IconiqCheckbox.vue`
- `labs/iconiq/vue/groups/controls/IconiqToggle.vue`
- `labs/iconiq/vue/groups/controls/IconiqToggleGroup.vue`

## 4. 逐项验收

2026-12-14，Linux Chromium 159（headless），视口 1280×830、DPR 2，覆盖 Svelte / React / Vue ×（浅色宽栏 + 深色 280 px 窄栏减动）共 6 轮 × 8 组件 + 三端 RTL 滑块专项 + 三端 DOM 几何与计算样式审计。

| 维度 | 适用性及理由 | 具体场景与预期 | 实际结果 | 证据／问题 |
| --- | --- | --- | --- | --- |
| 状态与数据 | 适用 | 8 控件默认态、勾选/多选/单选/开关/切换/单值与双区间滑块/评分设分与清零、折叠展开、空态 | 通过 | `check.mjs` 6 轮全通过，纯函数断言（含 `ratingKey` 清零与数字直达）全通过 |
| 表单语义 | 适用 | 原生复选/单选/滑块隐藏域 `volume` 及 `budget[0]`/`budget[1]`、`checkbox-group`/`rating` 可选隐藏域、禁用态 | 通过（部分） | `check.mjs` 核对隐藏域值与禁用属性；未测实际 `<form>` 提交与 `reset()` |
| 键盘与焦点 | 适用 | `checkbox` Space、`radiogroup` ArrowDown/Home/End、`switch` Space、`togglegroup` ArrowRight、`slider` 双 thumb 独立焦点与三端 RTL ArrowLeft、`rating` 方向键/Shift/Home/End/Backspace/数字直达 | 通过 | `check.mjs` 实测全部通过；未测 macOS Meta 键组合 |
| 无障碍 | 适用 | 正式 Valar 组件原生 ARIA、`checkbox-group` 分组 `role="group"`/`aria-labelledby`/行 `aria-describedby`/按钮 `aria-expanded`、`slider` `aria-invalid`/`role="alert"` | 通过（部分） | DOM 属性与 `svelte-check --fail-on-warnings` 0 警告验证；未测读屏实听与高对比度强制色 |
| 输入法与国际化 | 适用 | 中文标签与描述、三端 RTL `slider` 方向键反转与 `switch`/`rating` RTL 交互 | 通过（部分） | `check.mjs` 验证三端 RTL `slider` 与 `switch`/`rating`；本组无文本输入控件，不涉及 IME |
| 触摸与指针 | 适用 | 点击、悬停预览、指针拖动、按压反馈 | 通过（部分） | 桌面鼠标点击与刻度交互实测通过；未测移动端真机触摸与手势打断 |
| 异步与生命周期 | 适用 | 切换组件/场景/框架重置销毁重建、`ResizeObserver` 卸载清理、零控制台与网络错误 | 通过 | 6 轮切换全过程 `pageerror`/`console.error`/4xx+ 均为 0 |
| SSR 与 hydration | 不适用 | Labs 独立客户端 iframe 宿主，不输出服务端组件 | 不适用 | `data.ts` 已兼容 Node 侧导入 |
| 弹层与布局 | 适用 | 宽栏与 280 px 窄栏无横向溢出、单选滑动背景与选中行精确对齐、滑块轨道聚焦 4→6 px | 通过 | `check.mjs` 全程 `scrollWidth <= innerWidth + 1`；几何审计确认三端 `dTop=0.27px`、`dHeight=0.27px`、`cbOpacity=0.58`、`trackIdle=4px`/`trackActive=6px` |
| 视觉与适配 | 适用 | 浅色宽栏与深色 280 px 窄栏渲染截屏复核 | 未完全验证（受限） | 截屏已生成至 `.amp/in/orb-backup/controls-captures/`，但本轮调用 `view_media` 时触发 Amp 附件上传配额限制（`Too many attachment upload attempts`），未能完成人工图像目视复核，已用 DOM 几何与计算样式审计兜底 |
| 性能与资源 | 适用 | 三端独立 Vite 构建成功、无外部网络请求 | 通过 | `node labs/iconiq/build.mjs {svelte,react,vue}` 均成功，零失败网络请求 |
| 安全与隐私 | 适用 | 仅本地静态数据，无外部请求、无 `innerHTML` | 通过 | `check.mjs` 确认零失败请求 |
| 类型与依赖 | 适用 | React `tsc`、Vue `vue-tsc`、Svelte `svelte-check --fail-on-warnings` 与三端构建 | 通过 | 三端类型检查均 0 错误 0 警告 |
| 分发与集成 | 部分适用 | 仅打包本组改动文件至 `.amp/in/orb-backup/controls.tgz`，不动原版/共享包/右栏/全局 | 通过（组内） | 全站集成由父线程负责 |

## 5. 验证环境与可重复证据

- 操作系统与浏览器：Linux x64，headless Chromium 159（`~/.agent-browser/browsers/chrome-159.0.8154.59/chrome`），视口 1280×830，DPR 2。
- 工具链：Node 24.22.2、pnpm 12.14.0、Vite 7.3.6（react/original）与 8.1.5（svelte/vue）、Svelte 5.57.2、React 19.2.3、Vue 3.5.45。

| 实际命令 | 预期 | 实际结果与日期 | 证据位置 |
| --- | --- | --- | --- |
| `node labs/iconiq/build.mjs svelte && node labs/iconiq/build.mjs react && node labs/iconiq/build.mjs vue` | 三端单端构建成功 | 通过（2026-12-14） | `labs/iconiq/dist/{svelte,react,vue}/` |
| `apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react` | 0 错误 | 通过（2026-12-14） | `labs/iconiq/react/groups/controls/` |
| `apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue` | 0 错误 | 通过（2026-12-14） | `labs/iconiq/vue/groups/controls/` |
| `apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` | 0 错误 0 警告 | 通过（2026-12-14） | `labs/iconiq/svelte/groups/controls/` |
| `CHROME=... CAPTURES=.amp/in/orb-backup/controls-captures LABS_URL=http://127.0.0.1:5238/ node labs/iconiq/groups/controls/check.mjs` | 纯函数断言 + 6 轮 × 8 控件交互 + 三端 RTL 滑块全通过，0 错误 | 通过（2026-12-14） | `labs/iconiq/groups/controls/check.mjs`、`.amp/in/orb-backup/controls-captures/` |
| 三端 DOM 几何与计算样式脚本（`radiogroup` 滑块偏差、`checkbox` 标签透明度、`slider` 轨道 4→6 px） | 三端均达预期 | 通过（2026-12-14） | `dTop=0.27px`、`cbOpacity=0.58`、`4px→6px` |

## 6. 交付与结论

- **交付归档**：`.amp/in/orb-backup/controls.tgz`（按仓库根路径仅包含本组改后文件与本转换记录）。
- **验证缺口**：
  - `view_media` 人工目视复核新截屏因 Amp 附件上传配额限制未执行（截屏文件已生成，DOM 几何与计算样式全部实测通过）。
  - 未测 Safari、Firefox、移动端真机触摸、真实 `<form>` 提交重置及读屏实听。
  - 若后续希望彻底移除 `IconiqSlider` 中的单值 RTL 键盘补偿，需在共享包 `@valar/react-ui/slider` 与 `@valar/vue-ui/slider` 的 `scalarKeyboard` 中支持 `dir="rtl"`（本轮按范围未动共享包）。
