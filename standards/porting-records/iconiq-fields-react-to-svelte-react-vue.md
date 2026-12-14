# Iconiq Fields 组：React → Svelte、React、Vue

第四轮：[验收记录](iconiq-react-to-svelte-react-vue.md)。第五六轮完成 `fields` 组正式 Valar 组件复用与交互完善（`select` 保持已完成的 `@valar/*-ui/select` 不改）：

- **完全替换主体为正式 Valar 组件**：
  - `select`（已完成未改）：三端直接复用 `@valar/*-ui/select`。
  - `input`：三端主体换为 `@valar/*-ui/input` + `@valar/*-ui/label`，外层保留 `.vlf-shell`、前缀、清空、密码显隐切换与平滑光标（减动/密码/选区自动退回原生光标）。
  - `input-otp`：三端主体换为 `@valar/*-ui/input-otp`（`InputOTP` / `InputOTPGroup` / `InputOTPSeparator` / `InputOTPSlot`）+ `@valar/*-ui/label`，保留 3+3 点状分隔、仅数字校验与粘贴清洗、掩码（`•`）与错误/禁用态；减动模式下禁用光标闪烁动画。
- **部分复用并保留不安全替换项（附说明）**：
  - `combobox`：输入主体换为 `@valar/*-ui/input`，补齐 `Home`/`End` 键导航、滚动跟随与失焦关闭；**未整块替换为 `@valar/*-ui/combobox`**，因为正式 Valar Combobox 是按钮触发 Popover 并在弹层内另起搜索框，而 Iconiq `combobox.tsx` 是触发框内直接编辑搜索（`openOnFocus`、内联清除、Tab/Esc 还原已选标签与跨词描述匹配），整块替换会抹平核心差异并与右栏退化为重复实现。
  - `color-picker`：`popover` 形态弹层换为 `@valar/*-ui/popover`（获得真实弹层、Esc 关闭并归焦触发器、外点关闭），数值输入框换为 `@valar/*-ui/input`，色相/透明度滑条补齐 `Home`/`End` 键；**未整块替换为 `@valar/*-ui/color-picker`**，因为正式 Valar ColorPicker 仅支持 popover 形态，缺少 Iconiq 默认场景要求的 `inline` 形态、`onChange` 与 `onValueCommit` 区分、`ColorDetail` 回调以及吸管不支持时的 `onEyedropperUnsupported` 回调。
- **完善与部分复用**：
  - `autocomplete`：输入与标签换为 `@valar/*-ui/input` + `@valar/*-ui/label`，补齐 `aria-haspopup="listbox"` 与键盘导航 `scrollIntoView({ block: "nearest" })`，保留 IME 组合拦截、Tab 移入清除按钮保持展开及移出组件关闭。
  - `command-palette`：搜索输入与快捷键徽章换为 `@valar/*-ui/input` + `@valar/*-ui/kbd`，修复检索结果仅含禁用项（如“归档”）时错误高亮 `aria-selected="true"` 的问题（新增 `firstEnabledIndex`），补齐 `aria-busy` 与 `role="status"`；**未整块替换为 `@valar/*-ui/command`**，以保留 120ms 防抖异步检索、最近使用置顶去重、IME 拦截与输入/关闭按钮焦点循环。

## 1. 基本信息与范围

- **日期与执行**：2026-12-14，Amp，未独立审阅。遵循 [跨框架组件转换规范](../COMPONENT_PORTING.md)、[内部 Labs 规范](../LABS.md) 与 [组件设计规范](../DESIGN.md)。
- **上游来源**：[edwinvakayil/iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)，MIT 许可（见 `labs/iconiq/original/LICENSE`）。原版文件逐字保留于 `labs/iconiq/original/registry/`，未修改上游源码。
- **范围（7 个组件）**：`autocomplete`（`b-autocomplete.tsx`）、`combobox`（`combobox.tsx`，同功能另有 `b-combobox.tsx`）、`select`（`select.tsx`，同功能另有 `b-select.tsx`、`r-select.tsx`）、`input`（`input.tsx`）、`input-otp`（`input-otp.tsx`）、`color-picker`（`color-picker.tsx`）、`command-palette`（`command-palette.tsx`）。
- **版本与环境**：原版 React 19.2.7、Motion 12.42.0、Base UI React 1.5.0、Radix UI、Lucide React 0.564.0、Tailwind 4.1.18。目标三端为 Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（Composition API `<script setup>`），Node 24.22.2、pnpm 12.14.0。仅客户端 Chromium 对比，不改动正式共享包、registry、全局主题或依赖。

## 2. 能力对照、多来源差异与取舍

共享纯逻辑与本地数据放在 `labs/iconiq/groups/fields/data.ts`（模糊多词匹配、分组、OTP 数字清洗、HEX/RGB/HSL/OKLCH/HSV 色彩换算），作用域样式放在 `labs/iconiq/groups/fields/fields.css`（`.vlf-*` 前缀，使用 Valar 语义 token、内描边焦点 `outline: 1px solid var(--ring); outline-offset: -1px`，响应系统 `prefers-reduced-motion` 与宿主 `html.reduce`）。

| 组件（slug / 来源） | 同功能多来源说明 | Labs 适配版已覆盖能力 | 有意差异与未覆盖缺口 | 现有 Valar 参照（右栏） |
| --- | --- | --- | --- | --- |
| `autocomplete` / `b-autocomplete.tsx` | 上游仅提供 Base UI 版，无无前缀或 Radix 版 | 自由输入文本、分组列表与副说明、实时筛选、匹配计数状态栏、清除按钮、展开/收起按钮、键盘 `↑↓/Home/End/Enter/Esc`、外点关闭、禁用与空列表 | 不依赖 Base UI；未实现自定义 render prop、多行网格（`AutocompleteRow`）及自定义 portal 容器 | `@valar/*-ui/combobox`（现有无独立 Autocomplete 原语） |
| `combobox` / `combobox.tsx` | 另有 `b-combobox.tsx`（基于 Base UI，支持多选 chips）；按约定以无前缀 `combobox.tsx` 为主 | 触发框内直接编辑搜索、标题+副描述、跨词与紧凑模糊匹配、清除已选项、旋转箭头、`openOnFocus`、键盘导航、选中标记、禁用与空列表 | 未移植 `b-combobox.tsx` 的多选 chips 形态与独立 portal 碰撞翻转；未暴露 `className` 透传 | `@valar/*-ui/combobox` |
| `select` / `select.tsx` | 另有 `b-select.tsx`（Base UI）与 `r-select.tsx`（Radix UI）；以无前缀 `select.tsx` 为主 | 分组选项、徽章/图标前缀、键入字母快速定位（typeahead）、键盘 `↑↓/Home/End/Enter/Space/Esc`、关闭后归焦触发器、禁用与空列表 | 原版 `select.tsx` 无 `disabled` 属性，原版对比栏通过容器 `pointer-events: none` 模拟禁用，适配版与右栏原生支持 `disabled`；未做 viewport 碰撞翻转与滚动箭头 | `@valar/*-ui/select` |
| `input` / `input.tsx` | 单一来源（基于 Base UI Input + Motion） | 标签、必填星标、说明、错误校验与 `aria-invalid`/`aria-describedby`、前缀、清除按钮、密码显隐切换、基于测量层的平滑光标（减动/密码/选区自动退回原生光标） | 不复制 Motion 弹簧参数与 `size` 变体；密码按钮用简洁文字标注替代 Lucide 图标，保持零额外图标依赖 | `@valar/*-ui/input` |
| `input-otp` / `input-otp.tsx` | 单一来源（基于 Base UI OTPField + Motion） | 6 位 3+3 点状分隔、单格焦点内描边、自动进位、`Backspace` 回退清除、`←/→/Home/End` 移动、整段粘贴触发 `complete`、掩码模式、错误态与禁用 | 未实现 `size` 变体与逐格弹簧缩放动画；粘贴行为基于剪贴板事件处理 | `@valar/*-ui/input-otp` |
| `color-picker` / `color-picker.tsx` | 单一来源（inline / popover / swatch 三形态） | `inline` 与 `popover` 双形态、预设色块、二维 SV 面板拖动与方向键微调、色相与透明度棋盘滑条、`HEX/RGB/HSL/OKLCH` 实时转换与直接输入、复制反馈、吸管及不支持降级回调、`change` 与 `commit` 区分、隐藏表单字段 `name`、禁用 | 未提供 `swatch` 圆形触发形态与分通道 R/G/B 独立输入框（保留整行格式输入）；RGB→HSV 保留浮点色相以确保 `#3B82F6` 往返无 1 级偏差 | `@valar/*-ui/color-picker` |
| `command-palette` / `command-palette.tsx` | 单一来源（基于 Radix Dialog + Motion + `next/navigation` + `next-themes`） | 触发按钮与 `⌘K`/`Ctrl+K` 全局切换、模态弹层、分组搜索过滤、最近使用分组自动置顶、120ms 防抖本地异步检索与加载态、禁用项跳过、快捷键徽章、底部键盘引导、`onSelect`/`onNavigate` 回调 | 未接入 `next-themes` 主题切换分组（`showThemeGroup=false`），无跨页面路由跳转（仅记录 `navigate` 事件），未持久化最近使用至 `localStorage` | `@valar/*-ui/command` |

## 3. 逐项验收与实测证据

- **测试环境**：2026-12-14，Linux Chromium（`~/.agent-browser/browsers/*/chrome`），DPR 2，视口 `1280×860`，本地静态服务 `http://127.0.0.1:5238/`。
- **构建与类型检查**：
  - `node labs/iconiq/build.mjs svelte` / `react` / `vue`：三端独立构建全部通过。
  - `apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit`：0 错误。
  - `apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit`：0 错误。
  - `apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings`：0 错误、0 警告。
- **自动化真实交互（`labs/iconiq/groups/fields/test-fields.mjs`）**：
  - 纯函数单测通过（模糊多词匹配、OTP 清洗、HEX/HSV/OKLCH/HSL 色彩换算与透明度格式化）。
  - 浏览器矩阵 **42/42 全部通过**（7 组件 × 3 框架 `svelte`/`react`/`vue` × 2 环境 `light/wide` 与 `dark/280px/reduce`）。每轮均核对三栏挂载就绪、版本号、无控制台/页面错误、无 4xx/5xx、无外部网络请求、280px 无横向溢出；并新增校验正式 Valar `data-slot="input"` / `data-slot="input-otp-slot"` / `data-slot="kbd"`、`combobox` `Home`/`End`、`input-otp` 掩码 `•` 与禁用/错误态、`color-picker` popover `Escape` 归焦触发器、`command-palette` 仅命中禁用项时不选中且不执行。
- **视觉截图核验（`view_media`）**：
  - 检视 `input`（浅色）、`input-otp`（浅色与深色 280px 窄屏）、`combobox`（浅色）、`color-picker` popover 展开态（浅色）、`command-palette` 展开态（浅色）截图，确认无双边框、无遮挡事件日志、无裁切溢出。
  - **原版已知基线现象**：在 280px 窄屏下，Iconiq 原版 `input-otp` 与 `color-picker` 存在横向溢出；Valar 适配版与参照版均为 280px 无溢出。

| 维度 | 状态与说明 |
| --- | --- |
| 状态与数据 | 通过：7 组件三端可控/非受控更新、事件日志与边界态均通过自动化验证 |
| 表单语义 | 部分通过：已验证 `color-picker` 隐藏字段 `name`/`value`、`input` 的 `required`/`aria-invalid`/`aria-describedby` 与 `disabled`；未验证原生 `<form>` 提交与 `reset` |
| 键盘与焦点 | 通过：覆盖 `↑↓/Home/End/Enter/Esc`、`Ctrl+K`、OTP `Backspace` 与方向键、内描边焦点；未测 macOS 真机 `⌘K` |
| 无障碍 | 部分通过：已核对 `combobox`/`listbox`/`option`/`dialog`/`slider`/`alert` ARIA 角色与状态；未测真实读屏器与强制高对比度 |
| 触摸与移动设备 | 未测：仅桌面 Chromium 指针/键盘自动化，未测真机触摸与软键盘 |
| 减动与主题 | 通过：浅深双主题及 `reduce` 模式（平滑光标关闭、弹窗无动画）均实测通过 |
| SSR 与 hydration | 不适用：Labs 独立客户端对比页，不输出服务端组件 |
| 跨浏览器 | 未测：仅 Linux Chromium，未测 Safari / Firefox |

## 4. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) node labs/iconiq/groups/fields/test-fields.mjs
```

## 5. 交付判断

**Fields 组 7 个组件的内部 Labs 三端对照移植已完成并验证，可交付父线程集成评审；尚未经过独立审阅、真机触摸、读屏器及跨浏览器验收，不作为晋升正式组件库的授权。**
