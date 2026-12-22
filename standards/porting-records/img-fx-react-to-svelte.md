# img-fx：React → Svelte

## 1. 基本信息与范围

按转换规范 1.0，2026-12-22，Amp，未独立审阅；状态：待验证。来源为提供的 @jakubantalik/libraries 快照 `packages/img-fx/src/index.ts` 和 `ImageGeneration.tsx`（img-fx 0.5.2，包声明 Jakubantalik/img-fx，锁定 React 18.3.1、Three 0.149.0）。Jakub Antalik 2026 MIT 全文保留于目标 `docs/src/lib/registry/ui/img-fx/index.ts`。Three 为 MIT 外部依赖。

目标 Svelte 5.57.2 runes、TS 5.9.3 strict NodeNext、Node 24.22.2、pnpm 12.14.0。浏览器需支持 WebGL、Canvas 2D、ResizeObserver、rAF。无服务、密钥、字体、内置照片或 provider。现有 registry 和 UI SDK 未见等价图像生成特效；此为装饰层，非交互控件，沿用原生 Three 引擎、原色板及层级，不改变宿主图标与间距。本任务仅实现组件并做局部编译检查，依赖安装、双端实页、浏览器、registry 和共享文档由集成方负责。

## 2. 能力对照

| 来源 | 目标及实现 | 差异与待验证场景 |
| --- | --- | --- |
| children、div 属性、className、style | ImageGeneration 的 children snippet、原生 div 属性、class 或 className、CSS 字符串 style | 对象样式改为 CSS 文本；验证覆盖背景、事件透传、子卡片尺寸与首角圆角或显式 borderRadius=0 |
| preset 默认 pixels-organic，另有 pixels-mechanic、sweep-gradient，theme 默认 auto | presets + HTML data-theme、class、color-scheme、系统偏好、dark 回退；支持强制 light/dark | 实测动态切换与 SSR 首屏 |
| strength/speed/pixelScale 均为 1；cardBg、colors、fragmentShader 可选 | renderer 同步透明度、强度、速度、网格、背景、7 槽色板与页面共享 GLSL | 验证 0/2 强度、空槽、取消覆盖、暂停重绘及多实例 |
| images 单值或数组，默认空；autoReveal/paused 默认 false | cycle + reveal，excludeSrcs 每次选图前读取，排除全部时回退 | 验证空串、更新、失败重试、手动与自动，以及 onCycle({phase,src}) 顺序 |
| revealInitialDelay 秒数/区间，默认 0–1.5 秒抖动；revealDelayRange 默认 [2,4] 秒 | 首次延迟挂载时解析，其余选项实时更新；revealHoldMs=2000 支持区间，revealFadeOutMs=300 | 验证零值、区间与暂停恢复 |
| ref：element、triggerReveal、triggerHide、triggerRegenerate、isImageActive | bind:this 暴露同名成员和 ImageGenerationHandle | 验证手动保持、隐藏、重新生成与未挂载时清理 |
| index.ts 具名 API | 原公共类型、PRESETS、颜色工具、引擎、帧率/DPR、采色、着色器与缓动 | 原生 TS、相对 .js 导入，不依赖 React；验证消费者直接导入 |

## 3. 状态与集成设计

外部 props 控制参数，不双向绑定阶段。内部 idle → reveal → visible → hide → idle；图片解码后才发 reveal；manual 保持到主动隐藏，活动时忽略重复 reveal。reveal/visible 时可 regenerate，发 idle，默认采色、必要时切随机像素预设，4000ms 后揭示并手动保持，visible 恢复色板；可禁用采色或自动结束。源码实际 triggerHide 不处理 idle（含持续再生成），与 README 有别，应以 triggerReveal 结束。挂载才初始化 GPU，卸载撤销观察、帧、调度和实例。

## 4. 逐项验收

| 维度 | 场景与判据 | 结果 |
| --- | --- | --- |
| 状态与数据 | 对照上述默认值、边界、外部更新及事件顺序，阶段和 src 应一致 | 未验证 |
| 表单语义 | 无表单字段 | 不适用 |
| 键盘与焦点 | 子按钮 Tab 与激活不被遮挡 | 未验证 |
| 无障碍 | 两层 canvas aria-hidden，保留子内容语义 | 未验证 |
| 输入法与国际化 | 无输入与文案，RTL 随宿主 | 输入法不适用，RTL 未验证 |
| 触摸与指针 | 点击穿透、滚动不拦截 | 未验证 |
| 异步与生命周期 | 换图、错误、暂停、快速操作、销毁后无回调 | 未验证 |
| SSR 与 hydration | 无浏览器全局访问错误、无重复实例 | 未验证 |
| 弹层与布局 | 无弹层；窄宽父容器和相邻控件，画布边界误差 ≤1 CSS px | 未验证 |
| 视觉与适配 | 三预设、浅深、缩放、动效中段、paused；无内建减动，宿主控制 | 未验证 |
| 性能与资源 | 多卡片共享 GL、出屏、卸载、反复挂载 | 未验证 |
| 安全与隐私 | 只传可信 GLSL 和同源图片，跨域可能污染画布 | 未验证 |
| 类型与依赖 | TS、Svelte 编译与公共类型 | 通过（仅局部静态检查） |
| 分发与集成 | 独立安装、示例与双端实页 | 未验证 |

## 5. 验证环境与可重复证据

Linux orb。双端比较需相同图片、主题、视口和随机种子，按上表操作并记录阶段，不以静态检查代替实页。

2026-12-22，Three 和 @types/three 均为 0.149.0：

- `pnpm --filter docs exec tsc --noEmit --module NodeNext --moduleResolution NodeNext --strict --target es2022 --skipLibCheck --verbatimModuleSyntax src/lib/registry/ui/img-fx/index.ts` 通过。
- `pnpm --filter docs exec svelte-check --tsconfig ../.amp/in/orb-backup/img-fx-check/tsconfig.json`：临时 strict NodeNext 配置仅包含 img-fx 和绑定 ImageGenerationHandle、传入 images 与 onCycle 的 consumer.svelte。修正 host 空值收窄后 0 错误、0 警告。
- 从 docs 用 `svelte/compiler` 的 `compile` 分别以 `generate: 'client'` 和 `'server'` 编译 `image-generation.svelte`，均无警告；客户端产物包含 element getter。未运行浏览器或 SSR 服务。

## 6. 交付与结论

Svelte 作用域样式替代全局 style 注入；挂载后解析 auto，观察首子元素替换；调度启动后重新应用 paused，避免来源 start 清除暂停；新选图、停止和销毁会使旧加载结果失效，但不取消共享图片下载。上游更新需复查引擎、共享状态、生命周期与全部句柄行为。

工作台部分验收，见[集成记录](libraries-effects.md)。[官网 Image](https://libraries.dev/image) 的三张照片分别与 d25a1ec `packages/img-fx/demo/public/images/Untitled{,2,4}.jpg` 逐文件 SHA-256 相同，工作台本地引用，保留原目录所属包的 MIT 许可，不进入组件包。按官网实例恢复三种样式、20 px 圆角和默认随机时序。Chromium DPR 2 实测主图 320 × 320，下排两张 180 × 180；观察到加载和显现两阶段，读取两个框架覆盖画布中心像素确认照片出现。切换单项、浅色窄屏和减动通过，照片顺序独立随机。
