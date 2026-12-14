# Iconiq actions 组：React → Svelte、React、Vue

## 1. 基本信息与范围

- **日期与责任人**：2026-12-14，Amp（未独立审阅）。
- **范围**：Valar Labs `actions` 组共 8 个交互组件：`button`、`button-group`、`flux-button`、`radial-button`、`icon-bar`、`theme-toggle`、`tabs`、`breadcrumbs`。
- **真实来源**：[edwinvakayil/iconiq](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574)（MIT 许可，见 `labs/iconiq/original/LICENSE`）。本组原版入口均从 `labs/iconiq/original/registry/{button,button-group,flux-button,radial-button,icon-bar,theme-toggle,tabs,breadcrumbs}.tsx` 直接导入运行，不修改原版源码。
- **多底层同功能来源说明**：
  - `button`：来源仓库同时存在 `b-button.tsx`（基于 `@base-ui/react/button`，额外包含 loading 态与 Base UI render 组合）。本组按集成约定以无前缀 `button.tsx` 为主来源；加载态异步流能力由同组 `flux-button` 覆盖。
  - `tabs`：来源仓库同时存在 `b-tabs.tsx`（`@base-ui/react/tabs`）与 `r-tabs.tsx`（`@radix-ui/react/tabs`）。无前缀 `tabs.tsx` 本身基于 `@radix-ui/react-tabs`，提供 `pill` / `underline` 双外观、`horizontal` / `vertical` 方向、`icon`、`badge` 与 `animateContent`，本组以 `tabs.tsx` 为准。
- **目标版本与环境**：Svelte 5.57.2（runes）、React 19.2.3（hooks + StrictMode）、Vue 3.5.45（`<script setup>`），中栏适配版与右栏参考版均直接复用同框架正式 `@valar/{svelte,react,vue}-ui/*`（0.1.0），原版使用 React 19.2.7 + Motion 12.42.0 + Base UI / Radix UI + Lucide React 0.564.0。运行环境为 Node 24.22.2、pnpm 12.14.0、Linux Chromium。仅客户端对比验收，不声明 SSR 或正式包发布。

## 2. 能力对照、正式组件复用程度与取舍

| 组件 | 正式 Valar 复用程度 | 三端 Labs 适配合同 | 不安全替换说明与已知缺口 |
| --- | --- | --- | --- |
| `button` | **主体完整复用**：`@valar/*-ui/button`（`Button`） | 以正式 `Button` 为主体承载 6 变体、尺寸、主题色与边界内描边焦点，仅叠加指针原点波纹、`data-pressed` 按压反馈与 `ResizeObserver` 宽度过渡（`animateSize`） | 不复制原版弹簧物理参数，改用 CSS 过渡并受 `html.reduce` 与系统减动控制；`link` 变体与减动模式不生成波纹；未做 `unstyled` 尺寸与任意 `ref` 透传 |
| `button-group` | **部分复用**：连接按钮组主体完整复用 `@valar/*-ui/button-group`（`ButtonGroup`、`ButtonGroupText`）+ `Button`；`SegmentedControl` 保留原生 `radiogroup` 滑块 | 连接按钮组直接使用正式 `ButtonGroup` + `ButtonGroupText` + `Button`；分段控制保留 `radiogroup`、滑动选中块、隐藏 `<input name>`、禁用跳过与 RTL 方向键 | `SegmentedControl` 未强行替换为正式 `ToggleGroup(type="single")`（React/Vue 下点击已选项会取消选中且滑块与首尾圆角冲突）或 `RadioGroup`（圆形单选点而非分段胶囊）；未单独封装 `IconButton` 子变体 |
| `flux-button` | **组合完整复用**：`@valar/*-ui/button`（`Button`） | 以正式 `Button` 为主体，组合四阶段异步状态机（`idle` → `loading` → `success` → `shrinking` → `idle`）、隐藏测量宽度过渡、`aria-busy` / `aria-disabled` / `aria-live="polite"`、代际计数防竞态、异常回退与卸载清理 | 未暴露 4 档 `size` / 6 档 `variant` 组合参数（对比页演示主样式）；宽度变化改用 CSS 过渡，减动模式跳过 `shrinking` 延迟直接回位 |
| `radial-button` | **组合完整复用**：`@valar/*-ui/button`（`Button variant="outline"`） | 以正式 `outline` `Button` 为主体，叠加四角最大直径算法、指针坐标原点、键盘中心原点、语义 token 前景/背景反色、`data-pressed` 与 `loading`（`aria-busy`）锁定 | 颜色严格遵循 Valar 语义 token（`--foreground` / `--background`）而非原版硬编码色值；减动模式直接切换填充状态 |
| `icon-bar` | **子项完整复用**：`@valar/*-ui/toggle`（`Toggle variant="outline"`） | 外层保留 `role="toolbar"` 与方向键/Home/End（含 RTL）焦点导航，每个按钮项复用正式 `Toggle` 提供 `<button aria-pressed>` 与主题焦点，叠加悬停/`:focus-visible` 预览与标签宽度展开 | 未替换为右栏 `ToggleGroup(type="single")`：React（Radix）与 Vue（Reka）下 `ToggleGroup(type="single")` 输出 `role="radio"` / `aria-checked`，会破坏 `toolbar` + `aria-pressed` / `aria-expanded` 语义与测试；未做非受控/受控双模式热切换 |
| `theme-toggle` | **主体完整复用**：`@valar/*-ui/toggle`（`Toggle`） | 以正式 `Toggle` 为按钮主体承载按压态、`aria-pressed`、`disabled` 与焦点，叠加药丸轨道、`sm`/`md`/`lg` 三尺寸、滑块位移（兼容 RTL）与日月图标旋转过渡 | 未替换为右栏 `Switch`：正式 `Switch` 输出 `role="switch"` / `aria-checked`、仅支持 `sm`/`default` 两尺寸，且 React/Svelte 版 `Switch` 不支持 `children` 插槽，无法在滑块内渲染旋转日月图标；对比页关闭 `localStorage` 持久化与 `document.documentElement` 写入 |
| `tabs` | **主体完整复用**：`@valar/*-ui/tabs`（`Tabs`、`TabsList`、`TabsTrigger`、`TabsContent`） | 由正式 `Tabs` 套件负责 WAI-ARIA 关联、方向键/Home/End、RTL 循环与禁用跳过，叠加 `ResizeObserver` 驱动的胶囊/下划线滑动指示器、图标角标与面板入场淡入 | `TabsList` 统一使用正式 `variant="default"` / `"line"`（替代自定义 `data-variant="underline"`），指示器仍标 `data-variant="pill"` / `"underline"`；未实现 `fullWidth` 与开发期无效 `value` 警告 |
| `breadcrumbs` | **主体完整复用**：`@valar/*-ui/breadcrumb`（全部 7 个子件）+ `@valar/*-ui/dropdown-menu`（`DropdownMenu*`）+ `ActionButton`（基于 `Button`） | 面包屑结构、分隔符（含 RTL 翻转）、省略号图标与折叠下拉菜单全部替换为正式 `Breadcrumb*` + `DropdownMenu*`，保留 `maxItems` 自动折叠、长文本截断、`title` 提示、页内跳转重置与 `application/ld+json` 输出 | 折叠菜单高亮与动效沿用正式 `DropdownMenu` 而非 Motion `layoutId` 弹簧；未实现动态增删项的 `AnimatePresence` 退场位移 |

### 共享结构与文件变更范围

- 仅修改 `labs/iconiq/{react,vue,svelte}/groups/actions/`、`labs/iconiq/groups/actions/{actions.css,verify.mjs}` 与本转换记录；未修改原版、共享包、右栏参考分支或全局文件，无删除文件。
- `labs/iconiq/groups/actions/actions.css`：全部使用 `.act-*` 作用域前缀，移除了与正式 `Button`、`ButtonGroup`、`Breadcrumb`、`DropdownMenu` 重复的基础外观规则，仅保留差分交互与动画样式，并同时响应 `html.reduce` 与 `@media (prefers-reduced-motion: reduce)`。

## 3. 逐项验收

2026-12-14，Linux Chromium（Playwright）、1280×830、DPR 2。下述通过仅代表已执行场景。

| 维度 | 结论与实测证据 |
| --- | --- |
| 正式组件复用验证 | 通过：`verify.mjs` 在 Svelte / React / Vue 三端中栏显式校验正式 Valar `data-slot` 节点挂载（`button`、`button-group`、`button-group-text`、`toggle`、`tabs`、`tabs-list`、`breadcrumb` 等）与 `button` 中右栏等高。 |
| 状态与数据 | 通过：`verify.mjs` 在三端逐一操作原版、适配版与参考栏全部 8 个组件，验证点击日志、`button` 宽度增长、`button-group` 单选与隐藏字段 `period` 更新、`flux-button` 四阶段流转与失败回退、`radial-button` 悬停填充与加载态、`icon-bar` 展开/取消、`theme-toggle` 状态翻转与三尺寸、`tabs` 面板切换、`breadcrumbs` 折叠菜单跳转/重置/空路径与 JSON-LD。 |
| 表单语义 | 部分通过：核对 `SegmentedControl` 隐藏 `<input name="period">` 随选中值更新且禁用时不输出；未测真实 `<form>` 提交与原生 `reset`。 |
| 键盘与焦点 | 通过：验证 `SegmentedControl` `ArrowLeft` 跳过禁用项、`tabs`（由正式 `@ui-sdk/*/tabs` 驱动）`ArrowRight` 跳过禁用项、`breadcrumbs` 折叠菜单（由正式 `DropdownMenu` 驱动）打开与选中；全部控件保留边界内描边焦点。未测 macOS VoiceOver 读屏快捷键。 |
| 无障碍 | 通过：核对 `radiogroup`/`radio`、`toolbar`/`aria-pressed`/`aria-expanded`、`aria-busy`/`aria-live="polite"`、`tablist`/`tab`/`tabpanel`、`role="menu"`/`menuitem`、`aria-current="page"`。未测真实读屏播报与高对比强制色模式。 |
| 国际化与 RTL | 通过：在 `tabs`（underline）等场景开启 RTL 核对无横向溢出与方向箭头逻辑；全中文标签正常显示与截断。未测真实中文输入法。 |
| 触摸与指针 | 通过：实测点击与悬停（`radial-button` 径向填充、`icon-bar` 展开、按钮点击波纹）。未测真机触摸屏与系统手势中断。 |
| 异步与生命周期 | 通过：`flux-button` 正常异步完成、失败回退与忙碌期锁定均通过，卸载清理计时器已实现。未做长时间内存剖析。 |
| SSR 与 hydration | 不适用：Labs 对比页为纯客户端独立构建，不输出服务端渲染组件。 |
| 布局与视觉 | 通过：三端全部场景在常规宽与窄屏（280 px）下横向溢出 `<= 2px`；人工审阅 7 张实拍截图（`button-light`、`button-group-light`、`button-group-dark-compact`、`icon-bar-react`、`theme-toggle-vue-dark`、`tabs-svelte-light`、`breadcrumbs-svelte-light`），确认三栏视觉一致、深色可读、指示器落位准确且无裁切遮挡。未测 Safari / Firefox 与 200% 页面缩放。 |
| 类型与构建 | 通过：`node labs/iconiq/build.mjs {svelte,react,vue}` 全部成功；`tsc -p labs/iconiq/react`、`vue-tsc -p labs/iconiq/vue`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均为 0 错误 0 警告。 |
| 隔离与依赖 | 通过：未改动任何正式组件、主题、全局样式、根依赖、右栏参考分支或 registry；无控制台错误、页面异常或 4xx/5xx 请求。 |

## 4. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs svelte
node labs/iconiq/build.mjs react
node labs/iconiq/build.mjs vue
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) node labs/iconiq/groups/actions/verify.mjs
```

本地入口：`http://127.0.0.1:5238/?demo=button`（可替换任意 `actions` 组 slug）。

## 5. 交付判断

**`actions` 组第五六轮三端正式 Valar 组件原生改造与浏览器验证完成，可交付父线程集成。** 仍存在的边界缺口：`SegmentedControl` 保留原生 `radiogroup` 滑块、`icon-bar` 复用 `Toggle` 而非 `ToggleGroup(type="single")`、`theme-toggle` 复用 `Toggle` 而非 `Switch`（详见第 2 节）；`theme-toggle` 未在对比页中启用全局文档写入与 `localStorage` 持久化；未覆盖真实 `<form>` 提交/重置、真实移动触摸设备、Safari/Firefox、200% 缩放及真实读屏软件测试。
