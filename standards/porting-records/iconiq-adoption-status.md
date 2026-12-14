# Iconiq 第二批：数据与状态示例

来源、MIT 许可、三端版本及三栏对照沿用 [Status](iconiq-status-react-to-svelte-react-vue.md) 和 [Data](iconiq-data-react-to-svelte-react-vue.md)。只在现有示例中组合：环形与横条共享滑块、只播报一次进度；三点和 5×5 对角波在减动时静止。沿用 Valar 语义色，Linear 只确认项目百分比，未确认这些动效。无新参数、依赖或安装项。

## 2026-12-14 · 入口与核对结果

Svelte 从 `docs/src/lib/registry/examples` 挂载实际示例（图表在 `blocks`）。React、Vue 分别运行 `pnpm --filter @valar/react-preview dev` 和 `pnpm --filter @valar/vue-preview dev`，打开 `/?example=名称`。数字为 Chromium 中 Svelte / React / Vue 对应 `data-slot` 节点数，仅证明挂载，不代表全部交互等价。三端共享包沿用 `@valar/{svelte,react,vue}-ui/名称`，图表用 `chart`。

| 项目 | Svelte 示例 / 另两端入口 | 去向、证据与边界 |
| --- | --- | --- |
| charts | chart-bar-interactive / App 的 chart 区 | 正式构建的 Svelte 中文图表页已确认交互条形图可见，React、Vue 各挂载 1 个。月份键盘漫游、筛选组合留 Labs。 |
| code-block | code-block-demo / code-block | 复用 1 / 1 / 1；未重测剪贴板失败、分词与复制计时。 |
| progress | progress-controlled / progress | 补确定值圆环。三端初值半圈，滑块 Home、End 分别为 0、100%，另两端原始范围 10–60。不定圆环留 Labs。 |
| separator | separator-demo / separator | 复用 1 / 4 / 4；未逐一验证装饰线读屏。 |
| alert | alert-connection / alert | 复用 1 / 3 / 3；五种扩展色留 Labs。 |
| avatar | avatar-subscriber / avatar | 复用 2 / 3 / 4；即时气泡和弹簧交互留 Labs。 |
| badge | badge-demo / badge | 复用 5 / 5 / 6；不增加印章或波纹样式。 |
| verified-badge | Labs `?demo=verified-badge` | 三端保留独立印章，文字徽章会改变尺寸，未验正式安装。 |
| status-dot | Labs `?demo=status-dot` | 三端保留独立绘制，防止外扩波纹被裁切，未验正式安装。 |
| skeleton | skeleton-demo / skeleton | 复用 3 / 3 / 3；未复验真实数据替换时的布局变化。 |
| spinner | spinner-custom-demo / spinner | 补三点和 5×5 对角波。三端矩阵动画数从 25 降到 0；采用现成跳动与明暗动画，不复刻原速度和全尺寸。 |

两项改动均在 560px 浅色和 280px 深色 RTL 减动下检查，页面宽度分别为 560 和 280px。React、Vue 预览类型检查通过。双语文档见 `docs/content/{,zh/}components/{progress,spinner}.md`。主站构建后复核图表、进度、加载示例，结果见[集成记录](iconiq-adoption.md)。仅示例级部分验证，不开放新组件入口。
