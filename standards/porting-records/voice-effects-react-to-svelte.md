# VoiceBeam、VoiceRing、VoiceOrb：React → Svelte

## 工作台 Preview 补充合同 · 2026-12-22

仅组合现有引擎，不改注册表、包或麦克风接口。对照 [Voice](https://libraries.dev/voice) 和 [Voice ring](https://libraries.dev/voice-ring) 的 `.detail-examples`，不含 Playground、付费功能或真实录音。React 19.2.3 对照端使用上述 MIT 源码，Svelte 5 runes 端使用现有移植；共享场景、CSS、合成音量，不共享交互状态。

| 官网实测（Chromium 1280×860 DPR 2） | 工作台合同 | 差异 |
| --- | --- | --- |
| 273×357 手机，mobile、glow、scale .85、radius 44.88；`onLevel` 推进听写 | 9 秒周期，手机偏移 4.5 秒；包络高于 .22 且间隔大于 320 ms 增加一词，低于 .05 超过 2.5 秒清空 | 文字、图标及表面本地实现，不复制站点资产 |
| 371×104 输入，default、dither、pixelMagnet 0 | 可编辑，不提交；手机与输入框同时演示 | 官网两处 Close 点击不停止，Add、Agent、Voice 无业务处理；本地作为装饰，不增加空操作焦点 |
| 四个 150×150 Canvas：彩色、单色各 listening 与 processing，后者 level=0 | Listening / Speaking 是一个 listening 实例的标签，不循环切换 state | 根据容器宽度排版 |
| 自动播放，官网无上述预览的音量控制 | value=100 表示原始模拟音量，0 表示无信号，reduced 暂停，theme 随工作台 | variant 0 沿用官网；1 交换手机和输入的外观或让单色组在前，保留全部示例 |

### 工作台验收（部分通过，独立于下文组件 API 验收）

- SOURCE：官网预览隐藏绘制层时手机、输入框的光效与四个环分别消失，其他界面保留。逐项检查 React 实例参数、2D Canvas、CSS/SVG 合成和前后帧。`voice-mocks-CJVhFSLp.js` 的时钟按秒驱动，前 6.6 秒有信号、后 2.4 秒静音；9 秒仅是门控周期，不保证每轮重新听写。官网与本地均观察到全文保留。听写居中，按官网关键帧逐词从 3 px 模糊到清晰，实测 550 ms。工作台不访问媒体设备。GUESS：示例图标、字体、玻璃表面与标签扫光近似。
- `pnpm --filter @valar/effects-comparison dev`（需上文 SHA 的源码放入 `.amp/in/orb-backup/upstream`），选择语音两项。`apps/effects-comparison/Voices.jsx` 对 `docs/src/lib/features/workbench/effects/voices.svelte`，共享同目录 `voices.ts` 和 `voices.css`。两个 iframe 均 ready；Chromium DPR 2、530/320 px 框宽，暗色默认、浅色交换顺序与减动，手机、聊天、四环几何两端一致（容差 1 CSS px）。输入分别填 React、Svelte 你好，Enter 不提交；改参数后独立保留。13.6 秒逐次采样两端均出现完整听写，独立时钟可差一个词；Svelte 音量降至 0 后包络自然释放，约 7 秒恢复提示。减动连续两次四环图像数据长度稳定；初始减动时原引擎暂停在透明帧，工作台将 600 ms 入场定位至终点，复测两处 opacity 变量均为 1。
- `/effects` 实页 1280 px：演示区宽 936，手机/输入框各占高 397/370，间距 12；四环一行高 300，画布起点间隔 216，离标签 4。320 px：演示区宽 292，输入框宽 275，操作间距最小 11.68，无横向溢出。390 px 视口下官网与工作台均为单列高 808，四块画布保持 150 × 150。保留内焦点提示。真实触屏、系统输入法、读屏、跨浏览器、逐帧像素、性能及 SSR 未专项复验。仅示例，无提交、网络、弹层、额外 UI SDK 原语或新分发入口。
- 证据：orb 临时目录 `.amp/in/orb-backup/vcases/` 中 `voice{,-ring}/scout-card.json`、`replay-manifest.json`、`ab.jpg`、`cd.jpg`、`dual`、`dd.jpg`、`transcript`、`official-transcript`。Node 24.22.2 下 `docs/node_modules/.bin/svelte-check --tsconfig .amp/in/orb-backup/vcases/check.json --output human` 0 错误 0 警告，四个工作台文件 `oxfmt --check` 通过。不是全量构建或分发结论。

## 1. 范围

2026-12-22，Amp；[转换规范 1.0](../COMPONENT_PORTING.md)，未独立审阅，待验证。来源 [Jakubantalik/Libraries.dev](https://github.com/Jakubantalik/Libraries.dev/tree/d25a1ec56affa146096b509626b2eb87ce8d1587/packages) `packages/voice-glow` 0.5.0、`packages/voice-ring` 0.2.0 的 `src/index.ts`（React / React DOM ≥18，锁文件 React 18.3.1）；MIT © 2026 Jakub Antalik，两个目标 `index.ts` 分别保留全文。只移植 Web 开源接口，不含 Swift、Pro 实现或情绪识别模型。无对应 Valar 或 UI SDK 音频绘图原语；沿用 TS 引擎、Web Audio、Canvas 2D、SVG/CSS，不增加运行时依赖，不重新设计颜色与动效。目标 `docs/src/lib/registry/ui/{voice-glow,voice-ring}`，Svelte 5.57.2 runes、TS 5.9.3、Node 24.22.2、pnpm 12.14.0。按任务分工，仅本地组件及静态检查；原版运行、双栏对照、浏览器、分发与共享文档由集成方负责。

## 2. 能力合同

| 来源 | Svelte 接口与场景 | 预期与差异 | 验证 |
| --- | --- | --- | --- |
| VoiceBeam.tsx | 具名 VoiceBeam，children snippet、bind:ref、class、style 字符串、原生 div 事件、css `{id}` | 继承子元素圆角或 16，保留 data 属性、CSS 变量和独立 SVG id；不依赖默认导入 | 待验 |
| Beam 造型 | default/pill/mobile × glow/dither、VoiceLook 像素及表面插件、主题 dark/light/auto、配色、尺寸、波带、粒子与运动参数 | 原 presets、styles、pixel、voiceDriver；显式覆盖含零，默认 dark、colorful，支持自定义颜色、tint、motion getter | 待验 |
| Beam 音量与显隐 | stream 优先于 level（默认 0 或函数）；active 默认 true，paused 默认 false | 每帧 onLevel；淡入结束 onActivate，淡出结束 onDeactivate，再转发 onanimationend；pixelExitTarget 出入场 | 待验 |
| VoiceRing.tsx | VoiceRing 默认 ring→aura、mono→aura-mono | 透传 VoiceOrb 除 type、frame 外的参数 | 待验 |
| VoiceOrb.tsx | VoiceOrb 默认 orbit、160px、listening、auto，七种几何及 opts、frame；具名导出预设、类型、颜色、VoiceFollower | 保留引擎、情绪渐变、方向与边缘形变、hoverBend；directionBounds 接受元素或 current 引用，canvas 属性与 ARIA 转发 | 待验 |
| Orb 驱动 | stream > analyser > level 数值或 getter；听、说采样，idle、processing 忽略音源 | 每步 onLevel，运行中换源不重置包络，暂停和减动遵循原实现 | 待验 |
| 两包 useMicrophone | Svelte 初始化时调用，响应式对象读取 stream/state/error/supported，start 返回 Promise，stop 释放 | 默认不自动启动；保留 constraints 合并、autoStart、上下文支持检测，ring 保留 acquireAnalyser 租约 | 待验 |

## 3. 状态与集成

外部 props 单向驱动；动画时钟、包络、观察器和帧由实例或共享驱动管理。挂载后取媒体查询及 DOM，离屏停画，卸载释放；外部流归调用者。麦克风仅安全上下文并需许可，idle → requesting → live / denied / error，缺 API 为 unsupported，结束或 stop 退回 idle；强化重复请求与迟到授权清理。回归需切换源、主题、状态、外部参数再重挂。

## 4. 验收

| 维度 | 具体预期 | 结果 |
| --- | --- | --- |
| 状态与数据 | 两包默认值、0、false、空源、函数替换、回调顺序与上表一致 | 未验证 |
| 表单、输入法 | 无表单值或编辑器 | 不适用 |
| 键盘与焦点、无障碍 | 不抢焦点，子按钮 Tab 可达，装饰隐藏，orb 名称随状态或自定义标签 | 未验证 |
| 触摸与指针 | 细指针在等待和处理中弯曲，触摸不触发；检查子控件命中 | 未验证 |
| 异步、资源与性能 | 拒绝后重试、请求中销毁、共享音源释放、离屏/后台、重复挂载无重复监听 | 未验证 |
| SSR 与 hydration | 无服务端媒体调用、ID 稳定、无水合警告 | 未验证 |
| 布局、主题、运动 | 等宽窄/宽、浅深、减动、缩放、RTL，静态框尺寸差 ≤1 CSS px，方向边界和邻控件无遮挡；无弹层 | 未验证 |
| 安全与隐私 | 本地分析不播放不上传；只传可信 CSS；核对仅显式请求或 autoStart 采集 | 未验证 |
| 类型与依赖 | 严格 NodeNext、Svelte 客户端和服务端编译 | 通过（仅静态） |
| 分发与集成 | 独立安装、入口、完整引擎与许可、两端实际运行 | 未验证 |

## 5. 证据与交付

2026-12-22，Linux orb，Node 24.22.2。静态范围为上述两个目录的 `**/*`，临时配置 `.amp/in/orb-backup/voice-effects-tsconfig.json`（ES2022、strict、module/moduleResolution NodeNext、verbatimModuleSyntax、skipLibCheck、noEmit）。修复调色板语法并检查输出中的动态样式插值后：

- `docs/node_modules/.bin/svelte-check --tsconfig .amp/in/orb-backup/voice-effects-tsconfig.json --output human`：0 错误、0 警告。
- `docs/node_modules/.bin/tsc --project .amp/in/orb-backup/voice-effects-tsconfig.json --noEmit`：通过。
- 在 `docs` 用 `svelte/compiler` 的 `compile` 编译三个 `.svelte`，两个 `useMicrophone.svelte.ts` 以 `node:module` 的 `stripTypeScriptTypes` 去类型后调用 `compileModule`，分别指定 `generate: 'client'` 和 `'server'`：10 次编译无 Svelte 警告（Node 提示去类型 API 为实验性）。

## 6. 交付与限制

两个目录各自独立，分发时保留 `.svelte.ts` 文件及 `voice-ring/engine/` 子目录。`voice-glow/index.js` 具名导入 `VoiceBeam`，`voice-ring/index.js` 具名导入 `VoiceRing`、`VoiceOrb`；任一入口的 `useMicrophone()` 在组件初始化时创建，用户点击时调用 `mic.start()`，传 `stream={mic.stream}`，结束调用 `mic.stop()`。请勿解构响应式返回值。手动驱动可直接传 `level={0.6}` 或 `level={() => amplitude}`。样式按 Svelte 原生字符串传入，`css` 仅用于可信样式。更新上游时保留两份 MIT、异步取消和方向边界兼容，并复核插件、麦克风和所有引擎。以上运行时验收留给集成对照，不能仅凭编译视为完成。
