# liquid-gooey：React → Svelte

## 1. 基本信息与范围

转换规范 1.0，2026-12-22，Amp，未独立审阅，待验证。来源 Jakubantalik/Libraries.dev `packages/liquid-gooey/src/index.ts` 0.2.2（React / React DOM ≥18，源锁 React 18.3.1），MIT © 2026 Jakub，全文保留于目标 `docs/src/lib/registry/ui/liquid-gooey/index.ts`。目标 Svelte 5.57.2 runes，Node 24.22.2、pnpm 12.14.0、严格 TypeScript NodeNext。依赖现代 DOM、SVG filters、ResizeObserver、MutationObserver、rAF、matchMedia。现有 registry 和 UI SDK 无同等 SVG 液体绘制引擎；纯视觉层不接管子控件交互，不引入第三方运行时。按委派仅实现组件和本记录，双端比较、浏览器、注册表与共享文档由主任务负责。无 Linear 对应样本，保留来源外观，不作基础组件整体验收。

## 2. 能力合同（运行时均待验）

| 来源 | 原生目标 | 场景与预期、差异 |
| --- | --- | --- |
| Liquid、Liquid.Item | Liquid、Liquid.Item / LiquidItem；children snippet | 子内容可交互；组 div 转发 HTML、事件、ARIA 和 bind:ref；class 替代 className，style 使用 CSS 字符串 |
| 组过滤器 | liquid.svelte | blur 6、contrast 18、fill #fff、filterPadding 24、waviness 0、wavinessFreq .018；空 filter 走默认，可信 SVG 覆盖；内阴影与 spread 用 SVG，普通外阴影用 CSS |
| 默认 morph | 镜像 wrapper + SVG | x/y 0、scale 1、delay 0、smooth；preset、spring 或 duration/ease；重定向从当前值开始，减动即时；半径自动或数字/四角 |
| observe、morph.shape、dissolve | 首元素 + ObserveEngine | 测量模式忽略 x/y/scale；形变、速度、弹性、模糊、advanced；false 关闭、0 保留零强度，active/release/fade 等实时更新 |
| move、bend | 同引擎与原始 tuning | 外部拖动产生尾滴、速度弯曲和 --lg-bend-*；忽略 dissolve，move 提示 |
| melt | 组内前两项配对，首项参数 | 显式 src 或 img；真实节点透明保留点击，SVG 绘制接触、分离，卸载恢复；不足两项不绘制 |
| 类型、默认值、缓动、内部 hooks | index.ts 具名导出；上下文、生命周期和减动用 Svelte | 核对上游类型、常量、easingFunction、presets，组外使用报错 |

## 3. 状态与集成

外部 props 驱动，无值绑定、提交、校验或业务回调。挂载测量 → 镜像动画或观测唤醒 → 静止/再唤醒；切换模式、替换子元素和销毁时注销，隔离多组 ID。引擎物理与几何沿用上游。自定义 filter 仅限可信内容，图片由调用者提供。

## 4. 验收

| 维度 | 场景与预期 | 结果 |
| --- | --- | --- |
| 状态与数据 | 上表默认/非默认、零值、换模式、重置 | 未验证 |
| 表单语义 | 无表单字段 | 不适用 |
| 键盘与焦点、无障碍 | 子按钮 Tab/Enter 保留，装饰 SVG 隐藏 | 未验证 |
| 输入法与国际化 | 无文本输入或格式化；RTL 布局另验 | 输入法不适用 |
| 触摸与指针 | 子元素拖动和点击不被 SVG 拦截 | 未验证 |
| 异步与生命周期、性能与资源 | 动画打断、重复挂卸、观察器和 RAF 释放 | 未验证 |
| SSR 与 hydration | 无服务端 DOM 访问，ID 稳定无重复 | 未验证 |
| 弹层与布局、视觉与适配 | 无浮层；浅深、RTL、宽窄、缩放、相邻项无遮挡，镜像静止位置差 ≤1 CSS px，减动 | 未验证 |
| 安全与隐私 | 仅可信 filter，核对外部图片请求 | 未验证 |
| 类型与依赖 | 严格类型和组件编译 | 通过，见下文 |
| 分发与集成 | 独立安装、实际导入 | 未验证 |

## 5. 环境与证据

Linux orb，Node 24.22.2、TypeScript 5.9.3。2026-12-22 执行：

- `docs/node_modules/.bin/svelte-check --workspace docs/src/lib/registry/ui/liquid-gooey --tsconfig "$PWD/.amp/in/orb-backup/tsconfig-gooey-only.json" --output machine`：0 错误、0 警告。临时配置限本目录和 `gooey-consumer.svelte`，strict、NodeNext、verbatimModuleSyntax、noEmit、skipLibCheck；消费样例覆盖具名入口、复合入口、四种效果、children、bind:ref、选项和常量。
- `docs` 下用 `svelte/compiler` 对目录四个 `.svelte` 逐个 `compile(source, { filename, generate })`，`client`、`server` 各四次均无警告。不等同于 SSR 或浏览器实测；实际运行对照及集成证据待主任务补充。

## 6. 交付判断

本地实现待运行验证。`liquid.svelte` 管理组与滤镜，`liquid-item.svelte` 通过上下文注册 SVG、监测首子元素，`mirrored-item.svelte` 用 `prefersReducedMotion` 和单一 rAF，`melt-pair.svelte` 绘制图片；`observer.ts` 保留测量引擎，`tuning.ts` 映射参数。相较源实现，图片参数更新不重新排队，开发警告依赖 `import.meta.env.DEV`。上游更新需复核全部四种效果、接触释放、减动、子元素交互和滤镜分层。

## 7. 工作台官网预览 · 2026-12-22

范围限定为 [Gooey Preview](https://libraries.dev/gooey) 的 `.detail-examples`；独立 Playground 中的 Melt、调参面板与 Studio 不在三组例子内。Chromium 实测无 canvas、iframe、video，目标为 React DOM、SVG filter 和 CSS，不进行 shader 提取。SOURCE：1280 × 1050、DPR 2 下读取 SVG、计算样式与对应组件 props；未取得官网构建版本。工作台复用上述两个框架的 Liquid，不新增交互原语或依赖。

| 来源与状态 | 工作台合同与差异 |
| --- | --- |
| `.pm` 加号打开，三项点击任一收回，不创建文件 | 200 × 140，四个直径 40 的按钮；相对主按钮位移 (−54,−34)、(0,−64)、(54,−34)，错开 40 ms。默认采用官网 Bouncy 展开与收起反馈，另提供 smooth、减动。 |
| `.sl` 拖动停留，move 拉伸 0.6、尾滴 0.35 | 桌面宽 936 时滑轨区约 224 × 80，轨道高 8，滑块 24。默认 45%，拖动与键盘调整同步工作台数值；双栏单独操作。 |
| `.dgc` 拖动受组边界限制，松开或取消归心 | 文件夹 261 × 46，图标 16、图标底 32、间距 8、字 13；bend 纵向 0.6、横向 0.35，内容系数 0.3，400 ms 回弹。仅演示拖动，不打开文件。 |

**双端预览部分验收。** `docs/src/lib/features/workbench/effects/gooey.svelte` 和 `apps/effects-comparison/Gooey.jsx` 共享 `gooey.ts`、`gooey.css`。时序与外观以官网暗色为依据；浅色、smooth 和窄屏布局为工作台适配。官网 390 px 视口下滑轨仅 3.625 px、文件夹超出单元格；这里在容器宽度 <620 px 时改为上下排列。实测桌面展示区与官网同为 936 × 696，窄屏高度 480 px，相邻面板留 12 px。

- Linux orb、Node 24.22.2、React 19.2.3、Chromium 159、DPR 2。`docs/node_modules/.bin/svelte-check --workspace docs/src/lib/features/workbench/effects --tsconfig "$PWD/.amp/in/orb-backup/gg/tsconfig.json" --output machine` 为 0 错误、0 警告。`node .amp/in/orb-backup/gg/build.mjs` 以 Vite 7.3.6 打包隔离双栏样例成功；共享舞台 CSS 的 `/avatars/02.png` 未解析，不用于本场景。四个代码文件通过 `oxfmt --check`。
- `agent-browser` 每栏 640 px 暗色 bouncy、320 px 浅色 smooth 及减动：四按钮位置符合上表，点击展开及子项收起均可，文件夹与滑块无重叠。640 px 下拖动滑块 40 → 100，拖动文件夹至右上限 (45.5, −82) 后归心，两端相同。减动时打开后 `document.getAnimations()` 为空；滑块依赖观察器下一帧同步，静止后 SVG 与 DOM 横坐标一致。复查截图位于 orb 临时目录 `.amp/in/orb-backup/gg/{open,small}.jpg`。
- 键盘回归：React 侧先前 Tab 误入装饰 SVG 的 `g`，工作台用 `interactivity: inert` 排除。复验两端打开后 Tab 至 New file、Enter 关闭并还焦、Tab 至 Demo slider、Home → ArrowRight，值为 1。旧浏览器对此 CSS 的支持、真机触摸、辅助技术、取消拖动及 SSR 未验。仅覆盖预览，不替代组件全量验收、分发或主入口集成验证。
