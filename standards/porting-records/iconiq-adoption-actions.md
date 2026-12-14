# Iconiq 第二批：操作与内容的 18 项去向

2026-12-14，Valar `ca92c42`，Svelte 5.57.2、React 19.2.3、Vue 3.5.45。仅扩展已有示例，不新增目录、组件、安装依赖或默认行为。来源 Iconiq `236a851dd5ebb4c3a079d81c4646e19ab57d7574`，MIT，见 `labs/iconiq/original/LICENSE`。原版对照沿用 `iconiq-{actions,chat,content,controls}-react-to-svelte-react-vue.md`，本轮没有重跑原版，不以 Labs 的结果代替正式入口验收。

## 正式示例与保留差异

下表入口对应 `docs/src/lib/registry/examples/<入口>-demo.svelte` 和 `apps/{react,vue}-preview/src/examples/<入口>.{tsx,vue}`，特殊文件另注。R/V 表示 React 和 Vue，S 表示 Svelte。三端控件继续从已有 registry 或 `@valar/{react,vue}-ui` 引入。表中的“显示”仅指浏览器挂载，不代表完整交互通过。

| 来源 | 正式入口与实测 | 留在 Labs 或待验 |
|---|---|---|
| button | button，R/V 用 App；三端显示普通按钮和相邻操作 | 波纹、宽度动画与连续点击 |
| button-group | button-group，S 显示归档等操作，R/V 有复制按钮 | 操作组不等同周期单选；滑块与隐藏表单值仍留 Labs |
| radial-button | 同 button，仅复用按钮主体 | 径向填充和加载联动未引入 |
| icon-bar | toggle-with-text.svelte、R/V toggle；新增视图图标组，三端 Tab、空格选中网格，再按清空 | 使用普通命名组，各项可 Tab；方向键工具栏、RTL 和动画留 Labs |
| tabs | tabs-icons.svelte、R/V tabs；新增四周期，End 后三端显示 608，原面板独立 | 滑动指示器及转场未引入 |
| breadcrumbs | breadcrumb，S 有 More 菜单，R/V 显示工作区路径 | 响应式折叠、跳转与结构化数据未联验 |
| message | message，三端显示消息，R/V 有双向气泡和时间 | 新消息入场及滚动未验 |
| reasoning-steps | trace-steps.svelte、R/V trace；S 显示步骤，R/V 展开错误详情 | 自动计时和逐步推进留 Labs |
| accordion | accordion，S 显示三个触发项，R/V 首项由展开变为收起 | 动画中反向操作未验 |
| collapsible | collapsible，三端操作后均为展开 | 动态高度与快速反转未验 |
| card | card，S 登录卡、R/V 项目卡显示 | 未验动作反馈与长文案 |
| carousel | carousel，S 五页及双按钮，R/V 显示 Overview | R/V 按 aria-label 找下一页超时，未确认翻页及触屏拖动 |
| checkbox | checkbox，R/V App 未选变选中，S 空格后首项选中 | 混合态与重置未验 |
| radiogroup | radio-group，S 右键后第二项选中，R/V 右键后首项仍选中 | 未确认焦点与提交分离，不判等价 |
| switch | switch，S 空格后开启，R/V 点击从开到关 | 表单提交、禁用回归未验 |
| toggle | toggle-demo、R/V toggle；原书签或格式示例保留，另见图标组实测 | 书签独立状态未复测 |
| togglegroup | toggle-group，三端首个格式按钮操作后按下 | 多项叠加与互斥模式未验 |
| slider | slider，R/V App 右键 37→40，S 75→76，沿用各自步长 | 多滑块交叉与拖动取消未验 |

## 复验与交付边界

`amp orb services ensure` 后，Chromium 159 打开 `/framework-previews/{react,vue}/index.html?example=tabs` 或 `?example=toggle`，中文深色追加 `&lang=zh&theme=dark`。S 文档 `/docs/components/tabs` 的 Icons、`/docs/components/toggle` 的 With Text，中文加 `/zh` 前缀。开发站多次加载超时，S 实测改为在同站通过 Vite 导入并挂载上述真实示例，未证明整页水合和翻译接线。R/V 预览构建成功。

沿用 Valar 线型标签和小号描边 Toggle，没有新增 Linear 对照结论。英文浅色 280px 视口，四标签滚动宽与可见宽相等（S 185px，R/V 182px）；图标间距 gap-1，组与上方示例 gap-4，按下与键盘焦点可辨。Vue 中文深色 320px 鼠标跨过列表、网格和列，悬停显示名称，点击列再点取消。图标名称始终由 aria-label 提供，选中值只属于示例。其他深色组合、真机、读屏、跨浏览器、全站构建、安装和旧页面回归待验。两组为文档示例候选，不宣称 18 项完整转换；总清单和合并交主线程。
