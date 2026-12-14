# Iconiq Chat 组：React → Svelte、React、Vue

## 1. 基本信息与范围

2026-12-14，Amp，未独立审阅。按[跨框架组件转换规范](../COMPONENT_PORTING.md) 1.0、[Labs 接入规范](../LABS.md) 和任务分配，在 `labs/iconiq` 内完成 Iconiq `chat` 组 5 个组件（`ai-input`、`message`、`reasoning-steps`、`streaming-text`、`thinking-indicator`）的三框架原生移植与对比入口。

- **真实来源**：[edwinvakayil/iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry) 下的 `ai-input.tsx`（含 `b-switch.tsx`）、`message.tsx`、`reasoning-steps.tsx`、`streaming-text.tsx`、`thinking-indicator.tsx`，MIT 许可保留于 `labs/iconiq/original/LICENSE`。
- **原版运行环境**：React 19.2.7、Motion 12.42.0、`@base-ui/react` 1.5.0、`lucide-react` 0.564.0、Tailwind CSS 4.1.18、Vite 7.3.6（独立 `labs/iconiq/original/pnpm-lock.yaml`）。
- **目标环境**：Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 `<script setup>`、Valar 0.1.0 共享原语（`Button`、`Switch`、`Textarea`、`Message`、`Bubble`、`Trace`、`Spinner`）、Tailwind CSS 4.3.3 与各自 `theme.css`、Node 24.22.2 / pnpm 12.14.0。
- **范围边界**：仅客户端浏览器对比，不修改正式组件、API、主题、全局样式、依赖或 registry，不声明正式发布。

## 2. 能力对照与状态设计

共用纯数据、分词与减动监听位于 `labs/iconiq/groups/chat/chat-data.ts`，作用域样式位于 `labs/iconiq/groups/chat/chat.css`（全量 `.vchat-*` 前缀，使用语义 token、内嵌 1px `var(--ring)` 焦点，同时响应系统 `prefers-reduced-motion: reduce` 与 `html.reduce`）。三端各自维护原生组件渲染与状态，未复用源运行时或 Motion。

| 组件 | 正式 Valar 组件复用程度 | Labs 三端合同与验收 | 有意差异与保留不替换原因 |
| --- | --- | --- | --- |
| `message` | **主体全部复用**：三端 `ChatMessage` 直接组合正式 `MessageGroup`、`Message`、`MessageAvatar`、`MessageContent`、`MessageHeader`、`MessageFooter`、`Bubble`、`BubbleContent`（`primary`→`default`、`default`→`muted`、`ghost`→`ghost`） | 支持 `start`/`end` 反转、尾角侧滑缩放入场（`animated=false` 静态历史）、正式 `MessageAvatar` 自带页脚上移、三种气泡变体与动态新增回复/发送；右栏对照静态 `Message` + `Bubble` | 入场采用 CSS 关键帧平滑曲线而非 Motion 弹簧；仅通过 `.vchat-msg-group` / `.vchat-msg` 叠加横向裁切滚动容器与入场动画 |
| `reasoning-steps` | **主体全部复用**：三端 `ReasoningSteps` 直接组合正式 `Trace`、`TraceCollapsible`、`TraceCollapsibleTrigger`、`TraceCollapsibleContent`、`TraceLine`、`TraceTitle`、`TraceDescription`（根面板与嵌套详情均复用）及正式 `Badge`（来源标签） | 支持受控/非受控展开、自动计秒与固定时长、`pending` 隐藏与“推进步骤”状态流转、折叠态进行中预览、`TraceLine status="running"` 标题微光、嵌套详情折叠、来源 `Badge` 与本地内联 SVG 图示；右栏对照基础 `Trace` | 仅步骤竖向时间轴轨线（完成勾/进行中圆点+连接线）与折叠预览条保留局部布局样式；展开收起交由 `@ui-sdk/*/collapsible` 的 `TraceCollapsibleContent` 处理，不依赖 `ResizeObserver` 弹簧 |
| `ai-input` | **部分复用**：三端复用正式 `Switch`（开关行）与 `Separator`（菜单分隔线）；右栏对照 `Textarea` + `Button` | 支持自动增高（上限 132px）、Enter 发送 / Shift+Enter 换行、IME 组合输入保护、`role="log" aria-live="polite"` 消息列表自动滚底、发送强调色波纹、整行可点切换 `Switch`、`+` 返回式子菜单、Agent 单选、Settings 模型与三档 Effort 图标联动、触发器 `aria-controls` 关联及 `ai-input-menu.ts` 完整键盘导航 | 无边框自动增高 `<textarea>`、24×24 发送圆钮 / 30px 工具栏触发器、以及含内嵌 `Switch` 与返回式/内联子菜单的弹层未强行替换为正式 `Textarea`/`Button`/`DropdownMenu`，以避免外框与尺寸冲突及焦点/键盘契约破坏；弹层采用绝对定位加视口翻转，未建独立 Portal |
| `streaming-text` | **局部原生实现（无对应正式原语）**：右栏仅以静态 `Message` + `Bubble` 对照 | 根元素自带 `.vchat-stream-root`（`pre-wrap` + 前景色），覆盖词与换行分词、起始时间调度防漂移、主题强调色渐变过渡到 `var(--foreground)`、可选脉冲光标、`text` 变更稳定重播（独立词项 key）、`onComplete` 单次触发、`vchat-sr-only` 静态读屏与减动立即完成（并同步完成计数避免关减动后重播） | 渐变尾色基于 `--primary` 混色而非固定 Tailwind sky/indigo 色阶；分词沿用原版空白分隔逻辑（纯中文无空格句按单 token 显现） |
| `thinking-indicator` | **局部原生实现（无对应正式原语）**：右栏仅以 `Spinner` 对照 | 覆盖 `role="status"`、单次静态读屏文本、纯 CSS `d: path(...)` 四关键帧星芒液态形变+旋转呼吸（无 Motion 依赖，不支持 CSS `d: path()` 的浏览器平滑降级为旋转呼吸）与伴星闪烁、最长词占位、状态词轮播微光（`interval >= 200ms` 保护）、`text-only` / `single` 场景及减动静止呈现 | 不引入 Motion 依赖；旧版不支持 CSS `d: path()` 的浏览器仅呈现旋转+缩放与伴星闪烁 |

## 3. 逐项验收与实测证据

2026-12-14（第五六轮复验），Linux Chromium（`~/.agent-browser/browsers/`）、DPR 2、视口 `1280×860`。自动化检查脚本位于 `labs/iconiq/groups/chat/check.mjs`，覆盖三框架 ×（浅色常规宽 + 深色 280px 窄栏减动）= 6 轮 × 5 组件 = **30 组真实三栏运行验证**。

| 维度 | 结论与实测证据 |
| --- | --- |
| 构建与类型 | 通过：`node labs/iconiq/build.mjs svelte`、`node labs/iconiq/build.mjs react`、`node labs/iconiq/build.mjs vue` 单端构建均成功；`tsc -p labs/iconiq/react`、`vue-tsc -p labs/iconiq/vue`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均为 0 error、0 warning。 |
| 真实双端挂载与正式组件槽位 | 通过：每轮校验左栏 `Iconiq · React`、中栏 `Valar · {Svelte,React,Vue}` 与右栏参考组件全部 `dataset.ready === "true"`，无控制台错误、无页面异常、无 4xx/5xx 或外部网络请求；中栏新增断言校验 `message` 挂载 `[data-slot='message-group']`、`[data-slot='message']`、`[data-slot='bubble']`，`reasoning-steps` 挂载 `[data-slot='trace']`、`[data-slot='trace-line']`、`[data-slot='badge']`，`ai-input` 挂载 `[data-slot='separator']`。 |
| 交互与状态 | 通过：`ai-input` 输入法组合键保护（`isComposing`/`keyCode=229`）、回车发送、键盘 Arrow/Home/End/ArrowRight/Escape 逐层导航归焦、点击 `Web search` 整行切换 `Switch`、`+` 子菜单 `Refine prompt`、切换 `Coder` Agent、Settings `Effort -> High` 与精简模式；`message` 新增回复/发送与 `ghost` 变体；`reasoning-steps` 折叠态预览、展开隐藏 `pending`（2 项）、嵌套 `2 token checks` 展开、推进至 3 项、`completed` 固定 `4s`；`streaming-text` 流式完成、切换文案重流完成与 `multiline` 完成；`thinking-indicator` 状态词切换与 `text-only` 无图标。 |
| 布局与视觉审查 | 通过：已用 `view_media` 人工审阅 `.amp/in/artifacts/chat-r6/` 下浅色宽栏与深色 280px 截图（`message`、`reasoning-steps`、`ai-input`、`streaming-text`、`thinking-indicator`），三栏无重叠、无横向溢出，`ai-input` 280px 下 `settingsBox.right <= sendBox.left` 且发送按钮严格 24×24，`reasoning-steps` 无双重左边框。 |
| 减动与明暗 | 通过：深色轮次同时启用系统 `reducedMotion: "reduce"`，验证样式与运行时状态均遵守减动（`streaming-text` 立即完成、`thinking-indicator` 静止展示、`reasoning-steps` 标题无微光且面板无过渡）。 |
| 未覆盖 / 局限 | 未测 Safari、Firefox、真实移动端触摸与真实系统中文输入法候选窗（仅派发合成 `isComposing`/`keyCode=229` 事件）；未测屏幕阅读器真实语音播报；不做 SSR/hydration（纯客户端对比宿主）。 |

## 4. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
export CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1)
CAPTURES=.amp/in/artifacts/chat node labs/iconiq/groups/chat/check.mjs
```

本地三栏预览入口：`/?demo=ai-input`、`/?demo=message`、`/?demo=reasoning-steps`、`/?demo=streaming-text`、`/?demo=thinking-indicator`。

## 5. 交付判断

**chat 组 5 个组件已完成三框架原生移植、构建、严格类型检查与 Chromium 实跑验证，可交由父线程集成评审；尚未纳入正式组件库与全站构建，已知差异和未测平台见第 2、3 节。**
