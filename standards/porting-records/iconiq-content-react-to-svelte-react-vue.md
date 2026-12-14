# Iconiq Content 组：React → Svelte、React、Vue

## 1. 基本信息与范围

- **日期与执行**：2026-12-14，Amp，未独立人工审阅。
- **来源基线**：[edwinvakayil/iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)（MIT 许可，保留于 `labs/iconiq/original/LICENSE`）。
- **组内 8 个组件及主来源**：
  1. `accordion` → `original/registry/accordion.tsx`（同功能另有 `b-accordion.tsx`、`r-accordion.tsx`）
  2. `collapsible` → `original/registry/b-collapsible.tsx`（无无前缀文件，按约定优先 `b-`；同功能另有 `r-collapsible.tsx`）
  3. `faq-pro` → `original/registry/faq-pro.tsx`
  4. `card` → `original/registry/card.tsx`
  5. `carousel` → `original/registry/carousel.tsx`
  6. `infiniteribbon` → `original/registry/infiniteribbon.tsx`
  7. `logo-carousal` → `original/registry/logo-carousal.tsx`
  8. `testimonials` → `original/registry/testimonials.tsx`
- **运行时与版本**：原版 React 19.2.7 + Motion 12.42.0 + Radix UI / Base UI / Embla Carousel React 8.6.0；目标侧使用仓库既有 Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（`<script setup>`）及 `@valar/{svelte,react,vue}-ui` 0.1.0；Node 24.22.2、pnpm 12.14.0。
- **边界**：仅在 `labs/iconiq` 内部对比宿主交付，未改动正式组件、API、主题、全局样式、依赖或 registry；全部示例与插画使用本地数据与内联 SVG，无外部请求。

## 2. 能力对照、官方组件复用程度与多底层来源说明

第五六轮改造中，中栏 `accordion`、`collapsible`、`card`、`carousel` 与 `faq-pro` 已在 Svelte / React / Vue 三端直接复用各自正式 `@valar/{svelte,react,vue}-ui` 组件作为主体；`infiniteribbon`、`logo-carousal`、`testimonials` 按约定暂缓不动。

| 组件 | 来源核心能力 | 三端适配版实现与官方复用程度 | 右栏现有对照 | 有意差异与缺口 |
| --- | --- | --- | --- | --- |
| `accordion` | `items`、`multiple`、`variant: "default" \| "quiet"`；默认右侧 `+`/`−` 十字动画与顶部分隔线，quiet 左侧 `−`/`+` 缩进；Radix 键盘导航 | **直接复用主体**：三端直接使用 `@valar/*-ui/accordion`（`Accordion` / `Item` / `Trigger` / `Content`），原生继承 ↑↓/Home/End 循环焦点与无障碍属性；样式层隐藏默认折角图标并保留 `default` 十字动画、`quiet` 左符号与 `html.reduce` 直切 | `@valar/*-ui/accordion` | 不复制 Motion 弹簧/blur/clip-path 逐帧参数；同功能 `b-accordion`（Base UI）与 `r-accordion`（Radix 组合式插槽 API）未单独建栏，统一以无前缀 `accordion.tsx` 的数据驱动合同为准 |
| `collapsible` | Base UI Collapsible + Motion 弹簧高度与 180° 旋转箭头、`defaultOpen`/`open`/`disabled`/`onOpenChange` | **直接复用主体**：三端直接使用 `@valar/*-ui/collapsible`（`Collapsible` / `Trigger` / `Content`，`forceMount` 保留平滑 `grid-rows` 展开与收起态 `inert`），保留旋转箭头、按下微反馈、禁用拦截与减动直切 | `@valar/*-ui/collapsible` | 未实现 `asChild` 透传；同功能 `r-collapsible.tsx`（Radix 底层）交互合同一致，仅底层原语不同，未另建栏 |
| `faq-pro` | 搜索框过滤（多词 AND，覆盖 question/answer/keywords）、`<mark>` 关键词高亮、Esc/清除按钮清空并归焦、搜索时自动展开首条可用项、清空后还原初值、禁用项跳过、空列表与无结果区分、live region 播报、受控 `value` 与自定义 `filter` | **组合复用主体（已完善）**：三端直接使用 `@valar/*-ui/input`（搜索栏）+ `@valar/*-ui/button`（清除按钮）+ `@valar/*-ui/accordion`（问答列表，原生获得 ↑↓/Home/End 跳过禁用项键盘导航）；补齐外部受控 `value`、`defaultValue`、`defaultOpenId` 与自定义 `filter` 入口，共享 `getInitialFaqOpenId`/`resolveFaqOpenId` 状态解析 | `@valar/*-ui/accordion`（无搜索与高亮） | 外部受控 `value` 与自定义 `filter` 已在三端组件 props 与状态流实现，但当前对比页场景未单列受控/自定义过滤器演示（仅源码与类型覆盖，未在浏览器交互测试中单独挂载受控宿主） |
| `card` | `interactive` 悬停/聚焦上浮与顶部高光、`inset` 内嵌媒体框与全宽 `flush` 媒体、`CardHeader`/`CardAction`/`CardContent`/`CardFooter` 布局 | **直接复用主体**：三端直接使用 `@valar/*-ui/card`（`Card` / `Header` / `Title` / `Description` / `Action` / `Content` / `Footer`）+ `@valar/*-ui/button`，顶部叠放 `.vc-card-media`（`inset`/`flush`）与 `.vc-card` 悬停上浮/高光；280 px 窄屏下自动遵循 Valar `CardHeader` 容器查询将操作按钮换行至标题下方 | `@valar/*-ui/card`（无内置媒体框与悬停上浮） | 未实现 `asChild` 与 Framer Motion 弹簧物理驱动；使用本地内联 SVG 替代外部图片 |
| `carousel` | Embla 水平/垂直轮播、`loop`、交互后暂停的 `autoplay`、响应式上一张/下一张按钮、键盘 ←→ 切换与 live region 播报 | **直接复用主体**：三端直接使用 `@valar/*-ui/carousel`（`Carousel` / `Content` / `Item` / `Previous` / `Next`，走 Embla 模式并绑定 `setApi`），保留指示点、live region、根容器 ←→ 键盘（兼容 RTL）、`loop` 边界、拖拽/点击暂停 `autoplay` 及减动直切停播；Vue 端将手动暂停监听挂在外层 `.vc-car-nav` 以规避 `@ui-sdk/vue` 按钮不触发数组 `onClick` 的限制 | `@valar/*-ui/carousel` | 聚焦水平轮播与单页视图，未实现 `orientation="vertical"`、Embla 插件扩展及 `setApi` 外部实例暴露 |
| `infiniteribbon` | 双半段 CSS 无缝跑马灯、`reverse`、`duration`、`fadeEdges` 边缘渐隐、`variant: default/brand/warning`、`pauseOnHover`、页签隐藏暂停与减动静止 | 暂缓不改（沿用原生 `IconiqInfiniteRibbon` + `@valar/*-ui/button`） | `@valar/*-ui/badge`（静态标签） | 未实现 `rotation` 倾斜角、`speed` 像素速率自动换算及 `href` 整条链接模式 |
| `logo-carousal` | 按 `columnCount` 轮询分列、按 `direction: "ltr" \| "rtl"` 错峰纵向轮换、`IntersectionObserver` 与页签可见性暂停、减动停播 | 暂缓不改（沿用原生 `IconiqLogosCarousel` + `@valar/*-ui/button`） | `@valar/*-ui/badge`（静态网格） | 退场元素不保留双层叠化离场，改以单帧 key 切换 + 错峰入场；未测试动态热增删 logos 列表 |
| `testimonials` | 行内流式证言墙、CSS `:has()` 同步淡化与模糊非当前句子、负边距扩大命中区、零宽锚点浮现作者署名不回流、头像失败回退首字母、键盘 Tab 聚焦 | 暂缓不改（沿用原生 `IconiqTestimonials`） | `@valar/*-ui/card` + `avatar`（静态卡片列） | 桌面/键盘焦点使用内嵌 `1px solid var(--ring)`；未在旧版不支持 `:has()` 的浏览器提供 JS 回退 |

## 3. 共享模块与样式隔离

- 目录清单：
  - `labs/iconiq/groups/content.json`：8 个组件 slug、标题、参考组件、提示、差异说明、主来源及自定义场景。
  - `labs/iconiq/groups/content/data.ts`：全部本地中文/双语示例数据、本地内联 SVG（封面与头像）、FAQ 分词/高亮纯函数、列分配与首字母计算。
  - `labs/iconiq/groups/content/content.css`：全部选择器限定在 `.vc-*` 前缀下，读取 Valar 语义 token，无裸 `button`/`ol`/`ul` 规则；同时响应 `html.reduce` 与 `@media (prefers-reduced-motion: reduce)`；焦点统一内嵌 `outline: 1px solid var(--ring); outline-offset: -1px;`。
  - `labs/iconiq/groups/content/check.mjs`：Playwright 浏览器自动化回归脚本。

## 4. 逐项验收与实测结果

2026-12-14，Linux Chromium（`~/.agent-browser/browsers/*/chrome`）、DPR 2、视口 1280×860。

| 维度 | 结论与实测证据 |
| --- | --- |
| 独立构建与类型检查 | **通过**：`node labs/iconiq/build.mjs` 完成 `original`、`svelte`、`react`、`vue` 四个独立 Vite 构建；`tsc -p labs/iconiq/react --noEmit`、`vue-tsc -p labs/iconiq/vue --noEmit`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均 0 错误 0 警告。 |
| 挂载与隔离 | **通过**：`check.mjs` 覆盖 3 框架 × 8 组件 × 2 形态（浅色常规宽 / 深色 280 px 减动）共 48 组运行；三栏全部完成挂载并显示各自版本，三栏宽度一致且无横向溢出（`scrollWidth <= innerWidth + 1`）。 |
| 核心交互与事件 | **通过**：`check.mjs` 断言中栏均渲染真实 Valar `[data-slot="accordion"\|"collapsible"\|"input"\|"card"\|"carousel"]`；实测 Accordion `default`/`quiet`/`multiple` 与 ↑↓ 键盘移动；Collapsible 展开与 `disabled` 拦截；FAQ Pro `End` 键跳过禁用项、输入「快捷键」过滤为 1 条并渲染 `<mark>` 高亮、清除后归焦还原 4 条、无匹配空态、`Esc` 清空还原、`no-search` 与 `empty` 场景；Card 按钮动作与日志；Carousel 边界禁用、点击与 ArrowRight 切页、`loop` 首项向前绕回第 4 张；Infinite Ribbon 暂停/减动静态态；Logo Carousel 步进；Testimonials 聚焦记录 `active 1`。 |
| 网络与控制台 | **通过**：48 组运行中 `console.error`、`pageerror`、HTTP ≥ 400、外部域请求均为 0。 |
| 视觉抽查 | **通过（已复验修复）**：使用 `view_media` 抽查浅色与深色 280 px 窄屏截图；第五六轮初查发现 Carousel 聚焦时 `.vc-car-controls` 贴边导致内描边焦点框压住首圆点与下一张按钮，补充 `padding: 0 2px 2px` 并拉长 `loop` 动画落位等待后复验全部无裁切、无重复折角图标、无相邻幻灯片探出。 |
| SSR / 受控宿主 / 真机触摸 / 跨浏览器 | **未覆盖（不适用或待测）**：Labs 仅客户端 Chromium 对比，未做 SSR/hydration、Safari/Firefox、真机触摸手势、`faq-pro` 外部受控 `value`/自定义 `filter` 浏览器挂测、屏幕阅读器实播与内存剖析。 |

## 5. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) node labs/iconiq/groups/content/check.mjs
```

## 6. 交付判断

**Labs 内部对比与三框架移植已完成，可进入父线程集成与人工评审；未晋升为正式包或生产发布。**
