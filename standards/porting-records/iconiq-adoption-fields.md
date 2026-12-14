# Iconiq 第二批：字段与浮层

沿用 [日期](iconiq-dates-react-to-svelte-react-vue.md)、[字段](iconiq-fields-react-to-svelte-react-vue.md) 与 [浮层](iconiq-overlays-react-to-svelte-react-vue.md) 的固定来源、MIT 许可、版本与三栏对照。此次只组合正式控件，不迁移运行时。按 Linear 设置选择与草稿确认的现有样式，选择角色仅改草稿，复核后确认才改当前徽标，取消或 Esc 恢复原角色；不接权限服务。

## 2026-12-14 · 入口与证据

Svelte 列是 `docs/src/lib/registry/examples/` 下的示例名；另两端是 `/framework-previews/{react,vue}/index.html?example=` 后的名称，`App` 表示无参数首页的 `data-demo`。在 Chromium 实际挂载 15 个 Svelte 示例，打开对应两端构建预览。表中“复用”只确认入口及初始内容，不表示全部行为等价。未证实的差异均留 Labs。

| 候选 | Svelte | React / Vue | 本次观察与边界 |
| --- | --- | --- | --- |
| calendar | calendar-project-date | App: calendar | 复用月历，显示月份和日期；未复测跨年、禁用日。 |
| date-picker | date-picker-demo | date-picker | 复用项目起止日期与目标日期；未复测范围快捷操作。 |
| week-calendar | calendar-project-date 仅月视图 | App: calendar 仅月视图 | 留 Labs。现有月历不能证明七日条展开、折叠与翻周后焦点连续。 |
| combobox | combobox-demo | combobox | 负责人、项目选择可复用；触发框直接输入、跨词筛选和还原留 Labs。 |
| select | select-demo、alert-dialog-role | App: select、alert-dialog-role-01 | 新增分组徽标与复核，实测见下；未扩展多选。 |
| input | input-demo | App: input | 复用姓名与普通输入；平滑光标、密码切换组合未晋升。 |
| input-otp | input-otp-demo | input-otp | 复用验证码输入；掩码与混合粘贴清洗未复测。 |
| color-picker | color-picker-demo | color-picker | 均显示 #2563eb；内联面板、预览与提交分别通知、取色器回退留 Labs。 |
| alert-dialog | alert-dialog-demo、alert-dialog-role | alert-dialog、alert-dialog-role-01 | 原草稿确认保留，新增先选后确认；无异步删除。 |
| context-menu | context-menu-issue | context-menu | 复用任务行入口 VLR-12 / VAL-42；未复测子菜单键盘。 |
| dialog | dialog-demo | App: dialog | 已有编辑草稿、编辑设置。Svelte 每次打开从保存值准备草稿；另两端未证实保存后再取消的持久性，保留 Labs 差异。 |
| drawer | drawer-demo | drawer | 复用抽屉与筛选入口；未测触屏拖动。 |
| dropdown | dropdown-menu-demo | dropdown-menu | 复用菜单和视图选项；未复测嵌套切换。 |
| hover-card | hover-card-profile | hover-card | 复用 Jordan Lee / Jordan Davis 资料入口；未测跨浮层悬停延迟。 |
| popover | popover-demo | popover | 复用浮层和编辑资料；未复测外点与嵌套归焦。 |
| tooltip | tooltip-demo | tooltip | 复用 Hover 与图标触发器；未复测延时、禁用与读屏。 |

## 角色复核回归

运行 `pnpm --filter docs build:registry`、`pnpm --filter docs build:content` 和 `amp orb services ensure`。中英文 `alert-dialog` 文档新增复核示例，另两端预览可加 `&lang=zh`、`&theme=dark`。未新增组件、图标、安装依赖或包导出。React、Vue 预览类型检查通过。

1. 从 Viewer 选择 Admin，打开 Review role，确认显示 Viewer → Admin。三端依次执行 Esc、重新选同一项再取消、重新选同一项再应用。前两次选择器与当前徽标都为 Viewer，最后两处均为 Admin。React、Vue 深色 390 px 下首焦点为 Cancel，页面宽度均为 390 px；另检查 Vue 浅色中文分组及确认框。Svelte 英文文档窄屏下选择器与复核按钮均为 192 × 32 px，间隔 12 px。
2. Svelte 初测发现直接还原草稿后选择器仍勾选 Admin，再次选 Admin 不触发变更。仅在放弃不同角色时重建该示例的选择器，重跑上述连续操作通过。共享 Select 未改。
3. 全站构建、安装回归与合并由主线程负责。未重跑原版三栏、真机、读屏及全部主题语言组合，不据此宣称 16 项整体验收通过。
