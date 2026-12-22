# Effects · Libraries.dev → Valar Svelte

2026-12-22，Amp，按转换规范 1.0。八项已实现，部分验收，尚未独立复核或发布。对照页左侧运行 [Libraries.dev d25a1ec](https://github.com/Jakubantalik/Libraries.dev/tree/d25a1ec56affa146096b509626b2eb87ce8d1587/packages) 的 React 组件。两侧共用本地示例，不代表所有官网场景均已复现。

## 试用和接入

文档站 `/effects` 按名称切换，支持 `#voice-ring` 等安装名直达。工作台可切换浅深主题、样式、主要连续参数、减动和重置。调节只影响当前示例。语音默认使用模拟音量，图片使用本地示例，不请求麦克风或生成图片。选择图片显现时才加载 Three.js。完整调用见 `docs/src/lib/features/workbench/effects/stage.svelte`，参数见同目录 `fixtures.ts` 和各组件导出的类型。

安装名对应本地 `styles/valar/<安装名>.json`；共享包从 `@valar/svelte-ui/<安装名>` 具名导入。Svelte 端不需要 React。沿用上游引擎，框架相关的引用、插槽、挂载、更新与释放改为 Svelte 5 实现。

| 批次 / 接口记录 | 安装名 | 导出与示例 | 两侧实测宽 × 高（CSS px） |
| --- | --- | --- | --- |
| 1 [边框](beam-orb-react-to-svelte.md) | border-beam | BorderBeam，提示卡、小按钮、搜索框、加载卡 | 376 × 148、36 × 36、366 × 42、250 × 94 |
| 1 [液态](liquid-gooey-react-to-svelte.md) | liquid-gooey | Liquid + Liquid.Item，[菜单、滑块、文件夹](https://libraries.dev/gooey) | 按钮 40 × 40、滑块 24 × 24、文件夹 261 × 46 |
| 1 [光球](beam-orb-react-to-svelte.md) | thinking-orbs | ThinkingOrb，[九种状态](https://libraries.dev/orbs)与单项预览 | 56 × 56、20 × 20 |
| 2 [光晕](voice-effects-react-to-svelte.md) | voice-glow | VoiceBeam，[手机模拟听写与输入框](https://libraries.dev/voice) | 273 × 357、371 × 104 |
| 2 [光环](voice-effects-react-to-svelte.md) | voice-ring | VoiceRing，[彩色、单色各两种状态](https://libraries.dev/voice-ring) | 四个 150 × 150 |
| 3 [金属](metal-fx-react-to-svelte.md) | metal-fx | MetalFx + MetalBadge，[输入卡、发送箭头与 New](https://libraries.dev/metal) | 448 × 108、40 × 40、45 × 25 |
| 3 [图片](img-fx-react-to-svelte.md) | img-fx | ImageGeneration，[三种加载与显现](https://libraries.dev/image) | 320 × 320、两张 180 × 180 |
| 3 [波浪](waves-react-to-svelte.md) | distortion-waves | DistortionWave，模拟转账 Confirm → Done；进度非零时手动定位 | 380 × 447 |

## 如何复现原版对照

Node 24.22.2、pnpm 12.14.0，仓库根目录安装依赖后执行下列命令。原版只用于独立对照应用，不参与 Valar 分发。已有 checkout 时先核对版本，不覆盖本地改动。

```sh
src=.amp/in/orb-backup/upstream
git clone --filter=blob:none --sparse https://github.com/Jakubantalik/Libraries.dev.git "$src"
git -C "$src" sparse-checkout set packages
git -C "$src" checkout --detach d25a1ec56affa146096b509626b2eb87ce8d1587
pnpm --filter @valar/effects-comparison dev
```

左侧直接运行 React 19.2.3 原版，右侧运行 Svelte 5.57.2。共用输入和容器样式，独立计时。上方调参同时作用于两侧，卡片内的点击需各执行一次。先看深色默认示例，再切浅色、第二个样式、滑杆 Home、320 px 窄屏。重置可重新播放。随机粒子和动画不同帧不能用逐像素相等判断。

## 集成验收与边界

- Chromium，2 倍像素密度，双端对照栏宽 530 px 和 320 px，间距 16 px，按内容自动调高。菜单可开关，滑块可拖动，文件夹松手归位；模拟音量驱动听写和光环，金属箭头响应指针，图片切换可观测到周期事件。
- 独立打开官网 Preview 和 `/effects`，1280 px 视口下实测六个展示区宽度均为 936 px。按光球、液态、光晕、光环、金属、图片顺序，两边高度均为 1129、696、779、300、496、696 px。照片与上游示例文件一致。文字扫光、图标、玻璃表面及随机帧仍可能有差异。仅对照公开预览，不包含独立 Playground 全部调参项或 Studio。
- [Beam](https://libraries.dev/beam) 读取四种示例的实际尺寸、旋转与线条参数，搜索框周期 3.1 秒。为便于同时观察，四项紧凑排列、共用开关。[Waves](https://libraries.dev/waves) 对照点击后 200 ms、820 ms 及结束画面，形变、彩色波前和完成状态可见。采用本地静态插画，徽标切换、细节及帧间色彩不保证完全一致。
- Chromium 模拟触摸，390 px，确认粗指针、页面宽 390 px、系统减动初始选中。轻触波浪后新画面不透明度为 1。工作台首次打开 Three.js 请求为 0，切到图片后为 1。
- Chromium 模拟麦克风，分别为光环和光晕挂载两个实例，共用同一输入。1.5 秒内每个实例均收到非零音量，卸载后音轨 ended，页面剩余画布 0。未使用用户设备或真实录音。
- `pnpm --filter docs test:consumer` 将八项安装至独立项目，严格类型检查、构建、预览、逐项切换和归零、金属画布透明与恢复、图片样式与波浪正逆向终态通过。随后既有 Rating 数字键 4 测试未选中 4 / 5；用原版测试脚本不安装动效也复现，未修改评分行为。共享包另经构建和检查。
- 待验：真实手机和麦克风、Safari / Firefox、全部参数排列、权限与异常路径、长时多实例负载和逐帧轨迹。软件渲染时出现 WebGL 读回性能提示，不据此推断真机帧率。未作为 Linear 基础组件开放。

## 授权边界

八项 Web 源码为 Jakub Antalik © 2026 MIT，各入口保留许可。Three.js 0.149.0 为 MIT，金属使用 @paper-design/shaders 0.0.80（Apache-2.0）。[上游说明](https://github.com/Jakubantalik/Libraries.dev/blob/d25a1ec56affa146096b509626b2eb87ce8d1587/README.md)将 Studio 导出、Pro 预设和配方另行授权，本次没有复制这些内容。

[模型许可 1.8](https://github.com/Jakubantalik/Libraries.dev/blob/d25a1ec56affa146096b509626b2eb87ce8d1587/LICENSE-MODEL.md)第 3、4 节只允许随使用它的产品分发，商业发布需要适用计划，购买计划也不意味着可以作为通用组件独立再分发。三者均未打包：

- Magnetic UI：提供 React、React Native、iOS 和 Android 工具包，未提供原生 Svelte 版本。
- Voice Position：仅 iOS；语音光环接受方向参数不代表具备声源定位能力。
- Mood Recognition：React 工具包；另有限制欧盟工作、招聘、教育用途及各地身份识别、行为评分等用途。语音可视化不包含情绪识别。
