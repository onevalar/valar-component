# 首批九组跨框架视觉一致性修复

2026-12-01 · 依据[组件转换规范 v1.0](../COMPONENT_PORTING.md)。本轮只处理 Button／Input／Checkbox／Select／Dialog／Calendar／Range Calendar／Slider／Chart 九组的视觉差异，不扩大 API 或行为范围。

## 方法

- 对比入口：`apps/framework-comparison` 对比页（Svelte `5212`、React `5213`、Vue `5214`），三个应用共用 `standards/comparisons/frameworks/fixtures.ts` 数据。
- 固定条件：系统时间 `2026-11-12T12:00+08:00`、`prefers-reduced-motion: reduce`、760 px 宽、2× 设备像素比，浅色与深色各一轮。
- 证据：按 `[data-demo]` 分区截图，逐像素统计差异比例与最大通道差；同时读取计算样式的尺寸、圆角、颜色、行高与位置核对根因。
- 基准：Svelte registry（唯一样式维护源）。示例应用的图表调用配置按同一几何参数对齐。

## 修复前后差异像素

| 组件                                            | 修复前 React / Vue | 修复后 React / Vue |
| ----------------------------------------------- | ------------------ | ------------------ |
| Button、Input、Checkbox、Select、Dialog、Slider | 0.000% / 0.000%    | 0.000% / 0.000%    |
| Calendar                                        | 1.258% / 1.250%    | 0.000% / 0.000%    |
| Range Calendar                                  | 1.078% / 1.636%    | 0.002% / 0.018%    |
| Chart                                           | 2.174% / 6.448%    | 0.039% / 0.025%    |

数值为浅色结果，深色一致。前六组修复前已逐像素相同，本轮只做回归确认。

## 根因与修复

1. **日历日期行高**：`text-[13px]/[normal]` 与 `leading-none` 经 tailwind-merge 合并后行高丢失，React 实测 19.5 px、Vue 18.57 px，Svelte 为 13 px。
   - `packages/react-ui/src/calendar.tsx`：日期按钮显式 `text-[13px]/none`。
   - `packages/vue-ui/src/ui/calendar/CalendarCellTrigger.vue`、`range-calendar/RangeCalendarCellTrigger.vue`：追加 `text-[13px]/none`。
2. **选中圆尺寸**：Svelte 按 `border-box` 绘制背景，React/Vue 的 `bg-clip-padding` 把圆形背景缩进透明边框内侧，视觉小 2 px。
   - React `CalendarDayButton`、Vue `CalendarCellTrigger` 增加 `bg-clip-border`。
3. **React 范围日历跨月日期未置灰**：范围模式不套 `cn-calendar-day`，缺少外月文字颜色。
   - `calendar.tsx` 在 range 模式追加 `data-[outside-month]:not-data-selected:text-muted-foreground`。
4. **Vue 范围日历中段是圆点**：Reka 只用 `data-selected` 标记中段，按钮仍套用 `rounded-(--cell-radius)` 与 `aria-pressed` 背景。
   - `RangeCalendarCellTrigger.vue` 以 `[&[data-selected]:not([data-selection-start]):not([data-selection-end])]` 恢复 `rounded-none` 与 accent 底色；`RangeCalendarCell.vue` 端点单元格圆角改用 `--cell-radius`；触发器去掉 0.5 px 边框，端点圆与 Svelte 同为 28 px。
5. **范围日历数字宽度与颜色**：Svelte 使用 `tabular-nums` 并继承正文前景色，React/Vue 为比例数字和按钮墨色。
   - React 在 range 模式、Vue 范围触发器补 `tabular-nums`；文字统一 `text-foreground`。
6. **单日历选中色**：React 用 `--primary`，Svelte/Vue 用 `--calendar-date-accent`；同一视觉色的不同色彩空间在圆边缘有 ±1 通道差。
   - React 改为 `bg-(--calendar-date-accent)` / `text-(color:--calendar-date-accent-text)`。
7. **图表绘图区**：Vue 轴默认留白（`labelMargin` 8 + `tickSize` 6）与 React 右边距 15 使绘图区小于 Svelte。
   - Vue：`auto-margin=false`、`margin={ top: 12, right: 4, bottom: 20, left: 20 }`、`bleed=0`、`clip-path-extend=4`，两轴 `label-margin=4`、`tick-size=0`、`tick-padding` 4（x 轴 5）。
   - React：`margin` 上 12、右 4，`XAxis tickMargin=0.5`，`YAxis tick={{ dy: -0.8 }}`。
   - Svelte：`padding={ top: 12, right: 4, bottom: 20, left: 20 }`，顶部「40」标签完整显示。
8. **图表数据点描边**：LayerChart 默认给点加 1 px 表面色描边，React 明确移除、Vue 无描边。
   - `docs/src/lib/registry/ui/chart/chart-container.svelte` 增加 `[&_.lc-point]:stroke-0`。
9. **图表文字**：Vue 刻度文字由 Unovis 写死 `font-weight="500"`；React 刻度颜色选择器仍指向旧类名 `recharts-cartesian-axis-tick_text`，实际未生效（深色模式会偏暗）。
   - Vue `ChartContainer.vue` 增加 `[&_[class$=-tick-label]_tspan]:font-normal`。
   - React `chart.tsx` 改为 `[&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground`。

## 仍存差异

- 剩余差异为亚像素文字抗锯齿；React 最后一个 x 轴标签被引擎内缩约 2 px，Svelte/Vue 允许溢出 2 px。两者都不改变布局或颜色。
- 图表绘图区、边距和标签偏移属于各图表库的调用配置，本轮只统一示例应用的参数；组件默认值未改（Svelte 仍沿用 LayerChart 默认 4 px 上边距）。

## 验证

- `pnpm --filter @valar/framework-comparison exec playwright test`：166 项通过。`vue light: real chart preserves zero, null gap and hover values` 在全量主跑中偶发消隐（本批出现一次，`--repeat-each=5` 单独复跑 5/5 通过）；与[第 6 批记录](conversation-business-svelte-to-react-vue.md)中的既有偶发一致，未修改该用例。
- `pnpm --filter @valar/react-ui check`、`pnpm --filter @valar/vue-ui check`、`pnpm --filter docs check`：0 错误、0 警告。
- 截图与逐像素结果保存在 `.amp/in/artifacts/framework-parity/`（`final-chart-light.png`、`final-chart-dark.png`、`after-calendar-*.png`、`after-range-calendar-*.png`）。
