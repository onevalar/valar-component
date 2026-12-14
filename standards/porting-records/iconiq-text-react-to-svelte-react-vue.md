# Iconiq Text 组：React → Svelte、React、Vue

## 1. 基本信息与范围

- **日期与责任方**：2026-12-14，Valar Labs `text` 组独立交付（未独立人工审阅）。
- **来源固定版本**：[edwinvakayil/iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry)，MIT 许可（原版 `LICENSE` 保留于 `labs/iconiq/original/LICENSE`）。
- **覆盖组件（9 项）**：`dia-text`、`morph-texts`、`reveal-text`、`shimmer-text`、`text-inertia`、`text-loop`、`typewriter`、`typography`、`marker`。
- **原版运行环境**：React 19.2.7、Motion 12.42.0、class-variance-authority 0.7.1、clsx 2.1.1、tailwind-merge 3.6.0，独立锁文件运行于 `labs/iconiq/original/`。
- **目标运行环境**：Svelte 5.57.2（runes）、React 19.2.3（hooks）、Vue 3.5.45（`<script setup>`），复用仓库 `@valar/{svelte,react,vue}-ui` 0.1.0 原语与语义 `theme.css`，无 `motion` 运行时依赖。
- **范围边界**：仅交付 Labs 内部对比与原生组件验证，不修改正式组件包、全局样式、主题 token、导航或 registry。

## 2. 能力对照与状态设计

共用纯 TypeScript 算法与静态数据位于 `labs/iconiq/groups/text/logic.ts`，作用域样式位于 `labs/iconiq/groups/text/styles.css`（全量以 `.vt-*` 限定，不污染宿主及其他组）。

| 组件 slug | 原版核心能力 | Valar 三端原生合同 | 右栏现有参考与有意差异 / 缺口 |
| --- | --- | --- | --- |
| `dia-text` | `text`（单/多词）、彩带扫过 `background-clip: text`、多词宽度过渡、`fixedWidth`、`repeat`、`triggerOnView`、`sr-only` | 原生 `rAF` 三次缓动扫光、`var(--indigo/pink/orange/teal/blue)` 语义色盘与 `var(--foreground)`、`fixedWidth`/动态测宽、循环与重播事件 `onCycle`；减动直接显示终态 | 右栏：`@valar/*-ui/badge`（静态标签）。差异：采用 Valar 语义色盘替代固定十六进制；Vue/Svelte 示例默认挂载即播，未暴露 `ref` 转发 |
| `morph-texts` | SVG `feColorMatrix` + `feComposite` 阈值溶合滤镜、双层模糊缩放交替、最长词占位、`subtext` | 保留同参数 SVG 阈值滤镜与双层 900ms 交叉过渡，新增 `paused` 与 `stepSignal` 手动步进及 `onChange`；减动下禁用滤镜与模糊直接切换 | 右栏：`@valar/*-ui/badge` + `button` 静态切换。差异：沿用宿主字体而非硬编码 Space Grotesk |
| `reveal-text` | `split`（`word`/`char`）、多行、`stagger`、`delay`、`blur`、`yOffset`、粗指针与减动禁用模糊、`sr-only` | 共享 `buildRevealUnits` 拆分与阶梯 CSS 变量延迟，`--motion-ease-enter` 缓动、粗指针/减动自动去模糊、重播与按词/按字切换 | 右栏：`@valar/*-ui/label`。差异：用 CSS 缓动替代 Motion 弹簧，不单独暴露 `spring` 物理参数 |
| `shimmer-text` | `as`、`duration`、`spread`（`length * spread` px）、线性无限扫光 | 纯 CSS 线性扫光、`var(--muted-foreground)` 底色与 `var(--foreground)` 高光自适应明暗，支持速度档位与暂停；减动下保持静止可读前景色 | 右栏：`@valar/*-ui/skeleton`（块级占位）。差异：使用语义 token 而非固定 `#a1a1aa/#000` |
| `text-inertia` | 指针速度采样、`pointerenter` 触发单字 `x/y/rotate` 惯性踢动（钳制 ±46px / ±18°）、150ms 后阻尼弹簧回弹（58/16/1.35） | 共享阻尼弹簧物理引擎 `createInertiaEngine`（无外部动画库），支持指针划过与键盘按钮“拨动测试”，静止自动休眠、卸载清理计时器与 `rAF`，减动下禁用位移保留 `onKick` | 右栏：`@valar/*-ui/badge` 静态词签。差异：脉冲测试统一横向偏移方向避免相邻词撞叠；Svelte 根容器补 `role="group"` 满足无障碍 |
| `text-loop` | 最长项占位、裁剪区纵向弹出/滑入（`popLayout`）、`interval`、`onIndexChange` | 最长词网格占位、进出双层同步纵向过渡（`--motion-duration-slow` + `--motion-ease-enter/exit`）、支持暂停与手动步进；减动下即时切换 | 右栏：`@valar/*-ui/badge`。差异：面向字符串数组而非任意 ReactNode 列表，未暴露自定义 Motion `variants` |
| `typewriter` | 逐字输入、随机错字（`!@#$%^&*()QWERTY`）回删与二次纠错、闪烁光标、完成后循环、`aria-live="polite"` | 共享状态机 `createTypewriterEngine`，支持 `duration`、`glitch` 开关、`loop`、`paused`、重打与 `onComplete`；减动下立即显示完整文本且光标不闪烁 | 右栏：`@valar/*-ui/kbd`。差异：原版无暂停与无错字开关，适配版作为可选演示控制补齐并保留默认带错字循环 |
| `typography` | 22 级排版阶梯（Title/Label/Paragraph/Subheading/Doc 五组）、默认语义标签（`h1–h6`/`p`）与 `as` 覆盖 | 完整映射 22 级字号/行高/字重/字距与默认语义标签，支持 `as` 覆盖、5 组与全部 22 级交互浏览 | 右栏：`@valar/*-ui/label` + `separator`（仓库尚无独立 Typography 原语） |
| `marker` | 12 种手绘标注（`wavy`/`circle`/`highlight`/`underline`/`line`/`dottedUnderline`/`doubleUnderline`/`strikethrough`/`crossOut`/`arrow`/`bracket`/`box`）、粗糙滤镜、描边动画与双笔画错峰、`highlight` 置底 | 完整实现 12 种标注、独立实例粗糙滤镜、`pathLength="1"` CSS 描边与 `scaleX` 展开、双笔画 0.16s 错峰、语义色盘；减动或 `animate=false` 静态呈现 | 右栏：`@valar/*-ui/marker`（分节线/底边线分隔符，明确体现与行内手绘标注的职责差异） |

## 3. 逐项验收结果

验证环境：Node 24.22.2、pnpm 12.14.0、Linux Chromium（`~/.agent-browser/browsers/*/chrome`）、1280×830 DPR 2、本地 `http://127.0.0.1:5238/`。

| 维度 | 结论与实测证据 |
| --- | --- |
| 构建与依赖隔离 | **通过**：`node labs/iconiq/build.mjs` 四个独立产物全部构建成功，三端产物不含 `motion`；原版依赖隔离在 `labs/iconiq/original/` |
| 静态类型检查 | **通过**：`tsc -p labs/iconiq/react --noEmit`、`vue-tsc -p labs/iconiq/vue --noEmit`、`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings` 均 0 错误 0 警告 |
| 单元测试 | **通过**：`node --test labs/iconiq/groups/text/logic.test.ts` 4/4 通过（覆盖 Dia 渐进缓动、Reveal 拆分、Shimmer/Inertia 工具、22 级 Typography 与 12 种 Marker 元数据） |
| 真实三栏运行与交互 | **通过**：`labs/iconiq/groups/text/verify.mjs` 实测 9 组件 × 3 框架 = 27 组全部挂载就绪（`data-ready="true"`），交互操作均产出事件日志且状态正确更新，无控制台错误、无页面异常、无 HTTP ≥ 400、无外部网络请求、横向溢出 ≤ 2px |
| 明暗 / 减动 / 窄屏 / 边界 | **通过**：在 Svelte 下实测 `dark + reduce + compact (280px)` 组合，覆盖 `dia-text`（`multi`/`empty`）、`morph-texts`（`paused`）、`text-inertia`（`strong`）、`typography`（`headings`）、`marker`（`showcase`）；并通过 `view_media` 人工视觉复核 `dia-text`、`morph-texts`、`marker`（默认与深色 12 种总览）、`typography`、`text-inertia` 截图，修复了 MorphText 副标题间距偏紧与 Inertia 脉冲相撞问题 |
| 键盘与焦点 | **通过（局部）**：所有演示按钮复用 Valar `Button` 或 `.vt-btn` 内描边焦点（`outline: 1px solid var(--ring); outline-offset: -1px`），无组件外聚焦环；未测完整读屏播报 |
| SSR / Hydration | **不适用**：Labs 宿主为独立浏览器客户端对比框架 |
| 未覆盖 / 已知限制 | 未在 Safari、Firefox 或真机触屏测试；`text-inertia` 物理曲线采用半隐式欧拉阻尼弹簧，与 Motion 弹簧在极限帧率下可能存在细微轨迹差异；未执行主站全量 `pnpm build`（由父线程负责总集成与存量回归） |

## 4. 复现命令

```sh
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
node --test labs/iconiq/groups/text/logic.test.ts
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) CAPTURES=.amp/in/orb-backup/text-captures node labs/iconiq/groups/text/verify.mjs
```
