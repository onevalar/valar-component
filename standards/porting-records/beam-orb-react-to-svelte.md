# BorderBeam、ThinkingOrb：React → Svelte

## 1. 来源与范围

2026-12-22，Amp，未独立审阅。按 [转换规范 1.0](../COMPONENT_PORTING.md) 先定合同，状态：部分验收。下文为组件初验，[集成记录](libraries-effects.md)补充工作台与安装结果。

[Orbs 官网](https://libraries.dev/orbs) 的九组实例分别取自 Preview 的 React 参数和 Canvas 尺寸。大胶囊渲染尺寸 64、显示 56，四个 Agent 小标签为 20，文字扫光周期 2 秒。保留官网 composing 配 Thinking、connecting 配 Solving 的展示文案。Chromium DPR 2 下，官网和工作台的九格均为 936 × 1129，间距 12；对照页 React 与 Svelte 在 530 和 320 px 下切换全部、单项和减动，未见横向溢出。随机粒子位置不作逐像素比较。
来源 [Jakubantalik/Libraries.dev](https://github.com/Jakubantalik/Libraries.dev) 的 `packages/border-beam` 1.6.0 `src/BorderBeam.tsx` 和 `packages/thinking-orbs` 0.3.2 `src/ThinkingOrb.tsx` 及同目录算法。React peer ≥18，源锁文件 18.3.1。各入口保留 Jakub Antalik 2026 MIT 原文。只移植 Web 版，不引入 React、模型、Pro 插件或光标素材。

目标 `docs/src/lib/registry/ui/{border-beam,thinking-orbs}/index.ts`，Svelte 5.57.2 runes、strict TS、NodeNext，沿用项目 Node 24 / pnpm 12。现有 UI 与 SDK 台账未找到对应引擎；两者不是表单或交互控件，不替换为 Spinner。使用原生 CSS、Canvas 2D、观察器、媒体查询和 rAF；保留来源视觉，不声称已与 Linear 对齐。调用端负责编写可信 CSS、提供光标与可选插件。按分工，对照应用、实机验证、注册表、共享包及公共文档由集成人负责。

## 2. 能力对照与 3. 状态模型

| 来源 | 目标与实现 | 验收场景、差异 |
| --- | --- | --- |
| BorderBeam 默认与具名导出、类型、主题和抖动预设 | 同名导出，div 属性、`class`/`className`、Svelte 字符串 style、`bind:ref`、children snippet、`css` 的 `{id}` | 子按钮可聚焦；多实例 CSS 互不影响；元素绑定替代 forwardRef，事件用原生拼写 |
| md/glow/colorful/dark、active=true、done=false | styles、pulseDriver 原公式；五尺寸、八色、auto 系统主题、半径测量与覆盖，时长 line 3.1 / pulse 2.3 / 其余 1.96 秒（以实现为准） | strength/glowSize 默认 1，hueRange 30（line 上限 13），保留亮度、饱和度、静色与 mono 规则；零值不误回退；外光按子尺寸缩放 |
| active、done 与事件 | glow 由启用到淡出再停用；动画结束先 onActivate/onDeactivate 后原生 onanimationend；屏外暂停不改逻辑 | 中途重启、切换 look、子节点动画冒泡、重复回调按来源实际事件核对 |
| dither 及 success | 动态加载原网格、磁吸、尘埃、缓动；600ms 激活；active=false 销毁并通知，done 完成/恢复而非卸载 | mood 字符串、null、lost→confused、away→calm、reaction 限 0..1；注入控制器 start/frame/drop/resume/destroy，切换与卸载无延迟旧回调 |
| ThinkingOrb 九状态、20/32/64 | canvas，working、64、auto，祖先主题优先系统，role=img、英文标签可覆盖，canvas 属性、子内容 snippet | 浅深切换，breathing 显示 Thinking…；DPR 上限 2；style 用 CSS 字符串 |
| speed/dots/dotSize=1，paused=false、color、opts、frame | 同步时钟，密度/半径下限 0.1，最后合入 opts，内建或自定义帧，保留色调与深度 | 0 速度、暂停仍绘一次、减动固定 0.6 秒，屏外及隐藏页停帧；几何以同时间点比较 |
| 引擎与 gravity | 保留 `engine/index.ts`、根预设/几何/画笔与重力导出，透传 true 或对象 | 无素材、粗指针、缩放与减动按原规则禁用；多实例卸载还原光标 |

无双向业务状态、校验、提交、弹层或服务请求。外部 props 驱动，内部仅存动画及 DOM 状态。重新挂载重建动画。SSR 不执行绘图。

## 4. 逐项验收

| 维度 | 场景 | 状态 |
| --- | --- | --- |
| 状态与数据 | 上表两组件的默认值、变体、零值、切换顺序 | 未验证 |
| 表单语义、输入法 | 无表单值和文本编辑器 | 不适用 |
| 键盘与焦点、无障碍、国际化 | 子按钮 Tab、原生事件、图像标签覆盖、长中文与 RTL | 未验证 |
| 触摸与指针 | 子内容命中、磁吸、重力禁用条件 | 未验证 |
| 异步与生命周期、性能与资源 | 暂停、屏外、切换、卸载，检查监听器、观察器、rAF、延时及光标 | 未验证 |
| SSR 与 hydration | 两例稳定 ID，无全局访问错误或 hydration 警告 | 未验证 |
| 布局、视觉与适配 | 窄宽、浅深、缩放、减动，边界相差不超过 1 CSS px；检查外光裁切、遮挡及相邻间距，不对随机抖动做逐像素承诺 | 未验证 |
| 安全与隐私 | CSS 不突破 style 标签，光标地址来自调用方 | 未验证 |
| 类型与依赖 | 具名导出、严格类型、仅 Svelte 运行时 | 局部编译及类型通过；打包未验证 |
| 分发与集成 | 独立安装、动态分块和引擎入口 | 未验证 |

## 5. 验证与 6. 结论

Linux orb，Node 24.22.2、pnpm 12.14.0、TypeScript 5.9.3、Svelte 5.57.2。2026-12-22，仅执行局部编译及类型检查：

- `docs/node_modules/.bin/tsc -p .amp/in/orb-backup/beamorb-tsconfig.json --diagnostics` 通过。局部配置仅包含两目录及临时消费示例，strict、ES2022、NodeNext、verbatimModuleSyntax、skipLibCheck、noEmit。上游 dither 的无检查 JS 已改成类型化 TS，观察器用 WeakMap 关联宿主，不再挂私有属性。
- `docs/node_modules/.bin/svelte-check --tsconfig .amp/in/orb-backup/beamorb-tsconfig.json --output human` 初次指出字符串 mood 分支无 reaction，补齐默认值后含消费示例 0 错误、0 警告。示例使用 `bind:ref`、插件、原生动画事件、子按钮及画布回退、重力和自定义几何。
- 在 `docs` 用 `svelte/compiler` 的 `compile(source, { filename, generate })` 分别编译 `border-beam/border-beam.svelte`、`thinking-orbs/thinking-orb.svelte` 的 client/server，均无警告。**不是** SSR 运行或浏览器验证。

Beam 实例样式放入 `svelte:head`，SSR 宿主需输出 head；auto 先以深色完成 hydration，再同步系统主题。Orb 祖先主题和系统减动使用客户端订阅。源 dither 减动只限制部分效果，未改为强制静帧。后续更新应保留类型检查、CSS 隔离及两级 `index.ts` 入口；上表中的运行时场景、浏览器对照、注册表与独立消费者待集成人验收。
