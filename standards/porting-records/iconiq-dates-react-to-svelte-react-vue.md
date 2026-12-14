# Iconiq dates 组：React → Svelte、React、Vue

## 1. 基本信息与范围

2026-12-14，Amp，未独立审阅。按转换规范 1.0、[Labs 契约](../LABS.md) 和第五/六轮复用升级要求，完成 Valar Labs `dates` 组（`calendar`、`date-picker`、`week-calendar`、`timezone`）的三端正式 Valar 组件主体复用与 `timezone` 完善。

[Iconiq 固定版本](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574) 的 `registry/{calendar,date-picker,week-calendar,timezone}.tsx` 及 `lib/utils.ts` 保留于 `labs/iconiq/original`，MIT 许可见 `labs/iconiq/original/LICENSE`。原版使用 React 19.2.7、Motion 12.42.0、date-fns 4.4.0、@base-ui/react 1.5.0、Lucide React 0.564.0。目标三端使用仓库既有 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 `<script setup>` 与 `@valar/{svelte,react,vue}-ui` 0.1.0，Node 24.22.2 / pnpm 12.14.0，未新增任何依赖。仅改动 `labs/iconiq/{react,vue,svelte}/groups/dates`、`labs/iconiq/groups/dates/{calendar-core,timezone-core}.ts`、`dates.css`、`verify.mjs` 与本转换记录，未改动原版、共享包、右栏或全局文件。

## 2. 正式 Valar 组件复用程度与 3. 状态设计

共用日期计算、减动订阅与时区解析逻辑位于 `labs/iconiq/groups/dates/{calendar-core,timezone-core,fixtures}.ts`，作用域样式位于 `labs/iconiq/groups/dates/dates.css`（全部限定于 `.dates-lab` 及 `dates-*` 类名，使用 Valar 语义 token 与内描边焦点，响应 `html.reduce` 及系统 `prefers-reduced-motion: reduce`）。

| 来源组件 | 中栏正式 Valar 组件复用程度 | 保留的差异能力、未替换原因与缺口 |
| --- | --- | --- |
| `calendar` | **主体直接复用**：单选直接挂载 `@valar/{svelte,react,vue}-ui/calendar`（`ValarCalendar`），区间直接挂载 `@valar/{svelte,react,vue}-ui/range-calendar`（`ValarRangeCalendar`），日历网格、键盘导航、禁用态、上下月导航均由正式 Valar 组件承担；Svelte 通过 `day` snippet 复用 `ValarCalendarDay`/`ValarRangeCalendarDay`，React 通过 `components.DayButton` 复用 `CalendarDayButton`，Vue 通过 `#calendar-heading` 插槽与 `data-event` 同步复用原生单元格 | 保留 Iconiq 3×4 月份叠层与 12 年分页年份叠层（方向键、Enter/Space、Esc 归焦、外点关闭）、事件圆点标记与隐藏 `<input name>`；正式 Valar `Calendar` 仅提供下拉框标题而非叠层快选面板，故仅在标题/叠层处保留轻量适配层。未实现自定义日期单元格渲染插槽及 `date-fns` Locale 对象 |
| `date-picker` | **组合直接复用**：浮动面板直接复用 `@valar/{svelte,react,vue}-ui/popover`（`Popover` / `PopoverAnchor` / `PopoverContent`，移除手工 `fixed` 定位、外点与 Esc 监听），只读输入框直接复用 `@valar/{svelte,react,vue}-ui/input`（`Input`），清除按钮直接复用 `@valar/{svelte,react,vue}-ui/button`（`Button`），弹层内主体复用上述 Valar 驱动的 `Calendar` | 未直接替换为 `@valar/*-ui/date-picker`（右栏已作参照），因为正式 Valar `DatePicker` 为粒度型 `Timeframe`（日/月/季/半年/年）选择器，不具备 Iconiq 的只读 `combobox` 输入框、单日 `Date \| null` 契约、内联 `clearable` 清除按钮、`disabled`、`aria-invalid` 与隐藏表单字段；组合官方 `Popover + Input + Button + Calendar` 既复用正式原语又完整保留契约 |
| `week-calendar` | **展开月视图与头部控件直接复用**：`Today` 回跳按钮与上/下翻页按钮直接复用 `@valar/{svelte,react,vue}-ui/button`（`Button`）；展开态（`expanded=true`）月网格主体直接挂载 `@valar/{svelte,react,vue}-ui/calendar`（`ValarCalendar`，隐藏冗余内置标题以统一由顶部 `Today` + 翻页控制） | 收起态（`expanded=false`）单行 7 日周条、水平指针拖拽切周与底部把手垂直拖拉/键盘切换保留原生实现，因为正式 Valar `Calendar` 不支持单周横条与水平滑动切周；展开/收起由逐行 `max-height` 折畳改为周条与 `ValarCalendar` 容器淡入切换。未测真机触摸惯性速度阈值 |
| `timezone` | **Demo 控制项复用 + 核心完善**：城市切换标签与秒跳开关直接复用 `@valar/{svelte,react,vue}-ui/button`（`Button`）；实时滚动时钟无正式 Valar 对应组件（右栏仅静态 `Badge` 参照），按原版契约完整打磨 | 本轮补齐：`subscribeReducedMotion` 实时响应 `html.reduce` 与系统减动切换（勾选减动立即卸载滚动位）；修复 `live=true` 时数字与冒号被 `aria-hidden` 导致读屏缺失时间文本的缺陷（始终渲染 `.dates-lab-sr`）；补齐非数字字形 `dates-tz-glyph` 淡入与切区/切制式按 `clockKey` 重置；补齐 Svelte `fallback` Snippet 与 Vue `#fallback` 插槽；导出 `getWorldTimezones()` 与 `resetTimezoneIndexForTests()`。滚动数字仍用 CSS keyframes 替代 Motion `useSpring` |

## 4. 逐项验收

2026-12-14，Linux Headless Chromium（DPR 2，1280×830）执行 `labs/iconiq/groups/dates/verify.mjs` 单元测试与三端集成测试（全部通过，无削弱，并新增中栏正式 Valar `[data-slot="calendar"]`、`[data-slot="range-calendar"]`、`[data-slot="input"]`、`[data-slot="popover-content"]`、`[data-slot="button"]`、减动实时切换及 `live` 模式 `.dates-lab-sr` 断言），并实拍审阅 6 张截图（`calendar-light-svelte.png`、`date-picker-open-svelte.png`、`week-calendar-expanded-svelte.png`、`timezone-light-svelte.png`、`calendar-dark-compact-vue.png`、`timezone-dark-compact-react.png`）。

| 维度 | 适用性、实测与结论 |
| --- | --- |
| 状态与数据 | 通过：核心单测验证闰年月末加月、固定 6 周、反向区间归一化、面板上下翻转、城市别名/IANA/无效时区、`getWorldTimezones()`、数字滚动方向。三端实测日历单选/区间/禁选周末、日期选择器开关/清空/禁用/校验错、周月日历翻周/Today 回跳/展开月视图、时区切换/秒跳/减动实时切换/无效回退，事件日志与原版一致。 |
| 表单语义 | 通过：核对 `Calendar` 隐藏字段 `name="event-date"` 与 `DatePicker` 隐藏字段 `name="due-date"` 随选中同步更新；`DatePicker` 禁用与 `aria-invalid="true"` 生效。未测试 `<form>` 原生提交与 `reset()`。 |
| 键盘与焦点 | 通过：月/年叠层 Esc 关闭并归焦、`WeekCalendar` 底部把手焦点后按 Enter 展开并挂载 `ValarCalendar`、`DatePicker` 触发器 Enter/Space 展开与 Popover 关闭归焦。未测 macOS VoiceOver/Safari 焦点链路。 |
| 无障碍 | 通过：正式 Valar `Calendar`/`RangeCalendar`/`Popover`/`Input`/`Button` 保留各自原生 ARIA 角色与键盘；修复 `Timezone` 在 `live=true` 下读屏可读完整时间文本（`.dates-lab-sr`），无效时区输出 `<output>`。未做实机读屏播报与全色板对比度自动化审计。 |
| 国际化和输入法 | 通过：`Intl.DateTimeFormat` 格式化月/日/星期与多时区时间（SF/NYC/London/Tokyo/Shanghai）。未验证 RTL 下水平拖拽方向反转与多语言 `labels` 组合。 |
| 触摸与指针 | 通过：指针点击、外点收起均在桌面 Chromium 实测通过；未测真实移动设备触摸与屏幕键盘。 |
| 异步与生命周期 | 通过：`Timezone` 共享时钟通道与减动监听器在组件切换/销毁时清理，标签页隐藏停止计时。未做长时间内存剖析。 |
| SSR 与 hydration | 不适用：Labs 为独立浏览器客户端对比页面，不输出服务端包。 |
| 弹层与布局 | 通过：首轮复拍发现 Svelte `Calendar` 中 Valar 默认标题文字与月/年叠层按钮重叠、且叠层按钮偏上 8px，随后在 `dates.css` 中隐藏 `[data-calendar-header]`/`[data-range-calendar-header]` 并将 `.dates-cal-title-overlay` 对齐 `--dates-cal-pad`，复拍确认无重叠且与左右箭头水平居中对齐；`DatePicker` 弹层完整落在底部事件栏上方；所有三栏 `scrollWidth <= innerWidth` 无横向溢出。 |
| 视觉与适配 | 通过：浅色常规宽度与深色 280 px 窄屏 + 减动模式均实拍核验，无裁切、无重叠、无组件边界外聚焦环。未测 Firefox、Safari 及页面缩放。 |
| 类型与构建 | 通过：`node labs/iconiq/build.mjs svelte/react/vue/original` 四端均独立构建成功；`svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings`、`tsc -p labs/iconiq/react --noEmit`、`vue-tsc -p labs/iconiq/vue --noEmit` 全部 0 错误 0 警告。 |
| 分发与集成 | 通过：仅修改 `dates` 组三端代码、样式、单测与本转换记录，未删除任何文件，未改动原版、共享包、右栏、全局样式或依赖清单。 |

## 5. 复现

```sh
node labs/iconiq/build.mjs svelte
node labs/iconiq/build.mjs react
node labs/iconiq/build.mjs vue
apps/framework-comparison/node_modules/.bin/svelte-check --workspace labs/iconiq/svelte --tsconfig ./tsconfig.json --fail-on-warnings
apps/react-preview/node_modules/.bin/tsc -p labs/iconiq/react --noEmit
apps/vue-preview/node_modules/.bin/vue-tsc -p labs/iconiq/vue --noEmit
amp orb service start iconiq --command 'exec python3 -m http.server "$PORT" --directory labs/iconiq/dist' --port 5238
export CHROME=$(ls ~/.agent-browser/browsers/*/chrome | tail -1)
CAPTURES=.amp/in/orb-backup/dates-captures node labs/iconiq/groups/dates/verify.mjs
```

本地三栏对比入口：`http://127.0.0.1:5238/?demo=calendar`、`?demo=date-picker`、`?demo=week-calendar`、`?demo=timezone`。

## 6. 交付判断

**`dates` 组第五/六轮正式 Valar 组件复用与 `timezone` 完善已全部完成并通过三端构建、类型检查、自动化验证与实拍审阅，已打包 `.amp/in/orb-backup/dates.tgz` 待父线程集成。** 剩余未验证缺口：真实移动设备触摸惯性与屏幕键盘、Firefox/Safari 兼容性、原生 `<form>` 提交与 `reset()`、RTL 拖拽方向反转、实机读屏播报。
