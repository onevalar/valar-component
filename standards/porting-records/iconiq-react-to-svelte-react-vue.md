# Iconiq Labs：React → Svelte、React、Vue

## 第五至八轮 · 2026-12-14，限内部评审

按功能计数，三端一致才计入。119 份源文件归到 82 项，不把备用原版、右栏参照或不同框架重复计算。以下以集成后的结果为准，分组记录中打包和待集成的描述是当时的交接状态。

| 第五轮：45 项候选 | 三框架中栏实际承担主体的方式 |
| --- | --- |
| 35 项直接复用 | 按钮、径向按钮、标签页、面包屑；消息、推理步骤；手风琴、折叠面板、卡片、轮播；复选框、单选组、开关、切换按钮、切换组、滑块；图表、代码块、分隔线、日历；选择器、输入框、验证码；确认框、右键菜单、对话框、抽屉、下拉菜单、悬停卡、气泡、提示；提示条、头像、徽章、骨架屏。复用主体允许额外的交互和视觉层，不代表所有上游参数等价。 |
| 8 项部分或组合复用 | 按钮组保留单选分段，图标栏保留工具栏导航，组合框和取色器保留内联编辑，加载指示和进度保留特殊形态。日期选择用输入框、气泡和日历组合，不套用粒度选择器；周历保留单行触摸操作。 |
| 2 项保留自绘 | 状态点的波纹和认证印章的尺寸、语义均不同于文字徽章。 |

第六轮：16 项组合仍是示例，8 项独立候选为数字展示、滚轮、评分、自动补全、文件上传、文件树、贡献热力图、流式文本。即时和滚动共用读数，切换或减动时不重置。滚轮停稳才确认，选区浮条按 Tab 离开后不再截获焦点。三项试点切换减动不重载，其余目录演示仍会重新初始化。13 项暂缓只复测，包含手绘标注和布局编辑器。

第七轮：Chromium，1280 × 940、DPR 2，三框架各 82 项浅色常规、深色 280 px，系统减动。审阅六组缩略图并放大异常项。492 个中栏均无整页溢出，挂载后采样未见时长 ≥100 ms 的活动浏览器动画；不涵盖延迟启动和脚本逐帧绘制。图标栏收起时隐藏标签属预期，实录从主页移到搜索并点击，再悬停通知、移出，搜索仍选中且只记录一次。

整页尺寸无法发现局部裁切：横向标签实际宽 337 px，窄栏内只有 248 px，最后一项被挤出。小屏保留名称和计数，收起装饰图标。日历旧样式覆盖正式日期格，导致 Svelte 选中底色透明、React 双位日期占 32 px 超过 31 px 格宽。移除旧规则，沿用正式主题。`groups/actions/verify.mjs` 与 `groups/dates/verify.mjs` 分别补查列表自身宽度、移开指针后的底色与数字占宽，修复前均触发失败。

第八轮：三端实测横向标签宽 245 px，日期 14 的文字约 16.55 px，格宽 28 px。复拍常规浅色与 280 px 深色下的标签、日历及团队邀请。四入口构建、三端类型检查、11 组交互脚本、试点、上传单测通过；最后两处样式调整后重建并重测对应分组。`regression.mjs` 的三框架浅深共 6 张存量截图逐字节一致。固定版本的 119 份源码、清单、MIT 与输出许可核对一致。

`check-catalog.mjs` 最终 529 个三栏页面全部挂载，仍返回失败：原版 280 px 验证码横向多 21 px，取色器横向多 49 px、纵向多 22 px，每框架各两例。未修改上游或跳过断言。适配栏没有整页溢出，参照栏无横向溢出。备用原版只测浅色挂载。仍缺真机、读屏实听、真实输入法、Safari / Firefox、服务端渲染、真实上传和流式服务；未重跑此前退出 137 的全站构建。正式入库需单独决定。

## 第四轮 · 选择器与弹层复用

沿用下文固定版本、许可与三端环境。仅改 Labs 中栏：Select 保留分组徽章和键盘选择；Dropdown 分别复用选择器和动作菜单，跳过禁用项；Dialog 只在保存后更新名称；Alert Dialog 保留遮罩防误关和分步确认。以三端真实共享包承担开关、焦点、定位为复用标准。核对浅色普通栏、深色 280 px 栏、系统减动、键盘归焦和事件区遮挡。手绘 Marker 转暂缓，现为 45 项复用候选、16 项组合、8 项独立候选、13 项暂缓。

45 项中，直接复用主体 5 项（含 Switch）；Card、Drawer、Popover、Tooltip 仅内部按钮复用；36 项仍单独实现。原版和右栏不参与复用计数。沿用现有入口，不加正式变体、主题或依赖。

Chromium 159，1280 × 880、DPR 2，三端分别查看浅色常规和深色 280 px 中栏。选择器、状态列表、动作菜单底边分别为 358、303、278 px，事件区从 370 px 开始。改造中发现 Svelte 状态列表比触发器窄 16 px，React/Vue 内层多出边框宽度 2 px；适配栏按触发器宽度布局，内层不再强制最小宽度。减动时原先仍有 100 ms 入场，现按系统偏好或页面开关直接显示结果，仅限这四个中栏示例。

- `groups/fields/test-fields.mjs`：三端两种布局共 42 项通过。选择器从 High 向下确认 Medium，End 后 Esc 不改值，重新用键盘打开按 U 并确认 Urgent，禁用和空列表另验。快捷键按英文值前缀定位，不承诺任意子串或中文输入法检索。
- `groups/overlays/check.mjs`：三端各 8 项。修前「取消」后页面显示“当前名称：未保存”，回退焦点也会丢失；修后取消、Esc、点遮罩都保留上次保存值并归焦，确认发布中途退出会重新要求检查，菜单上下移动跳过锁定项。补测两种减动入口和 280 px 列表尺寸。
- `check.mjs`、`regression.mjs`：原三项试点通过，6 张存量基线逐字节一致。三端类型检查和四入口构建通过。本轮未重跑全站构建与全目录扫描；上轮原版验证码、取色器窄屏超宽仍保留。未验真机、读屏、真实输入法、Safari、Firefox、服务端渲染和真实业务容器。

## 第三轮 · 复用核查与操作回归

[三栏预览](https://t-03heiqtkeub3tfx076iovg39x-p23050.onamp.dev/)。第三轮按已确认的分类分组审查，12 项暂缓不扩展。复用以中栏实际调用为准，不计右栏、外部演示按钮或仅借用主题。46 项中，Switch 已直接复用三端 Switch 和 Label；Card、Alert Dialog、Dialog、Drawer、Popover、Tooltip 只用到内部按钮；39 项主体仍由 Labs 实现。手绘 Marker 与已有分节线同名不同义，建议从复用候选移至暂缓，待确认。未将组合或独立候选提升为正式组件。

Chromium 159、DPR 2，三端实跑下列脚本（相对 `labs/iconiq/`）。输入法验证采用组字标志与键码 229 的模拟事件。界面重新载入、重置与切换场景不保留草稿；切换明暗不再销毁三栏。原版文件、许可证与正式产物入口不变。

- `check.mjs`：数字 999 → 1,000，切滚动、换主题后仍为 1,000，事件数仍为 1。滚轮新场景禁用 08:00、12:00、15:00、16:00；修前 Home 停在 11:00，修后原版与适配版 Home / End 均到 09:00 / 14:00，继续向下不越界。
- `groups/controls/check.mjs`：开关由两个按钮改为一个焦点和关联标签，保留 30 × 20 px、14 px 滑块及 3 px 端距。评分从清零仍亮五颗改为零颗，方向键覆盖悬停预览，首尾不重复发事件，浅深、RTL 与只读场景复测。
- `groups/workflow/e2e.mjs`、`groups/chat/check.mjs`：反馈关闭再开保留草稿，失败后外点也不丢；成功清空。对话输入三类菜单按方向键、Home / End、空格和逐层 Esc 可操作，输入框仍可换行与移动光标。菜单共享的是 Labs 键盘逻辑，未替换为正式菜单。
- `groups/fields/test-fields.mjs`、`groups/overlays/check.mjs`、`groups/text/verify.mjs`：自动补全、组合框防选词误选和 Tab 离开残留。Svelte 适配栏实测选择器、取色面板原先底边约 405、433 px，盖住 370 px 开始的事件区；改后浅色与深色窄栏分别止于 282、310 px。弹层沿用 Valar 阴影；下拉列表与事件区分开。仅验证对照页布局，不代表任意裁切容器内均可自动翻转。手绘标注参照已明确标出用途差异。

三端浅深共 6 张存量基线逐字节一致。待验证：真实输入法、触屏、读屏、Safari / Firefox、服务端渲染与真实服务；本轮未重跑全站构建。下一步优先评估直接复用选择器、弹层和菜单，避免在实验层长期维护重复实现。

## 第二轮视觉评审 · Labs 适配栏

2026-12-14，沿用已认可的 46 项复用、16 项组合、8 项独立候选、12 项暂缓。依据 DESIGN 与真实参照栏，改前、改后在 Chromium 159、DPR 2、1280 × 940、系统减动下各测 82 项 × 3 框架 × 浅色常规栏和深色 280 px 栏。两轮均查看 Svelte 中栏 164 张默认态缩略图，React、Vue 比对实际布局尺寸，不等于逐个状态视觉签收。

- 常规、异步、径向按钮高度从 34、36、44 px 统一为 32 px，图标栏 32 px、标签页 28 px。表单外框 36 → 32 px，验证码单格 34 × 40 → 32 × 32 px。修正五组浏览器忽略的字体声明，复用 Valar 字体变量。图标栏折叠时隐藏测量文本；三端窄屏聚焦第一项，展开后标签可见宽与内容宽均为 39 px。
- 开关从 44 × 26 调至 30 × 20 px，滑块 14 px，端点各留 3 px；深色下不再使用暗色背景作滑块。对话输入正文 15 px / 450，发送按钮 24 px、箭头 14 px。复选框组、团队邀请、设置清单在窄栏分别多出 12、22、7 px，收紧行距和卡片留白后，492 组中栏均无整页横纵溢出。内部列表仍允许滚动。
- 模拟选词中的 Enter 和旧式 229 键码，不发送消息或执行命令；正常 Enter 仍只执行一次。命令面板 Tab 和 Shift+Tab 在搜索框与关闭按钮间循环，Escape 归焦；Home / End 跳过禁用项且滚动到可见范围，最近使用不重复显示。改前 End 选中禁用末项且超出列表底部约 144 px。回归覆盖 `groups/{actions,chat,controls,fields,workflow}` 的浏览器测试。
- 原版与三个目标的独立构建、三端类型检查、受影响的八组浏览器交互与 6 张存量回归通过。原版与正式入口未改。真实输入法、读屏、真机和其他浏览器待测；本轮未重跑全站构建，不新增 Linear 实页依据。

## 2026-12-14 · 全目录评审版，部分移植

[打开三栏对比](https://t-03heiqtkeub3tfx076iovg39x-p20243.onamp.dev/?demo=digits)。固定版本的 119 个 `registry:ui` 来源归为 82 个功能，另一个主题条目不移植。`registry/`、`registry.json` 和 MIT 已与来源逐字比对。Base UI、Radix 和无前缀同功能实现保留在左栏「原版」选择器，备用示例可能使用独立输入。中栏按功能实现一套目标，不承诺覆盖每种底层库的全部属性。数字展示默认即时显示，点击「滚动显示」原地切换，保留当前数值。选择另一场景、框架或重置会重新加载三栏。

首批三项见下文。新增 79 项的能力、输入、参照、差异和未验收项分组记录如下：

| 分组 | 数量 | 分组 | 数量 |
| --- | ---: | --- | ---: |
| [按钮与导航](iconiq-actions-react-to-svelte-react-vue.md) | 8 | [选择与开关](iconiq-controls-react-to-svelte-react-vue.md) | 8 |
| [输入与搜索](iconiq-fields-react-to-svelte-react-vue.md) | 7 | [日期与时区](iconiq-dates-react-to-svelte-react-vue.md) | 4 |
| [弹层与菜单](iconiq-overlays-react-to-svelte-react-vue.md) | 8 | [状态与反馈](iconiq-status-react-to-svelte-react-vue.md) | 11 |
| [数据展示](iconiq-data-react-to-svelte-react-vue.md) | 6 | [协作流程](iconiq-workflow-react-to-svelte-react-vue.md) | 5 |
| [AI 对话](iconiq-chat-react-to-svelte-react-vue.md) | 5 | [文字表现](iconiq-text-react-to-svelte-react-vue.md) | 9 |
| [内容与轮播](iconiq-content-react-to-svelte-react-vue.md) | 8 | 首批试点 | 3 |

各端从 `groups/<组名>/Demo.*` 按组加载。只有左栏运行上游 React 和专属依赖，Next 图片与导航使用浏览器适配，不含 Next 服务。中、右栏只使用所选框架。按组拆分样式，切换时销毁旧文档。演示使用本地数据，不连接上传、邀请或 AI 服务。独立构建与正式包、注册表、文档路由分开。

四端构建、三个目标类型检查、试点和 11 组各自的交互检查通过。Chromium 159 对 82 项 × 三端 × 浅色常规及深色 280 px 系统减动，加 37 个备用原版入口，共检查 529 个三栏页面。全部挂载，未发现外部请求、运行错误或两个 Valar 栏的横向溢出。**全目录检查仍报 6 次原版溢出**：验证码超宽 21 px、取色器超宽 49 px，各在三端对照出现一次。保留原始表现及失败断言。备用入口仅检查浅色挂载，不代表逐项行为等价。6 张存量基线逐字节一致。未做全量读屏、真机、跨浏览器或服务端验收。下一步按评审优先级补齐能力缺口，再单独决定是否入库。

## 1. 基本信息与范围

2026-12-12，Amp，未独立审阅。按转换规范 1.0、[Labs 契约](../LABS.md) 和用户指定的三个交互做内部客户端试点。基线 Valar `86f9819e90f2d4b981095fd92606ec0f15f513c6`，存量 Svelte Playground、React/Vue Number Field 文档预览，在 Chromium 159、960×640、DPR 2、减动、浅深各一张，先于改动采集。已有 Toggle、Native Select、Number Field 可作参照，Ruler Slider 不是离散选项列，Issue 编辑器不宜为此改动。

[Iconiq 固定版本](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574) 的 `registry/{selectiontoolbar,wheel-picker,rolling-digits}.tsx` 及 `lib/utils.ts` 逐字保留于 `labs/iconiq/original`，选无 Base/Radix 依赖的默认工具栏。MIT 见同目录 LICENSE。原版 React DOM 19.2.7、Motion 12.42.0、Lucide React 0.564.0、clsx 2.1.1、tailwind-merge 3.6.0；无需 Next、服务、密钥。目标使用仓库 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 setup、Valar 0.1.0 原语，Node 24.22.2 / pnpm 12.14.0。仅客户端 Chromium，不声明其他框架正式发行。

## 2. 能力对照与 3. 状态设计

2026-12-14 评审复修合同：保留 Selection Toolbar。三端 `ruler-slider` 仅支持 `animateReadout=false`，`tick-meter` 显示静态百分比，`number-field` 负责步进输入。未找到正式滚数引擎。以 Ruler Slider 的同步读数为准，对照真实入口，复用其等宽字、字号、字重、行高、字距及前景色；只保留 Labs 已有按位过渡，减动直接同步。滚轮以原版曲面、跟手、快速甩动、边缘阻力和可打断吸附为目标，保留 Valar 行高及禁用规则。改前通过 check.mjs 采集原版和旧版三栏场景，复验时检查连续位移、停稳事件及实际读数字样式。

| 来源 | Labs 合同及验收 | 有意差异和缺口 |
| --- | --- | --- |
| SelectionToolbar：containerRef、默认 B/I/U、自动定位、成功后 onCommand | 编辑区内非空选区 → 浮条 → 点击或 Ctrl/⌘ B/I/U 保留选区并更新 pressed；方向键、首尾、Escape、外点关闭、禁用 | 沿用浏览器编辑命令和 Valar Button。仅默认三项，不接链接、剪贴板、自定义项/children、定位参数或任意 portal |
| WheelPicker + Column：默认 5×44、镜片、字符串/对象、受控或初值、change → commit | 单列曲面，点按、拖动、惯性、边缘回弹、滚轮、上下、翻页、首尾、跳过禁项、空列和整列禁用；变更后稳定才提交，隐藏字段 | 5×32，不做循环、多列、自由行高、富标签。禁项不产生中间事件，禁用不提交 |
| RollingDigits：数值取整、非有限归零、补位、地区、按位滚动、live、完成事件 | 加减、反向、跨位、零和负数，按右侧位次保留节点，快速变化以最新为准，静止后仅通知一次 | 不复制弹簧、排队、首次入屏从零启动、旧参数、文本子入口及样式透传；对比传 startOnView=false、coalesceUpdates |

原生模板负责渲染和状态，`selection.ts`、`wheel.ts`、`digits.ts` 共享浏览器选区、手势和格式计算。编辑内容留在当前编辑区；列按初始索引本地更新，`onChange` 和 `onValueCommit` 均传值与标签对象；数字由父级传值，`onComplete` 不带参数。`fixture.ts` 只提供共同输入和日志，展开中文摘要可读原始参数。三栏独立；切换配置或重置销毁文档。除数值外，输入按挂载时固定，不支持热换选项、受控列或双向切换控制模式。没有公开导出或任意插槽/ref 转发。

## 4. 逐项验收

2026-12-12，Linux Chromium 159.0.8154.59、DPR 2。下述通过仅指所列场景。`check.mjs` 在三端分别执行浅色常规宽度、深色 280 px 减动，父页面 1280×830，另检查 390 px 排列。每轮都操作原版及两个 Valar 栏位，核对挂载、文档、等宽、无横向溢出、控制台错误和请求失败。

| 维度 | 适用性、实测与结论 |
| --- | --- |
| 状态与数据 | 通过：三端工具栏选区、禁用、格式与事件；滚轮 11:00 ↓ 13:00，原版经过 12:00 时报告一次 change，适配版只报告 13:00 的 change 和 commit；禁用、空列、首项；数字 999 → 1,000、同步 0、重置 999、−0007 → 0093 → 0095。仅原版操作时中栏日志仍空。 |
| 表单语义 | 通过：核对隐藏 hour 值和禁用属性。未验证实际提交/原生 reset；工具栏和数显非表单字段，无 required/invalid。 |
| 键盘与焦点 | 通过：Ctrl+A 后点击加粗、Ctrl+I、Tab、右箭头、End、Enter 下划线、Esc 归焦；滚轮上下、首尾、翻页和末端钳制；数字按钮 Enter。另测 RTL 向右回绕、Shift+Tab 和外点收起。未测 macOS ⌘。 |
| 无障碍 | 通过：可访问名称、toolbar、listbox、option、选中和 aria-live 单独文本；未验证读屏播报、强制色及全套对比度。 |
| 输入法与国际化 | 通过：中英混排选区、RTL 工具栏、en-US 进位、de-DE 取整、负数补位和非有限归零。未验证真实中文输入法、长文编辑和任意 Intl 配置。 |
| 触摸与指针 | 通过：点击、滚轮、拖动；另用 390×850 Chromium 粗指针模拟点按首项下一行，三端 08:00 → 09:00，展开确认事件。未测真机、软键盘或系统中断手势。 |
| 异步与生命周期 | 通过：快速二次更新后最终值与完成次数、切换及重置；无远端加载/重试。没有内存剖析。 |
| SSR 与 hydration | 不适用：仅独立浏览器客户端，不输出服务端组件。 |
| 弹层与布局 | 通过：选区浮条 28×28 文字按钮，间距 4 px，左右至少 8 px，内描边焦点，点击命中；仅本地编辑区，未测嵌套弹窗。 |
| 视觉与适配 | 通过：浅深、窄栏、禁用、空列、选中与焦点；数字两位变化各 150 ms；系统减动无惯性、吸附动画或数字过渡。原版数字在减动下仍可滚动，原样保留。未测页面缩放、Safari 和 Firefox。 |
| 性能与资源 | 通过：快速打断，4 个独立构建的主 JS gzip 约 125/66/98/64 kB（原/Svelte/React/Vue，含示例和运行时，不是组件增量）。未测大列表和长期帧率。 |
| 安全与隐私 | 通过：同源独立文档，数值通过本地事件发送，日志写纯文本；适配编辑区仅粘贴纯文本，拒绝拖入。无统计、用户数据上传或远程资源依赖。未做专项安全评估。 |
| 类型与依赖 | 通过：三个目标严格类型检查及四个客户端构建，逐文件 cmp 核对三个原版入口、utils 和 MIT。Vite 输出各自 licenses.txt，Motion 仅见于原版。原版未单独类型检查。 |
| 分发与集成 | 通过：根 workspace 名单不含 Labs；三共享包 dist、文档预览、搜索和 registry 未检出试点标识。内部项目不做消费者安装。全站生产构建未验证成功，见下。 |

## 5. 复现

从仓库根目录使用 Node 24.22.2 和 pnpm 12.14.0。原版独立锁文件，Vite 7.3.6 + Tailwind 4.1.18；目标复用现有三个预览工程的依赖目录（构建脚本创建本地链接）、Tailwind 4.3.3 和各自的 Valar theme.css。React Vite 7.3.6，另两端 Vite 8.1.5。原版保留自身样式，仅从比较页取得宿主语义变量。没有引入第二套主题。

```sh
pnpm install --frozen-lockfile
pnpm build:cli
pnpm -C labs/iconiq/original install --frozen-lockfile
node labs/iconiq/build.mjs
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238 --portal
amp orb portal 5238 --title 'Valar Labs · Iconiq 三栏对比'
export CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1)
CAPTURES=.amp/in/orb-backup/states node labs/iconiq/check.mjs
amp orb services ensure
CAPTURES=.amp/in/orb-backup/after node labs/iconiq/regression.mjs
for check in labs/iconiq/groups/*/*.mjs; do node "$check" || exit 1; done
node labs/iconiq/check-catalog.mjs
```

[本轮对照入口](https://t-03heiqtkeub3tfx076iovg39x-p20243.onamp.dev/)：三个标题右侧从载入中变成版本号才算就绪。`original/main.tsx`、`svelte/Demo.svelte`、`react/main.tsx`、`vue/Demo.vue` 分别接入真实组件，右栏走同框架 `@valar/*-ui` 的 toggle、native-select、ruler-slider。按用户评审要求保持运行；结束分别用 `amp orb service stop iconiq` 和 `amp orb service stop iconiq-original-port`。`baseline/` 保留改前 6 张 PNG，复测均逐字节相同；仅覆盖指定视口与存量样本。其他 Chromium 和字体环境不要自动覆盖基线。

2026-12-14 复验：四个独立构建、三端类型检查、`check.mjs` 18 组、`regression.mjs` 6 张均通过。`?demo=wheel`：拖 10 px 即跟随，松手速度投影 200 ms，滚轮停 130 ms 开始吸附，阻尼回位最多 550 ms；验证甩动与 Home 打断、减动和禁用跳过。`?demo=digits`：对照真实标尺读数的字体、字号、行高、字重、数字特性、字距、颜色均相同；进退按数值方向，新旧字同轨交接。原链接 Chromium 390 px 模拟触摸，三栏均挂载，Svelte 点按 11:00 → 10:00、999 → 1,000，数字距按钮 16 px、按钮间 8 px。未测真实设备和不同刷新率，不承诺与原版物理轨迹相同。

## 6. 交付判断

**全目录可评审，完整转换与发布验收未完成。** 试点期间 `pnpm build:cli` 及 `NODE_OPTIONS=--max-old-space-size=5200 pnpm --filter docs check` 通过；默认堆大小下文档检查内存不足。`pnpm build` 两次在文档 SSR 处理 13,004 个模块后被终止（137），降低并发重试仍未完成，未确认全站最终包。未更改正式入口，不将此记录作为入库授权。如需晋升，另审 API、浏览器兼容性（含已弃用的 execCommand）、真实组合和未验收项。
