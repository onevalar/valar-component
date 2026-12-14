# Iconiq Overlays 组：React → Svelte、React、Vue

第五轮：[验收记录](iconiq-react-to-svelte-react-vue.md)。本组全部 8 个浮层组件的中栏三端主体均已改为直接复用各自正式 `@valar/{svelte,react,vue}-ui/*` 组件（第四轮完成 `dialog`、`alert-dialog`、`dropdown`；第五轮完成剩余 `context-menu`、`drawer`、`hover-card`、`popover`、`tooltip`）。Labs 保留各自差异化交互与场景（分步确认、草稿保存、数据驱动右键菜单与空列表拦截、抽屉媒体位与右侧关闭按钮、悬停卡片延迟与聚焦保活、气泡动态高度展开、Tooltip 单标签封装与空内容直出）。

## 1. 基本信息与范围

- **日期与作者**：2026-12-14，Amp，未独立审阅。
- **范围**：Valar Labs `overlays` 组全部 8 个浮层组件：`alert-dialog`、`context-menu`、`dialog`、`drawer`、`dropdown`、`hover-card`、`popover`、`tooltip`。
- **来源基线**：[Iconiq 固定提交 `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)，MIT 许可（原版文件与 `LICENSE` 保留于 `labs/iconiq/original/`）。
- **多底层来源取舍**：同一功能含无前缀、`b-`（Base UI）、`r-`（Radix UI）版本时，按宿主集成约定优先无前缀，无无前缀版本时取 `b-`：
  - `alert-dialog`：主入口 `b-alert-dialog.tsx`（同组另有 `r-alert-dialog.tsx`，API 形状一致，底层分别为 Base UI 与 Radix）。
  - `context-menu`：主入口 `context-menu.tsx`（数据驱动自研版；另有 Base UI 组合版 `b-context-menu.tsx`）。
  - `dialog`：主入口 `dialog.tsx`（精简 Radix + Motion 错峰版；另有功能扩展的 `b-dialog.tsx` / `r-dialog.tsx`）。
  - `drawer`：主入口 `drawer.tsx`（仅此一版，基于 `vaul`）。
  - `dropdown`：主入口 `dropdown.tsx`（自研双模式滚动版；另有 Radix 完整子菜单版 `r-dropdown.tsx`）。
  - `hover-card`：主入口 `hover-card.tsx`（Radix Popover 悬停桥接版；另有 `b-hover-card.tsx` / `r-hover-card.tsx`）。
  - `popover`：主入口 `popover.tsx`（Radix + Motion 动态尺寸版；另有 `b-popover.tsx` / `r-popover.tsx`）。
  - `tooltip`：主入口 `tooltip.tsx`（单标签 Popover 封装版；另有 `b-tooltip.tsx` / `r-tooltip.tsx`）。
- **目标环境**：Node 24.22.2、pnpm 12.14.0；Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（`<script setup>`），复现对比页运行于独立客户端文档，未改动正式组件、共享包 API、主题或全局样式。

## 2. 能力对照与 3. 状态设计

共用数据与焦点辅助函数集中在 `labs/iconiq/groups/overlays/data.ts`（第五轮移除已不再使用的手写浮层定位函数 `clampFloatingRect`、`clampPointRect`，保留仍被 `fields` 组引用的 `getFocusable`/`trapFocusKeydown` 及 `isReducedMotion`），作用域样式集中在 `labs/iconiq/groups/overlays/overlays.css`（全量使用 `.iq-ov-*` 选择器与 Valar 语义 token，内描边焦点，响应 `@media (prefers-reduced-motion: reduce)` 与 `html.reduce`）。中栏与右栏均接入真实 `@valar/{svelte,react,vue}-ui/*` 对应原语。

| 组件 | 来源核心能力 | Labs 三端适配合同（正式组件复用） | 有意差异与未覆盖项 |
| --- | --- | --- | --- |
| `alert-dialog` (`b-alert-dialog`) | 媒体位、破坏/常规动作变体、`closeOnClick` 阻断关闭、错峰入场、遮罩点击不关闭、Esc 与焦点回退 | **直接复用 `@valar/*-ui/alert-dialog`**：保留媒体位、局部错峰入场、`closeOnActionClick` 分步确认阻断与禁用场景 | 不复制 Motion 模糊弹簧参数；未提供 `asChild` 任意槽位转发 |
| `context-menu` (`context-menu`) | `items` 数据驱动、右键光标定位防溢出、`Shift+F10`/`ContextMenu` 键盘呼出、滑块高亮跟随、跳过禁用、500 ms 首字母检索、空列表不展开 | **直接复用 `@valar/*-ui/context-menu`**：保留 `items` 数据驱动包装、空列表禁用不展开、快捷键、分隔线、破坏项样式、`Shift+F10` 键盘呼出、跳过禁用项与 Esc 归焦 | 活动项采用 Valar 原生菜单高亮而非浮动滑块；首字母检索采用 `@ui-sdk` 共享包规则，不承诺原版 500 ms 时间窗；未展示 `b-context-menu` 多级子菜单 |
| `dialog` (`dialog`) | 受控 `open`/`onOpenChange`、错峰子项入场、右上角关闭按钮、遮罩与 Esc 关闭、焦点圈定归焦 | **直接复用 `@valar/*-ui/dialog`**：保留受控开关、编辑草稿（仅保存更新名称）、局部错峰入场与禁用场景 | 未实现 `b-dialog`/`r-dialog` 的额外尺寸档位与媒体位 |
| `drawer` (`drawer`) | 底部/右侧方向、可滚动主体、媒体位、关闭按钮、手势拖拽关闭、Esc 与遮罩关闭 | **直接复用 `@valar/*-ui/drawer`**（底层 `vaul`/`vaul-svelte`/`vaul-vue`）：保留 `bottom`/`right` 方向、`shouldScaleBackground={false}`、头部媒体位、右侧关闭按钮、可滚动主体与横向底栏按钮 | 不开启背景缩放，不含多档 `snapPoints` 与嵌套抽屉；未测真实触屏手势拖拽 |
| `dropdown` (`dropdown`) | `select`（勾选回显）与 `action`（命令触发）双模式、分组/分隔线/禁用项、防溢出限高、方向键/首尾键/500 ms 首字母检索 | **直接复用 `@valar/*-ui/select`（选择模式）与 `@valar/*-ui/dropdown-menu`（动作模式）**：保留双模式、分组、跳过禁用项与禁用场景 | 键盘检索采用共享包规则，不承诺原版 500 ms 时间窗；未实现 `r-dropdown` 二级子菜单 |
| `hover-card` (`hover-card`) | `openDelay`/`closeDelay`、触发器到浮卡隐形悬停桥、忽略触摸悬停、键盘聚焦即时开启且焦点在内部保活、Esc 归焦不重开 | **直接复用 `@valar/*-ui/hover-card`**：触发器改为 `<Button variant="ghost">` 按钮语义，浮层声明 `role="dialog"`，保留上下方向、延时（减动归零）、悬停移入卡片保活、内部操作点击与 Esc 归焦不重开 | 悬停安全区由 `@ui-sdk` 浮层逻辑处理，非原版自定义矩形 `::before` 桥 |
| `popover` (`popover`) | 方向感知入场、内容动态展开时的平滑高度过渡、外点与 Esc 关闭归焦 | **直接复用 `@valar/*-ui/popover`**：保留上下方向、禁用态、内部 CSS Grid 动态高度展开、滚动跟随定位与外点/Esc 归焦，窄栏限宽 `min(244px, calc(100vw - 16px))` | 未暴露独立 `PopoverAnchor` 外部锚点 |
| `tooltip` (`tooltip`) | 单标签 `content`/`side`/`delay` API、空文本直出子元素、`aria-describedby` 动态合并、旋转方向箭头、非交互浮层 | **直接复用 `@valar/*-ui/tooltip`**：保留单标签 `content`/`side`/`delay`（秒转毫秒、减动归零）封装、空内容/纯空白直出 `<Button>` 不挂载浮层、四方向与 `arrowClasses=""` 方向箭头、`aria-describedby` 与 Esc 关闭 | 未合并外部预置的多 ID `aria-describedby` 字符串 |

## 4. 逐项验收

2026-12-14，Linux Chromium（Playwright 驱动 `agent-browser` 内置 Chrome），视口 1280×860、DPR 2。下述通过仅覆盖本次实测范围。

| 维度 | 结论与实测证据 |
| --- | --- |
| 构建与产物 | **通过**：`node labs/iconiq/build.mjs` 四端生产构建均通过（`original`、`svelte`、`react`、`vue` 各自独立产物与 `licenses.txt`）。 |
| 类型检查 | **通过**：`tsc -p labs/iconiq/react --noEmit`、`vue-tsc -p labs/iconiq/vue --noEmit`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均 0 错误 0 警告。 |
| 真实交互、键盘、悬停、归焦与滚动定位 | **通过**：扩展后的 `labs/iconiq/groups/overlays/check.mjs` 在 Svelte、React、Vue 三端全部通过。覆盖：`context-menu` 右键防溢出、`Shift+F10` 键盘呼出、`End`+`ArrowUp` 跳过禁用项、Esc 归焦、空列表拦截；`drawer` 底部/右侧开关、Enter/Esc 归焦、右侧关闭按钮归焦、禁用态；`hover-card` 悬停开启、移入浮卡保活、移出关闭、聚焦开启、内部按钮点击、Esc 归焦且 250 ms 内不重开；`popover` 动态展开、容器滚动跟随定位（误差 ≤ 4 px）、`top` 场景展开不遮挡触发器、Esc 归焦；`tooltip` 悬停/聚焦开关、`aria-describedby`、Esc 保持焦点、自定义延迟与空内容直出；全程 0 控制台错误、0 未捕获异常、0 失败请求。 |
| 窄栏与减动 | **通过**：`check.mjs` 在 `#compact` 窄栏 + 深色主题下，分别测试 `#reduce` 类与系统 `prefers-reduced-motion: reduce` 两种减动模式，覆盖全部 9 个组件（含 `context-menu`、`drawer`、`hover-card`、`popover`、`tooltip`），均满足 `document.getAnimations().length === 0`、浮层完整位于视口内（`ratio >= 0.99`）且 Esc 正常归焦。 |
| DOM 几何与视觉 | **部分验证**：已生成 5 组三栏对比截图至 `.amp/in/artifacts/overlays-r5/`，并用 Playwright 实测三端 DOM 几何（抽屉横向头/底栏、无水平溢出、Tooltip 方向箭头存在且位于触发器上方、ContextMenu 项数/分隔线/快捷键完整）。**验证缺口**：本轮运行期间 `view_media` 附件上传触发账户配额限流，未完成第五轮截图的人工看图核对；建议父线程或用户查看截图确认视觉细节。 |
| 触摸、SSR 与跨浏览器 | **未覆盖/不适用**：Labs 为纯客户端隔离文档，不涉及 SSR/hydration；未在真实移动设备（含抽屉真实触屏拖拽）、Safari、Firefox、读屏软件或 200% 页面缩放下测试。 |

## 5. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238 --portal
export CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1)
node labs/iconiq/groups/overlays/check.mjs
```

## 6. 交付判断

**`overlays` 组三端 Labs 原生移植与验证已完成，可供父线程集成与评审。** 未修改任何正式组件、共享包、全局样式或 registry；不构成正式入库或发布授权。
