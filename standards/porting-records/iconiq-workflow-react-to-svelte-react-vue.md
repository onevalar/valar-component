# Iconiq Workflow 组：React → Svelte、React、Vue

第六轮：中栏 4 个流程组件（`feedback`、`team-invitation`、`setup-checklist`、`file-upload`）优先改用三端正式 Valar 组件（`@valar/{svelte,react,vue}-ui/*`），并补齐异步取消信号（`AbortController`/`AbortSignal`）、提交失败焦点回填、IME 组字保护、Tabs/Select 键盘导航与 280px 窄栏布局验证；`bento-builder` 暂缓未改动。

## 1. 基本信息与范围

2026-12-14，Amp，未独立审阅。按[跨框架组件转换规范](../COMPONENT_PORTING.md)和[内部 Labs 规范](../LABS.md)在 `labs/iconiq` 对比宿主中维护 `workflow` 组 5 个业务流程组件：`feedback`、`team-invitation`、`setup-checklist`、`file-upload`、`bento-builder`（本轮仅改造前 4 项，Bento 暂缓）。仅改动 `labs/iconiq/{react,vue,svelte}/groups/workflow`、`labs/iconiq/groups/workflow/{data.ts,workflow.css,workflow.test.mjs,e2e.mjs}` 与本记录；原版、共享包、右栏与全局未改动。总清单集成与存量视觉回归由父线程负责。

来源为 [Iconiq 固定提交](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574/registry) 中的 `registry/{feedback,team-invitation,setup-checklist,file-upload,bento-builder}.tsx`（无 `b-`/`r-` 变体），MIT 许可保留于 `labs/iconiq/original/LICENSE`。原版运行于 React 19.2.7 + Motion 12.42.0 + Lucide React 0.564.0 + Tailwind 4.1.18。目标三端运行于 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 `<script setup>` 与 Valar 0.1.0 正式组件（`@valar/{svelte,react,vue}-ui/*`），Node 24.22.2 / pnpm 12.14.0，仅客户端 Chromium 验证。

## 2. 能力对照、复用程度与 3. 状态设计

共用数据与纯计算位于 `labs/iconiq/groups/workflow/data.ts`（本地示例文件构造、文件校验/格式化、可取消重试上传器 `AbortSignal`、Bento 网格纯函数、清单进度钳制、首字母生成），作用域样式位于 `labs/iconiq/groups/workflow/workflow.css`（全量 `.wf-*` 前缀，读取 Valar 语义 token，使用内嵌 `1px` 焦点描边并同时响应系统减动与 `html.reduce`）。所有示例均使用本地数据，不发起任何外部请求。

| 组件（来源 / 复用正式组件） | 复用程度与 Labs 合同 | 有意差异、本轮修复与未覆盖项 |
| --- | --- | --- |
| `feedback`（`feedback.tsx` / `Button`、`Textarea`、`Kbd`、`KbdGroup`、`Spinner`） | **高复用（表层与输入原语全量复用，保留原位胶囊形变容器）**：胶囊展开为面板并聚焦 `Textarea`，支持按钮与 `Ctrl/⌘ + Enter`，组字时不提交，发送中锁定，失败留窗重试。`Esc` 归焦，外点不抢焦点 | 与原版不同，收起保留本次草稿和错误，成功才清空；重置或重新载入不保留。本轮修复卸载后异步回写防护、失败后焦点自动回到输入框、Svelte `Textarea` 重挂草稿 DOM 值同步及 280px 窄栏错误换行防裁切 |
| `team-invitation`（`team-invitation.tsx` / `Card`、`Separator`、`Tabs`、`Input`、`Avatar`、`Badge`、`Select`、`Button`） | **全量复用正式组件组装**：卡片头含关闭回调、`Tabs`（邀请/角色/待处理/移除 4 视图，具备 `role="tablist"`/`tab`/`tabpanel` 与方向键导航）、`Input` 邮箱邀请入队、`Select` 成员角色切换与分组计数 `Badge` 联动、待处理重发/取消、成员移除与空状态 | 将组合式子组件收敛为单一参数化组件；头像仅使用本地首字母 `AvatarFallback`。本轮用正式 `Tabs` 与 `Select` 替换手写标签与角色菜单，补齐方向键/Esc 键盘导航与 IME 组字回车防护，并将邀请 ID 改为递增序列避免同毫秒冲突 |
| `setup-checklist`（`setup-checklist.tsx` / `Card`、`Button`） | **外壳与动作复用，行项与扇形进度按原版特化**：外层改用 `Card`，保留受控 `completedIds` 与非受控 `defaultCompletedIds`、行切换按钮 `aria-pressed`、`onItemToggle`/`onCompletedChange`、底部 `Button` 动作与实时百分比 + SVG 扇形进度 | 以单组件 props 传入步骤数据替代 React `Children` 递归遍历；用 CSS `stroke-dashoffset` 过渡替代 Motion 逐帧回调。步骤行与扇形进度为该组件核心交互形态，未强行替换为 `Checkbox`/`Progress` |
| `file-upload`（`file-upload.tsx` / `Attachment` 全套、`Button`） | **队列项与清空动作复用正式组件，拖放与上传队列自管**：队列行改用正式 `Attachment`（含 `Media`/`Content`/`Title`/`Description`/`Actions`/`Action`）与 `Clear all` `Button`，保留拖拽/点击/键盘（`Enter`/`Space`）/聚焦粘贴、格式/大小/数量/去重校验、环形进度、异步上传、失败重试、单行移除、全部清空与隐藏 `<input type="file">` 同步 | 不含受控 `value` 模式与 `forwardRef` 透传。本轮引入按项 `AbortController`/`AbortSignal`，在移除、清空、覆盖淘汰与卸载时中止在途上传并屏蔽过期回调与 `liveMessage`；模拟上传响应减动模式加速；280px 窄栏错误态允许副行折行防溢出 |
| `bento-builder`（`bento-builder.tsx` / `Button`） | **暂缓未改动（沿用第五轮实现）** | 本轮按指令暂缓，未做额外替换 |

## 4. 逐项验收

2026-12-14，Linux Chromium、DPR 2、视口 1280×830。`labs/iconiq/groups/workflow/workflow.test.mjs`（4/4 通过）覆盖 Bento 算法、FileUpload 校验及 `createRetryableUploader` 中止取消与重试；`labs/iconiq/groups/workflow/e2e.mjs` 在 Svelte、React、Vue 三端逐一实跑 5 个组件（含原版、适配版与参考栏）。

| 维度 | 适用性、实测与结论 |
| --- | --- |
| 状态与数据 | 通过：三端 5 组件全部通过实跑断言——`feedback` 展开/提交/失败留窗与草稿错误保留；`team-invitation` 邀请入队、`Select` 角色切换、`Tabs` 切换待处理/角色分组与空列表；`setup-checklist` 33%→67%→100% 切换；`file-upload` 初始 2 项 `Attachment` 渲染/移除/清空/禁用态/失败后点击重试成功；`bento-builder` 回归通过。单元测试 4/4 通过。 |
| 表单语义 | 通过：`file-upload` 通过 `DataTransfer` 同步隐藏 file input；`Textarea`/`Input`/`Select` 带可访问名称。未测真实 `<form>` 提交与原生 `reset()`。 |
| 键盘与焦点 | 通过：`feedback` 聚焦输入框、`Ctrl/⌘+Enter` 提交、`Esc` 归焦、失败后自动归焦输入框与 IME 组字拦截；`team-invitation` `Tabs` `ArrowRight` 切换、`Select` 角色选择与邀请邮箱 IME 组字拦截；`setup-checklist` `Enter` 切换步骤；`file-upload` 拖放区支持 `Enter`/`Space` 与粘贴。未测 macOS `⌘` 组合键与全量 Tab 顺序；`bento-builder` 拖拽/缩放仅支持指针。 |
| 无障碍 | 通过：`role="dialog"`、`role="alert"`、`role="status"`、`role="progressbar"`、`role="tablist"`/`tab`/`tabpanel`、`role="combobox"`/`option`、`aria-pressed`、`aria-expanded`、`aria-live="polite"` 均在位且 `svelte-check --fail-on-warnings` 零告警。未测真实读屏与强制色模式。 |
| 输入法与国际化 | 通过：中英混排文案、本地大小格式化；`feedback` 与 `team-invitation` 均接入 `isComposing` 防护；样式采用逻辑边距属性。未测真实系统 IME 组合输入与 RTL 全量截图。 |
| 触摸与指针 | 通过：指针点击、下拉、删除、重试与 Bento 选卡；未在真实触摸设备验证拖拽手势。 |
| 异步与生命周期 | 通过：`feedback` 卸载后屏蔽异步状态回写；`file-upload` 通过 `AbortController` 取消在途上传、移除/清空/替换/卸载释放 `ObjectURL` 并清理定时器。未做长时内存剖析。 |
| SSR 与 hydration | 不适用：Labs 为纯客户端对比宿主；`data.ts` 已对 `location` 做非浏览器守卫以便 Node 单测导入。 |
| 弹层与布局 | 通过：三端常规宽度与 280px 窄栏（含 `feedback` 失败态、`team-invitation`、`setup-checklist`、`file-upload` 失败态、`bento-builder`）均无横向溢出（`scrollWidth - clientWidth <= 2`），且 `team-invitation`/`setup-checklist` 窄栏纵向零滚动（`scrollHeight - clientHeight === 0`）。 |
| 视觉与适配 | 部分通过：经视觉工具核验 4 张实跑截图（`feedback-light`、`setup-checklist-light`、`file-upload-light`、`file-upload-error-compact`），均无裁切或重叠；`team-invitation-light` 截图已生成但因工具上传限流未完成看图核验。`html.reduce` 与系统减动立即关闭动画。未测 Safari/Firefox 与页面缩放。 |
| 性能与资源 | 通过：四端 Vite 独立构建成功，无外部网络请求、无 HTTP ≥ 400 响应、无控制台或页面错误。未测大列表压测。 |
| 安全与隐私 | 通过：全量本地合成数据，无外链图片、统计或数据上报。 |
| 类型与依赖 | 通过：React `tsc --noEmit`、Vue `vue-tsc --noEmit`、Svelte `svelte-check --fail-on-warnings` 均零错误零警告；未改动任何锁文件或共享包依赖。 |
| 分发与集成 | 部分：仅产出 `workflow` 组改后文件打包至 `.amp/in/orb-backup/workflow.tgz`；整体集成与存量视觉回归由父线程统一执行。 |

## 5. 复现命令

```sh
node labs/iconiq/build.mjs svelte
node labs/iconiq/build.mjs react
node labs/iconiq/build.mjs vue
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
node --test labs/iconiq/groups/workflow/workflow.test.mjs
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1) CAPTURES=.amp/in/orb-backup/wf-captures node labs/iconiq/groups/workflow/e2e.mjs
```

## 6. 交付判断

**`workflow` 组第六轮改造（4 项中栏组件正式 Valar 组件复用、异步取消与失败重试/焦点/窄栏修复）已通过三端构建、类型检查、单元测试与真实 Chromium 端到端验证，已打包 `.amp/in/orb-backup/workflow.tgz` 待父线程集成。** 剩余验证缺口：`team-invitation-light.png` 因看图上传限流未人工看图、真实触摸设备/读屏/Safari/Firefox、原生 `<form>` 提交与 `reset()`，以及暂缓的 `bento-builder`。
