# Iconiq `data` 组：React → Svelte、React、Vue

## 1. 基本信息与范围

- **日期与执行**：2026-12-14（第五六轮正式 Valar 复用与完善），Amp（未独立人工审阅）。
- **来源**：[edwinvakayil/iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)（MIT，许可见 `labs/iconiq/original/LICENSE`），覆盖 `charts.tsx`、`contribution-graph.tsx`、`table.tsx`、`file-tree.tsx`、`code-block.tsx`、`scroll-progress.tsx`。
- **原版运行环境**：React 19.2.7、Recharts 3.9.2、Motion 12.42.0、@base-ui/react 1.5.0、date-fns 4.4.0、Lucide React 0.564.0、Vite 7.3.6、Tailwind CSS 4.1.18。
- **目标运行环境**：仓库内置 Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（`<script setup>`），Node 24.22.2 / pnpm 12.14.0，中栏直接复用各自框架的正式 `@valar/{svelte,react,vue}-ui` 组件与主题语义变量，不改动原版、共享包、右栏或全局配置。
- **验证环境**：Linux Headless Chromium（DPR 2），仅客户端对比，不声明正式包发布或 SSR/跨浏览器完整验收。

## 2. 能力对照与正式组件复用程度

公共确定性本地数据与纯计算逻辑位于 `labs/iconiq/groups/data/data.ts`，组内作用域样式（`.dg-` 前缀）位于 `labs/iconiq/groups/data/style.css`。所有示例均使用本地数据，不发起外部网络请求。

| 组件（slug） | 来源核心能力 | 三端中栏复用与适配实现 | 现有 Valar 参照（右栏） | 复用程度与保留/有意差异 |
| --- | --- | --- | --- | --- |
| `code-block` | 轻量正则分词、文件名头部/悬浮复制、2s 复制反馈、行号槽、高亮行、底部语言与行计数 | 三端主体全部直接使用正式 Valar `CodeBlock`、`CodeBlockHeader`、`CodeBlockTitle`、`CodeBlockActions`、`CodeBlockCopyButton`、`CodeBlockContent`、`CodeBlockLine`、`CodeBlockFooter`；将 `tokenizeCode` 词法 token 映射到 `CodeBlockLine` 的 `code` 数组，高亮行传 `variant="highlighted"` 与 `data-highlighted="true"` | `@valar/*-ui/code-block` | **主体完全复用**：沿用原版轻量正则分词而非 Shiki 完整语法树；`plain` 场景将悬浮复制区固定可见以便键盘与无悬停设备操作。 |
| `charts` | Recharts 容器、柱/折线双视图、悬浮提示、图例、空态 | 三端主体直接使用各自正式 Valar `ChartContainer` 与配套图表引擎（React: `Recharts` + `ChartTooltipContent`；Svelte: `LayerChart` `BarChart`/`LineChart` + `ChartTooltip`；Vue: `@unovis/vue` `VisXYContainer`/`VisGroupedBar`/`VisLine`/`VisScatter` + `ChartCrosshair`/`ChartTooltipContent`），空态直接使用正式 `Empty`；底部保留单行键盘月份栏（`←/→/Home/End/Esc/Enter` + `role="tooltip"`）与图例筛选，工具栏使用正式 `Button` | `@valar/*-ui/sparkline` (`StaticSparkline`) | **主体直接复用 + 键盘/图例薄层**：因三端图表库原生未提供逐月键盘漫游与确定性 `role="tooltip"`，用单行交互月份栏替代重复 X 轴标签；未实现 Area 填充与径向/饼图。 |
| `table` | CSS Grid 列宽、吸顶表头、排序 `aria-sort`、三态全选与行勾选、分页、紧凑密度、加载骨架、空态 | 三端主体直接使用正式 Valar `Table`/`TableHeader`/`TableBody`/`TableRow`/`TableHead`/`TableCell`、`Checkbox`（含三态 `indeterminate`）、`Badge`（状态徽标）、`Skeleton`（加载占位）与 `Button`（翻页） | `@valar/*-ui/table` | **主体与子控件直接复用**：保留组内 CSS Grid 列宽与吸顶表头规则，并收窄窄屏列宽使 280px 视图下金额列不再右裁切；未引入 Motion 行重排弹簧动画。 |
| `file-tree` | 嵌套目录、扩展名图标、悬停滑块高亮、WAI-ARIA TreeView 键盘导航、搜索自动展开、单/多选、全部展开/收起、禁用项 | 工具栏搜索框、展开/收起按钮与空态分别直接使用正式 Valar `Input`、`Button` 与 `Empty`；树形列表主体保留原生 `role="tree"` / `role="treeitem"` 实现 | `@valar/*-ui/collapsible` | **外围控件复用、树体保留**：Valar `Collapsible` 为单面板折叠原语，无法安全替代多层级 WAI-ARIA TreeView（漫游焦点、`↑↓←→/Home/End/*`、`Ctrl/Shift` 多选与禁用跳过）；未实现异步懒加载与拖拽排序。 |
| `contribution-graph` | 7 行贡献网格、日期补洞、月标间距、0–4 级入场、单实例跟随提示、底部计数与图例 | 空态直接使用正式 Valar `Empty`；网格主体保留 7 行 × 26 周原生 SVG 日历热力图，补充真实漫游 `tabindex`（记忆当前焦点日期）、`Home`/`End` 周首尾跳转与 `Escape` 关闭提示 | `@valar/*-ui/waffle-chart` | **空态复用、热力图主体保留**：Valar `WaffleChart` 为 10×10 比例方块图，语义与几何均无法替代按周排列的日期网格与逐日漫游提示；禁用 `username` 远端 GitHub 拉取。 |
| `scroll-progress` | 容器滚动监听、垂直刻度遮罩填充、跟随百分比标签、`left`/`right`/`bottom-right` 定位 | 顶部快捷跳转按钮使用正式 Valar `Button`；刻度主体保留局部容器垂直刻度遮罩，补充 `aria-valuetext` 与 `ResizeObserver`（窄宽切换时实时重算滚动百分比，卸载自动断开） | `@valar/*-ui/progress` | **操作按钮复用、刻度主体保留**：Valar `Progress` 为水平进度条、`TickMeter` 为圆形 60 刻度仪表，均无法安全替代垂直容器边缘刻度与跟随数字；对比限定在局部文章滚区以保留事件栏可见。 |

## 3. 逐项验收结果

2026-12-14 执行三端单端构建、全量类型检查与 `labs/iconiq/groups/data/check.mjs`，覆盖 `svelte`、`react`、`vue` 三框架 × `light/wide` 与 `dark/280px/reduce` 共 6 轮 × 6 组件（含 `empty`/`minimal`/`loading`/`plain`/`no-label` 非默认场景），并抽检更新后的浅/深色渲染截图。

| 维度 | 结论与实测证据 |
| --- | --- |
| 正式组件复用断言 | **通过**：`check.mjs` 新增断言并实测中栏渲染 `[data-slot='chart']`、`[data-slot='code-block']`、`[data-slot='code-block-content'][data-numbered]`、`[data-slot='table']`、`[data-slot='badge']`、`[data-slot='skeleton']`、`[data-slot='input']`、`[data-slot='empty']` 与 `aria-valuetext`。 |
| 状态与数据 | **通过**：纯函数单元测试与三端 6 组件默认及非默认场景全部通过；事件日志正常记录。 |
| 键盘与焦点 | **通过**：所有交互控件保持边界内 1px `var(--ring)` 聚焦提示；实测图表月份栏 `ArrowRight` 切换至 `Feb` 提示、文件树 `ArrowRight` 展开与搜索框输入、表格排序/三态全选/翻页、贡献图漫游焦点与 `Home`/`End`/`Escape`。 |
| 无障碍语义 | **通过**：核对 `role="tooltip"`、`role="grid"`/`"gridcell"`、`aria-sort`、三态 `Checkbox`、`role="tree"`/`"treeitem"`、`role="progressbar"` 与 `aria-valuetext`。**缺口**：未测真实屏幕阅读器语音播报。 |
| 视觉与适配 | **通过**：浅色常规宽度与深色 280px 窄屏减动下三栏等宽、零横向溢出；截图复核已消除图表重复 X 轴月份标签，并调整窄屏表格列宽使金额列完整可见。**缺口**：未测 Safari、Firefox、Windows 及真机触屏；`groups/data.json` 中的 `charts` 描述文案仍写旧版“原生 SVG”，待父线程集成时按需同步。 |
| 动效与减动 | **通过**：系统 `prefers-reduced-motion: reduce` 与 Labs `html.reduce` 均关闭图表动画（Recharts `isAnimationActive={false}`、LayerChart `motion: "none"`、Unovis `duration: 0`）、热力图入场、滑块过渡与骨架闪烁，滚动跳转切为 `instant`。 |
| 网络与安全 | **通过**：0 次非 `127.0.0.1` 外部请求、0 次 HTTP >= 400、0 条 `console.error` / `pageerror`。 |
| 类型与构建 | **通过**：`node labs/iconiq/build.mjs svelte` / `react` / `vue` / `original` 均成功；`tsc -p labs/iconiq/react --noEmit`、`vue-tsc -p labs/iconiq/vue --noEmit`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均 0 错误 0 警告。 |
| SSR 与正式集成 | **未覆盖 / 留待父线程**：仅交付 `data` 组内文件打包 `.amp/in/orb-backup/data.tgz`，未改动原版、共享包、右栏或全局文件。 |

## 4. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs svelte
node labs/iconiq/build.mjs react
node labs/iconiq/build.mjs vue
node labs/iconiq/build.mjs original
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) node labs/iconiq/groups/data/check.mjs
```
