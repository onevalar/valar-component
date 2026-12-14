# 数字展示 · React → Svelte / React / Vue

## 来源与合同

Iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574` 的 `rolling-digits.tsx`，React 19.2.7，Edwin Vakayil MIT，许可随数字工具分发。目标为 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 setup。没有可确认的 Linear 对应界面，按 Valar 统计卡设计，沿用字体、等宽数字和交互动效时间。无需输入、焦点、表单或图标。

三端 `value` 四舍五入，非有限数回零，`pad` 补位、`locale` 指定分组。原版滚动改为 `rolling` 选配，使用浏览器动画，不依赖 Motion 或 Labs。按右端对齐，只有 ASCII 数字滚动，其他地区数字即时显示。新值取消旧动画，切即时结束当前动画；只为最终变化触发 `onComplete`（Vue `@complete`）。读屏区只保留一份完整读数。

## 验证与复现 · 2026-12-14

三包构建与类型检查、三个预览类型检查通过。Chromium 159 三端统计卡：999 → 1,000 即时更新一次；滚动中加、减、减并切即时，回到 999，累计两次；系统减动再加一为 1,000，累计三次且无动画。浅色 360 px 和深色 RTL 280 px 无页面超宽。原版与 Svelte 分栏挂载读数均为 999。未要求复刻原版字号、弹簧或 +100 示例按钮。

在仓库根目录用 Node 24.22.2 / pnpm 12.14.0 构建 `pnpm --filter '@valar/*-ui' build`，分别启动 `pnpm --filter @valar/framework-comparison dev`、`pnpm --filter @valar/react-preview dev`、`pnpm --filter @valar/vue-preview dev`。运行 `pnpm --filter @valar/framework-comparison exec playwright test digits-rating`，自备 Chromium 时指定 `VALAR_TEST_BROWSER`。预览端口 5212 的 `/svelte.html`、5213 和 5214 的 `/` 加 `?example=number-display` 或 `?example=rating`。

原版必须与对照页同源读取主题。按[集成记录](iconiq-adoption.md)生成三栏页，打开 `?demo=digits&candidate=1` 或 `?demo=rating&candidate=1`。下述待验范围为分组交付时状态，最终验证见集成记录。

`pnpm --filter docs build:registry` 后本地 CLI `add rating number-display` 安装出六个文件。三端本地 tarball 在独立消费者安装并解析六个子路径，运行时回归使用工作区构建包。**部分验收**：标尺组合、独立安装后运行、SSR 水合、真机、实际读屏、Safari、Firefox、全站与旧页截图待验。未开放目录、导航及搜索。
