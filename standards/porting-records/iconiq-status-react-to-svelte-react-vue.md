# Iconiq Status 组：React → Svelte、React、Vue

## 1. 基本信息与范围

- **日期与执行者**：2026-12-14，Amp（未独立审阅）。
- **来源仓库与版本**：[edwinvakayil/iconiq](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)（MIT，许可见 `labs/iconiq/original/LICENSE`）。
- **本组范围（11 个组件）**：`alert`、`avatar`、`badge`、`banner`、`verified-badge`、`status-dot`、`skeleton`、`spinner`、`progress`、`separator`、`favicon-badge`。
- **同功能多底层来源处理**：
  - `avatar`：优先采用无前缀复合版 `avatar.tsx`（基于 `@base-ui/react/avatar`，含 `AvatarGroup`、`AvatarGroupCount`、`AvatarBadge`、`getAvatarInitials` 与内置 `AvatarTooltip`）。`b-avatar.tsx` / `r-avatar.tsx` 为单节点动画头像（弹簧悬停上浮/按压、图片加载渐显），未作为本组主入口，差异在下表说明。
  - `progress`：无无前缀文件，选用 `b-progress.tsx`（`@base-ui/react/progress`）。`r-progress.tsx`（`@radix-ui/react-progress`）对外属性、线性/环形视觉和不定态行为一致，仅底层原语与 `value/max` 归一化方式不同。
  - `separator`：无无前缀文件，选用 `b-separator.tsx`（`@base-ui/react/separator`）。`r-separator.tsx`（`@radix-ui/react-separator`）仅 `decorative` 无障碍属性挂载方式不同（Base UI 手动设置 `role="presentation"` / `aria-hidden`，Radix 原生支持 `decorative` 属性）。
- **目标版本与运行环境**：Svelte 5.57.2（runes）、React 19.2.3（hooks，StrictMode）、Vue 3.5.45（`<script setup>`）、Valar 0.1.0 原语与语义 token，Node 24.22.2 / pnpm 12.14.0。仅浏览器客户端（Chromium），不更改正式组件、全局主题、依赖或 registry。

## 2. 能力对照与 3. 状态设计

共用纯计算函数、本地内联 SVG 数据与作用域样式位于 `labs/iconiq/groups/status/{data.ts,status.css}`（所有样式限定 `.vs-*` 前缀，不污染宿主）。三端分别提供原生可复用组件，并在第五六轮中将中栏 9 项基础组件主体尽量直接建立在各自正式 `@valar/{svelte,react,vue}-ui` 组件之上，同时补齐 `banner` 与 `favicon-badge` 能力：
- Svelte：`labs/iconiq/svelte/groups/status/Valar*.svelte` + `Demo.svelte`
- React：`labs/iconiq/react/groups/status/StatusComponents.tsx` + `Demo.tsx`
- Vue：`labs/iconiq/vue/groups/status/Valar*.vue` + `Demo.vue`
- 原版：`labs/iconiq/original/groups/status/Demo.tsx`（直接引入 `../../registry/*`，未改动）

### 正式 Valar 组件真实复用程度（第五六轮）

| 组件 | 复用程度 | 三端主体复用入口 | 不安全或未替换部分的说明 |
| --- | --- | --- | --- |
| `alert` | **直接复用** | `@valar/{svelte,react,vue}-ui/alert`（`Alert`、`AlertTitle`、`AlertDescription`、`AlertAction`） | 无；五种外观以 `data-tone` 扩展语义色，避免与正式 `Alert` 的 `appearance="connection"` 冲突 |
| `avatar` | **直接复用** | `@valar/{svelte,react,vue}-ui/avatar`（`Avatar`、`AvatarImage`、`AvatarFallback`、`AvatarBadge`、`AvatarGroup`、`AvatarGroupCount`） | Tooltip 保留轻量相对定位气泡（即时响应 hover/focus/Esc，不依赖浮层延迟与 Portal） |
| `badge` | **直接复用** | `@valar/{svelte,react,vue}-ui/badge`（`Badge`） | 流光、呼吸状态点、点击激活与关闭按钮作为子层组合在正式 `Badge` 内 |
| `skeleton` | **直接复用** | `@valar/{svelte,react,vue}-ui/skeleton`（`Skeleton`） | 正式 `Skeleton` 不接收子元素且固定 `aria-hidden="true"`，故外层 `.vs-skeleton` 承担圆角、非装饰 `role="status"` 与 `shimmer` 遮罩层，内部直接挂载正式 `Skeleton` 作为占位基底 |
| `separator` | **直接复用** | `@valar/{svelte,react,vue}-ui/separator`（`Separator`） | 含 `SeparatorLabel` 两侧分隔线均直接复用正式 `Separator`；虚线/点线通过作用域样式扩展 |
| `spinner` | **部分直接复用** | `ring` 形态直接复用 `@valar/{svelte,react,vue}-ui/spinner`（`Spinner`） | 正式 `Spinner` 仅为单旋转图标（`LoaderCircle`），不含 `dots` 三点跳动与 `matrix` 5×5 对角波纹，这两种形态保留原生实现 |
| `progress` | **部分直接复用** | 线性 `default`（含不定态）直接复用 `@valar/{svelte,react,vue}-ui/progress`（`Progress`） | 正式 `Progress` 仅支持线性条与 `project` 纯文本百分比，不含环形 SVG 仪表，故 `circular` 形态保留原生 SVG 实现 |
| `status-dot` | **未替换（保留原生）** | 无正式独立 `StatusDot` 组件 | 不强行套用正式 `Badge`：正式 `Badge` 带 `overflow-hidden` 与胶囊内边距/边框，会裁切双环扩散波纹且改变裸点布局语义 |
| `verified-badge` | **未替换（保留原生）** | 无正式独立 `VerifiedBadge` 组件 | 不强行套用正式 `Badge`：正式 `Badge` 带有 `[&>svg]:size-3!` 强制覆盖直属 SVG 尺寸为 12px 且为文字胶囊语义，会破坏 18/22/28/34px 扇贝印章 `role="img"` |
| `banner` | **独立完善（保留原生）** | 无正式独立 `Banner` 组件 | 正式 `Alert` 为卡片网格表面，与通栏渐变横幅 `bar → pill` 变形冲突；本轮补齐四色对应图标、自定义/隐藏图标、`actionHref` 链接箭头、受控/非控 `open`、`fixed`、`aria-live="polite"` 与窄屏换行 |
| `favicon-badge` | **独立完善（保留原生）** | 无正式独立 `FaviconBadge` 组件 | 正式 `Avatar` 由底层 SDK 接管单图加载并固定 `object-cover`，会与多候选 URL 探测状态机及 `object-contain` 内边距冲突；本轮补齐 `candidates` 多源回退队列、`isLikelyDefaultFavicon`、代际防竞态、缓存图 `img.complete` 同步检测与加载脉动遮罩 |

| 组件 | 来源核心能力 | Labs 三端合同与实现 | 有意差异与未覆盖项 |
| --- | --- | --- | --- |
| `alert` (`alert.tsx`) | 5 种外观、inline/toast、`timeout` 自动关闭且悬停/聚焦/页面隐藏暂停、Esc 关闭、`AlertTitle`/`Description`/`Action` | 三端基于正式 `Alert`/`AlertTitle`/`AlertDescription`/`AlertAction` 实现 5 外观、可控/非控 `open`、剩余时长暂停/恢复、Esc 关闭、`role="alert"` / `role="status"` 与内描边焦点 | 未实现跨节点 `createPortal` 视口四角固定与全局 toast 堆叠注册表；以语义色与 CSS 淡入替代 Framer Motion 模糊弹簧 |
| `avatar` (`avatar.tsx`) | 3 档尺寸、`AvatarGroup`/`GroupCount`、4 种 `AvatarBadge` 状态、自动 2 字首字母回退、悬停/聚焦 Tooltip | 三端基于正式 `Avatar`/`AvatarImage`/`AvatarFallback`/`AvatarBadge`/`AvatarGroup`/`AvatarGroupCount` 实现 `getAvatarInitials`、图片失败回退、尺寸/角标、组叠放与键盘/指针 Tooltip（Esc 收起） | Tooltip 为相对定位上浮气泡，未做全视口 4 方向碰撞翻转与 Portal；未合并 `b-avatar`/`r-avatar` 的弹簧按压与高光层 |
| `badge` (`badge.tsx`) | `default`/`dot` 双变体、语义色、3 档尺寸、流光扫描、呼吸状态点、点击+键盘 Enter/Space、可关闭按钮 | 三端基于正式 `Badge` 完整实现双变体、6 种语义色、3 尺寸、流光/呼吸点、键盘激活与阻止冒泡的关闭按钮 | 未提供 `asChild` Slot 透传与 17 色全色板（保留核心语义色与紫色），改用 Valar 语义 token |
| `banner` (`banner.tsx`) | 4 种色调、光晕扫描、右侧操作/链接与关闭按钮、点击操作后 `bar → pill` 变形确认胶囊并按 `morphDuration` 自动关闭 | 三端完整实现 4 色调与对应图标、自定义/隐藏图标、光晕扫描、`actionHref` 链接与悬停箭头位移、受控/非控 `open`、`fixed`、变形确认胶囊（`data-phase="pill"`、`role="status"`、`aria-live="polite"`）及定时关闭/常驻（`0`） | 用 CSS 过渡替代 Framer Motion `layout` 弹簧与模糊交叉淡入；演示中未启用 `fixed` 吸顶以免遮挡对比壳层 |
| `verified-badge` (`verified-badge.tsx`) | 12 瓣扇贝 SVG、品牌/金/中性三色、3 档+自定义像素尺寸、动态对勾线宽、遮罩斜向流光、`decorative` 开关 | 三端 1:1 保留扇贝路径、尺寸/线宽公式、CSS mask 流光及 `role="img"` / `aria-hidden` 切换 | 使用纯 CSS mask 动画替代 Framer Motion，减动下直接隐藏流光层 |
| `status-dot` (`status-dot.tsx`) | `state`（5 部署态）或 `tone`（5 语义色）、双环错相波纹、3 尺寸、`showLabel`/`label`/`inline`、`role="status"` | 三端共用 `resolveStatusDotConfig`，完整实现双环波纹、状态切换与实时播报语义 | 颜色改用 Valar 语义色，未动态注入 `<style>` 标签（改由作用域 CSS 提供） |
| `skeleton` (`skeleton.tsx`) | `shimmer`/`fade` 双动效、5 档圆角、`animate`、`decorative` 与 `role="status"` 切换、预设组合 | 三端以正式 `Skeleton` 为基底，实现双动效、5 档圆角、装饰/状态无障碍切换与头像/文本/按钮组合演示 | 预设组件在演示中直接通过组合参数表达，未单独导出 `SkeletonAvatar`/`Text`/`Button` 包装名 |
| `spinner` (`spinner.tsx`) | `ring` / `dots` / `matrix`（5×5 对角相位波纹）3 形态、3 尺寸、`decorative` / `role="status"` | 三端 `ring` 直接复用正式 `Spinner`，`dots` 与 `matrix`（25 格对角相位公式）原生实现全部 3 尺寸 | 适配版在系统减动与 `html.reduce` 下停止连续动画；原版 `spinner.tsx` 未响应减动，按原样保留 |
| `progress` (`b-progress.tsx`) | 线性与环形双形态、`value=null` 不定态、自定义 `min/max`、4 色调、3 尺寸、标题/说明/数值展示 | 三端线性形态直接复用正式 `Progress`，环形形态原生 SVG 实现；支持不定态、区间归一化、平滑 CSS 过渡与完整 `aria-value*` 属性 | 环形中心默认带 `%`（原版未传 `formatValue` 时显示纯数字如 `64`）；未复刻弹簧物理数值跳动 |
| `separator` (`b-separator.tsx`) | 水平/垂直、`line`/`dashed`/`dotted`、4 色调、4 间距、`decorative` 语义切换、`SeparatorLabel` | 三端直接复用正式 `Separator` 实现全部线型、方向、色调、间距、语义角色与居中标签分隔条 | 未提供 `inset` 负外边距偏移 |
| `favicon-badge` (`favicon-badge.tsx`) | `extractDomain` 域名解析、多候选 URL 轮询、`idle`/`loading`/`success`/`error` 状态机、失败回退地球图标、3 尺寸、可选可见/读屏标签 | 三端完整实现域名解析、多候选回退队列（`candidates` + `resolveFaviconCandidates` + `isLikelyDefaultFavicon`）、代际防竞态、缓存图同步检测、加载脉动遮罩、失败回退与无障碍名称；演示中 `fallback` 场景已实测“首源失败 → 次源本地 SVG 成功”且 0 外部请求 | 默认 `resolveRemote=false` 不向 Google/DuckDuckGo 发起外部请求（遵守零外部请求约束）；线上远端多源探测需在允许外网的环境中开启 `resolveRemote` 单独验证 |

## 4. 逐项验收

2026-12-14（第五六轮复验），Linux Chromium（`agent-browser` 内置 Chrome 159）、1280×860、DPR 2。测试脚本为 `labs/iconiq/groups/status/check.mjs`。

| 维度 | 适用性、实测与结论 |
| --- | --- |
| 状态与数据 | 通过：3 框架 × 11 组件（33 组）全部挂载就绪。除原有全部交互断言外，新增校验中栏真实渲染正式 Valar 组件 `data-slot`（`alert`/`alert-title`/`alert-description`/`alert-action`、`avatar-group`/`avatar`/`avatar-badge`/`avatar-group-count`、`badge`、`skeleton`、`spinner`、`progress`/`progress-indicator`、`separator`），以及 Banner `actionHref="#release-notes"` 链接点击、FaviconBadge 多候选失败转成功恢复（`fallback-load`）。 |
| 表单语义 | 不适用：本组 11 个组件均为状态反馈与展示类组件，不包含表单提交字段。 |
| 键盘与焦点 | 通过：实测 Alert 按 `Escape` 关闭、Avatar 聚焦弹出 Tooltip、Badge 聚焦按 `Enter` 触发点击事件；所有可聚焦控件使用内描边焦点（`outline-offset: -1px`）。未做全套 Tab 序列审计。 |
| 无障碍 | 通过：核对 `role="alert"` / `role="status"` / `role="progressbar"` / `role="separator"` / `role="tooltip"` / `role="img"`、`aria-valuenow`、`aria-orientation`、`aria-live="polite"` 与 `aria-hidden`。未测真实读屏器播报与强制高对比度模式。 |
| 输入法与国际化 | 部分验证：核对中文标签与 RTL 切换（`status-dot`、`progress` 在 `rtl=1` 下无溢出）；无文本输入控件，输入法组合不适用。 |
| 触摸与指针 | 通过：实测指针点击、链接点击、按钮切换与状态变化；未测真机触摸屏。 |
| 异步与生命周期 | 通过：实测 Banner `morphDuration` 定时关闭、FaviconBadge 多候选本地图片失败回退与恢复、框架切换卸载无控制台报错；未测长时内存剖析。 |
| SSR 与 hydration | 不适用：Labs 为独立客户端预览，不输出服务端组件。 |
| 弹层与布局 | 通过：三栏在 1280×860 与窄屏 280 px 下均无横向溢出（`scrollWidth <= innerWidth + 1`）；人工逐张检查 10 张关键状态截图（`alert-open`、`avatar-fallback`、`badge-open`、`banner-bar`、`banner-pill`、`banner-variants`、`skeleton-open`、`spinner`、`progress-linear`、`separator-open`、`favicon-fallback`、`status-dot-dark-compact-reduce-rtl`、`progress-vue-dark-compact`）确认中栏无遮挡、裁切或错位。 |
| 视觉与适配 | 通过：实测浅色常规与深色 + 窄屏 280 px + 减动 + RTL；核对减动下 `.vs-status-dot-ripple` 计算样式为 `display: none`。未测 Safari、Firefox 与页面 200% 缩放。 |
| 性能与资源 | 通过：四个单端 Vite 构建均通过（`original`、`svelte`、`react`、`vue`），未新增任何第三方依赖。 |
| 安全与隐私 | 通过：全程监听浏览器网络请求，**外部网络请求数为 0**；所有头像与站点图标均为本地内联 SVG data URI。 |
| 类型与依赖 | 通过：React `tsc`、Vue `vue-tsc`、Svelte `svelte-check --fail-on-warnings` 均 0 错误 0 警告；未改动仓库任何依赖、锁文件、原版、共享包、右栏或全局样式。 |
| 分发与集成 | 通过：仅修改 `labs/iconiq/groups/status/{data.ts,status.css,check.mjs}`、`labs/iconiq/{react,vue,svelte}/groups/status/*`（仅中栏）与本记录，已按根路径打包为 `.amp/in/orb-backup/status.tgz`。 |

## 5. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
pnpm --filter @valar/svelte-ui... --filter @valar/react-ui... --filter @valar/vue-ui... --if-present build
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238 --portal
export CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1)
CAPTURES=.amp/in/orb-backup/status-captures node labs/iconiq/groups/status/check.mjs
```

## 6. 交付判断

**Labs 内部对比与三框架移植已完成并验证通过，可交由父线程集成评审；尚未进入正式组件库发布流程。** 已知缺口集中在：Alert 视口四角 Portal 堆叠、Avatar Tooltip 四向碰撞翻转、FaviconBadge 线上多源回退探针（因零外部请求约束未联网验证），以及 Safari/Firefox 与真实读屏器测试。
