# Wheel Picker / Autocomplete · 候选

来源与固定版本见 [Iconiq 记录](iconiq-react-to-svelte-react-vue.md)，`wheel-picker.tsx` 和 `b-autocomplete.tsx`，Edwin Vakayil MIT。原版 React 19.2.7。限定为单列时间和单行标签，不移植多列、3D 弹簧、组合子部件或自定义渲染。Linear 无已核实的同款滚轮，沿用 Valar 输入框、选中底色和内边框，不加装饰图标。

三端合同：label、options、disabled、name。滚轮以 value 选中唯一字符串，停稳才通知 onValueCommit，首尾与方向键跳过不可用项，边界允许父层滚动。自动补全直接编辑文字，选中写入 label，Esc 和失焦保留文字，组字时不接管按键。现有 Combobox 的 Command 列表要求焦点在弹层搜索框，不能直接用作外部输入的候选列表。保留旧组件不动。

## 2026-12-14 · 三端部分实现

Svelte 5.57.2 runes 用 `bind:value`，React 19.2.3 用 `value` 和 `onValueCommit` / `onValueChange`，Vue 3.5.45 用 `v-model` 和滚轮 `value-commit`。无初值的滚轮显示首个可选值，无可选值不提交。滚动交给浏览器吸附，支持 `scrollend` 时等待原生结束事件，否则以 180 ms 静止代替。不发原版途中的 change、不提供清空按钮。共享的两份纯 TS 文件含完整 MIT，构建时进入每个包，无 Labs 运行依赖。

| 场景 | 结果与边界 |
| --- | --- |
| 滚动弹窗 | Chromium 三端最初均在 End 后吞掉父层滚动。以首尾可用行作为实际滚动边界后通过。5 行各 32 px，首尾键跳过 07、19，12 点向上越过 11。模拟触摸中途反向，松手前 0 次、停稳后 1 次。 |
| 标签录入 | 三端 280 px 深色：输入“设”，下移跳过归档，模拟组字回车不选中，Esc 留下“设”，普通回车选择，Tab 保留列表外文字。预留候选高度后列表底边不再遮挡已有标签标题。Vue 相邻旧组合框箭头在本预览中换行，未改变旧组件。 |
| 交付链 | 三个包及三端预览类型检查、注册表、双语内容生成通过。CLI 在 repro 副本安装两项和 input。独立目录用 pnpm 12.14.0 安装三个本地 tarball，覆盖私有 primitives 为本地 tarball，固定 Kit 2.70.1 后无 peer 警告。六个 ESM 入口及 MIT 文件可读。交互验证使用工作区包，未在独立项目渲染。 |
| 待验证 | 真机触摸、真实输入法、读屏、Safari、Firefox、RTL、SSR 水合、全禁用及动态数据、原生表单重置、弹层裁切、全站和旧页面基线。未新增目录卡片、导航或搜索白名单。 |

## 复跑

运行 `pnpm --filter '@valar/*-ui' build`，分别启动 `pnpm --filter @valar/framework-comparison dev`、`pnpm --filter @valar/react-preview dev`、`pnpm --filter @valar/vue-preview dev`。5212 的 `/svelte.html` 和 5213、5214 的 `/` 支持 `?example=wheel-picker` 或 `?example=autocomplete&lang=zh&theme=dark`。运行 `pnpm --filter @valar/framework-comparison exec playwright test wheel-auto complex-inputs`，新增 9 项、既有 24 项分别通过。可用 `VALAR_TEST_BROWSER` 指定 Chromium。

按[集成记录](iconiq-adoption.md)生成三栏页，打开 `?demo=wheel&candidate=1` 或 `?demo=autocomplete&candidate=1`。中栏运行实际共享包。各栏数据与事件不同，只作独立操作观察。集成时仅在 Vue 自动补全示例给相邻组合框指定行内布局，280 px 下文字与箭头已同排，旧控件不变。
