# metal-fx：React → Svelte

## 1. 基本信息与范围

按 [转换规范 1.0](../COMPONENT_PORTING.md)，2026-12-22，Amp，未独立审阅，状态：部分验证（官网示例见 §7，§2–5 保留初次组件级记录）。
来源：提供的 `upstream/packages/metal-fx/src/index.ts`（`d25a1ec56affa146096b509626b2eb87ce8d1587`，Jakub Antalik，metal-fx 2.0.11，React / React DOM peer ≥18，包内锁 18.3.1）。`index.ts` 保留 MIT 和两份 NOTICE，另附 `NOTICE`、`LICENSE-Apache-2.0`；Paper Design shaders 0.0.80（Apache-2.0）原样顶点着色器和包内片元着色器。
目标：`docs/src/lib/registry/ui/metal-fx/index.ts`，Svelte 5.57.2 runes，Node 24.22.2、pnpm 12.14.0，现代浏览器 WebGL2、Canvas 2D、ResizeObserver。未找到 registry 或 UI SDK 等价金属渲染器；是装饰层，不重建按钮交互。无服务、密钥、Provider 或图标依赖。用户指定保留原设计，不按 Linear 改色；不是 Linear 基础组件验收。比较页、实际浏览器、注册表、依赖和共享文档由集成方负责。

## 2. 能力对照与预期

|来源|目标实现与验收场景|差异或限制|结果|
|---|---|---|---|
|MetalFx 包裹单个元素|MetalFx.svelte：children snippet、div 属性/事件、className 或 class、style、bind:ref；默认 normalizeHostStyles=true，关闭时保留原表面|原生 CSS 字符串；规范化时补键盘内描边|未验证|
|button / circle|默认 button，按子元素半径或 borderRadius，circle 固定短边一半；scale=1、shaderScale、ringCssPx 可改，DPR/尺寸变化重测|保留原引擎几何|未验证|
|主题与实例|auto 跟随系统或指定 dark/light；chromatic 默认，另有 silver/gold；strength 1→0→1、glowGain=1、paused=false→true 冻结，首帧显示|preset 由所有实例共享，暂停按实例|未验证|
|叠层|disableGlow 默认 false，innerShadow 默认无，可 true 或对象；mask 接受 2D 上下文、设备宽高及 DPR，glowMode 默认 mask，可 ring；暗色 reflectionTargets 支持独立 strength|支持元素或 current 引用|未验证|
|MetalText|MetalText.svelte：字符串、font、color，metalOpacity=.62、shaderScale=2.8、glow=false、glowGain=2.5，innerShadow 1/.5/.9 或 null；检查换字、字体、主题及反射|保留文本 DOM，接受 snippet|未验证|
|MetalBadge|MetalBadge.svelte：默认 New，45×25 乘 scale；.8/1.6、core 46/100/.94/49、gradient 0、glow .41、textColor #323232；检查空字符串及缩放|接受 snippet 或字符串|未验证|
|useMetalBend / useMetalTextReflection|初始化时传元素 getter 或 current 引用，分别验证 ring/all、按下取消及重建文字反射遮罩|用 Svelte effect 释放|未验证|
|index 全部引擎导出|保留 engine 的创建、更新、变形、重绘、销毁、共享预设/暂停、检测、文本工具、光晕订阅、光标精灵、遮挡、弯曲、常量和类型|ESM .js 相对路径|未验证|

## 3. 状态与集成

无表单值、独立受控模式或新增事件。子元素持有交互；外部更新 props → 同步实例/图层。无 WebGL2 时只包裹原内容；支持时测量 → 首帧 → 可见运行/暂停或离屏 → 恢复 → 卸载，释放观察器、帧、反射和实例。按源版保留共享循环和样式注入。升级时复核共享状态、字体遮罩、离屏与销毁。

## 4. 逐项验收

|维度|适用场景和预期|结果|
|---|---|---|
|状态与数据|按能力表逐项改变、重置，事件次数与原生一致|未验证|
|表单语义|自身无表单语义，子按钮提交不被拦截|未验证|
|键盘与焦点、无障碍|Tab、Enter、Space，子按钮可见焦点、名称不重复，装饰层无焦点|未验证|
|输入法与国际化|不编辑，无 IME；中文、长标签、RTL 对照字形|未验证|
|触摸与指针|点击、取消、悬停、弯曲不遮挡操作|未验证|
|异步与生命周期、性能与资源|延迟字体加载、反复挂卸、多实例、共享暂停、上下文恢复|未验证|
|SSR 与 hydration|无浏览器全局崩溃或 hydration 警告，检查降级|未验证|
|弹层与布局、视觉与适配|无 Portal；等宽窄/宽、浅深、缩放、邻接反射、减动偏好；同字体和 DPR 下包围盒误差 ≤1 CSS px，不比较随机光斑相位|未验证|
|安全与隐私|本地文字光栅化和自定义 mask，调用者应只用可信配置，不外传|未验证|
|类型与依赖|严格检查公开入口、组件与引擎|局部通过，依赖安装未验证，见 §5|
|分发与集成|独立安装 registry/包，校验 shader、许可、真实对照与交互|未验证|

## 5. 验证环境与证据

Linux orb，Node 24.22.2、TypeScript 5.9.3、svelte-check 4.7.4。2026-12-22 仅限局部编译与类型检查；未运行原版或目标浏览器。

- `docs/node_modules/.bin/svelte-check --tsconfig .amp/in/orb-backup/metal-fx-check.json`：首次缺少 `@paper-design/shaders` 并发现三处非响应式引用警告。改用 `$state`，临时配置按上游 package-lock 摘要校验 0.0.80 tarball 后以 `paths` 指向其真实 `dist/index.d.ts`，未修改项目依赖。范围为本目录及临时消费示例 `metal-fx-consumer.svelte`，strict、NodeNext、verbatimModuleSyntax、skipLibCheck，复查 0 错误 0 警告。消费示例涵盖绑定、两种 children、mask、反射和两个钩子。
- `docs` 下 `node --input-type=module` 调用 `svelte/compiler` 的 `compile` 和 `compileModule`（钩子先由 TS 转为 ESNext），client/server 各编译三个组件、两个钩子，均无警告。TypeScript `createSourceFile` 比较两端 `index.ts` 命名导出：来源 72 个全部保留，新增 `MetalFxRef`、`MetalBadgeProps` 和 `MetalTextProps`。不代表已做 SSR 渲染或浏览器实测。

## 6. 交付与结论

待验证。目标端在无 WebGL2 时也不添加文字阴影画布；文字反射通过 DOM 观察器响应遮罩重建，不轮询。未增加系统减动自动暂停，遵从来源，由使用方驱动暂停。集成方需安装 `@paper-design/shaders@0.0.80`，保留引擎目录结构和许可，补运行时、对照、安装和共享入口证据后再判断完成。

## 7. 工作台官网示例复测（2026-12-22）

按用户指定复现 [Metal](https://libraries.dev/metal) 的前两行，不包含下面的 Playground、Studio 或付费组件。React 对照 `apps/effects-comparison/Metal.jsx` 使用提供的原包源码；`docs/src/lib/features/workbench/effects/metal.svelte` 使用已有 Svelte 组件，两端共用 `metal.ts` 与 `metal.css`。未改变注册表 API、发布范围或基础组件验收状态。

- **SOURCE**：在官网 Chromium 1280×720、DPR 2，隐藏 `#playground-root` 中的画布会移除金属、高光和反射，保留输入框、文字与白色徽章底。React 运行时参数确认 `chromatic`、暗色、圆形、内阴影，反射目标仅 Auto。示例接收 0.9，圆环再乘 0.9；`MetalBadge` 接收 0.9，内部再乘 0.8。故工作台强度 100 时分别为 0.81 与 0.72。箭头无发送或暂停操作；输入后点击保留原文，＋、Agent、Auto 是装饰而非菜单。
- **PARTIAL**：通过组件源码回放，不主张官网与所给包的内部 shader 版本、随机光斑或动画相位相同。官网另有 Mac 光标精灵，本例保留引擎默认值。浅色、减动、切换 silver/gold 为工作台扩展，不是官网两行的默认状态。`MetalBadge` 默认写回共享预设，故非默认配色在子组件初始化后重新同步；减动时冻结圆环，关闭弯曲和邻接反射，以同尺寸静态 New 替换无 `paused` 属性的徽章，避免暂停页面上其他实例。
- 运行环境：Node 24.22.2，Vite 7.3.6，React 19.2.3，Chromium。orb 临时目录 `.amp/in/orb-backup/metal-demo/` 保留 `scout-card.json`、`replay-manifest.json`、`qa-report.md`，以及 `compare.jpg`、`fiber`、`sourceProps`、`styles`、两端 JSON 与 `paired.jpg`。`node build.mjs` 的初始 React 回放与 `node build.mjs editable` 的独立双端构建通过；`docs/node_modules/.bin/svelte-check --tsconfig .amp/in/orb-backup/metal-demo/tsconfig.json` 为 0 错误、0 警告。未以此代替完整工作台、SSR、安装、触屏或组件全部 API 验收。
- `bash .amp/in/orb-backup/metal-demo/check.sh`：两端默认 936×496（314 + 12 + 170），输入卡 448×108、输入区 291.19×16，＋ 36×36，Agent 与 Auto 分别 77.66×36、70.39×36，箭头 40×40，Live mode 97.72×24，New 45×25，与官网桌面测量一致。输入 Hello、Tab 到 Send、指针移近触发 `data-mfx-bend`、点击保留文字；暗色 7 层画布，浅色 silver 50% 无邻接反射，强度 0.405/0.36。320px 宽 gold 下输入卡 304×108，间隔由 12 缩为 6px，控件未重叠；比官网窄屏主动收紧内边距，≤265px 省略 Agent。减动前后恢复 gold，减动下移动指针无弯曲、无反射图层，两次读取圆环、光晕和内阴影编码长度不变。
