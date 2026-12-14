# Iconiq 四批集成 · 2026-12-14

按 [转换规范](../COMPONENT_PORTING.md) 与 [Labs 契约](../LABS.md) 验收。以 Valar `86f9819` 为集成基线；分组记录描述单项交接时的状态，合并后的证据以本页为准。保留 [八轮评审](iconiq-react-to-svelte-react-vue.md) 的 119 份原版，逐份比对 [Iconiq 236a851](https://github.com/edwinvakayil/iconiq/tree/236a851dd5ebb4c3a079d81c4646e19ab57d7574) 与 [Edwin Vakayil MIT](../../labs/iconiq/original/LICENSE)。未修改原版或引入原版运行依赖。

## 正式代码和开放范围不同

| 批次 | 入口及取舍 | 证据 |
| --- | --- | --- |
| 1 | `number-display` 即时默认，滚动可选；`rating`、`wheel-picker`、`autocomplete`。双语技术页 `/docs/components/<名称>` 可直达，中文加 `/zh`。 | [数字](number-display-react-to-svelte-react-vue.md)、[评分](rating-react-to-svelte-react-vue.md)、[滚轮与自动补全](wheel-picker-autocomplete-react-to-svelte-react-vue.md) |
| 2 | 45 项逐项核对。扩展标签页、切换按钮、进度、加载与角色复核示例。原有组件默认行为不变。认证印章和状态点仍在 Labs；部分差异如径向动画、单行周历没有强行合入。 | [操作 18](iconiq-adoption-actions.md)、[数据与状态 11](iconiq-adoption-status.md)、[表单与浮层 16](iconiq-adoption-fields.md) |
| 3 | `/docs/installation/{collaboration,interaction,display}-examples` 及中文页。16 组组合使用现有组件，没有新增 16 个安装名。 | [协作 4](iconiq-adoption-collaboration.md)、[交互 6](iconiq-adoption-interaction.md)、[展示 6](iconiq-adoption-display.md) |
| 4 | `file-tree` 和 `contribution-graph` 可试装，中英文技术页可直达。上传与流式接收仅限 Labs。其余 13 项暂缓。 | [树与热力图](iconiq-tree-graph-react-to-svelte-react-vue.md)、[服务](iconiq-adoption-services.md) |

六个候选可按名称用私有 CLI 或 `@valar/{svelte,react,vue}-ui/<名称>` 引入。原有 80 张说明卡不变。未完成整体验收的条目不进入基础目录、导航、搜索或说明卡；技术安装清单仍保留它们。三框架各自管理状态与生命周期，打包时内联共用逻辑和 MIT 声明，不需要消费者访问文档源码或 Labs。

## 复现与证据

Node 24.22.2、pnpm 12.14.0。根目录运行 `pnpm build:cli`、`pnpm build`、`pnpm --filter docs check`。使用 `amp orb services ensure` 启动文档和工作台；`pnpm --filter docs test:consumer` 验证独立项目，浏览器路径用 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`。首次独立安装暴露树与热力图的错误依赖 `ui`，改用明确入口后完成安装、严格检查、首屏构建和浏览器操作。三个包解包后 18 个 ESM 子路径均指向包内文件，各含六份 MIT 声明。

三栏页另执行 `pnpm --dir labs/iconiq/original install --frozen-lockfile`、`node labs/iconiq/build.mjs`、`node labs/iconiq/candidates.mjs`。在 `labs/iconiq/dist` 启动静态服务（端口 5238）。`?demo=digits&candidate=1` 中间运行实际共享包，也可将 `digits` 换为 `rating`、`wheel`、`autocomplete`、`file-tree`、`contribution-graph`。取消勾选恢复完整 Labs 场景。各栏独立，候选示例数据不保证与上游相同，减动跟随系统。重建 Labs 后须重跑候选脚本。用 `amp orb service stop <服务名>` 停止预览。

- 运行三个预览的 `dev` 脚本（5212、5213、5214），`VALAR_TEST_BROWSER` 指向 Chromium，执行 `pnpm --filter @valar/framework-comparison exec playwright test digits-rating wheel-auto tree-graph`。集成测试使用对应构建页，18 项通过，含滑动中反向、模拟组字、评分表单、闰日与跨层多选。三栏另在 Chromium、Firefox、Linux WebKit 逐一操作三框架的 6 项，共 54 组。Chromium 18 组切换 280 px 后页面宽度均为 280 px。
- 旧页在固定时钟、中文、减动、1280 × 950、2 倍像素下比较 13 个示例 × 三框架 × 明暗。78 张中 66 张逐字节一致；12 张差异均为 React/Vue 的标签页、进度和加载示例增加第二种表现。Svelte 对比首个预览。`CHROME` 指向 Chromium 执行 `node labs/iconiq/regression.mjs`，另外 6 张原基线一致。未更新基线。正式 Svelte 图表页可见交互条形图。
- 文档单元测试 339 项通过，4 项失败。用未改动的 `86f9819` 源码和原注册表复跑工作台，失败名称与断言一致：尺寸圆角、验证码间距、复选框焦点、悬停卡圆角。未改工作台或放宽断言。上游原版窄屏超宽仍见八轮记录。

## 正式开放前专项验收 · 2026-12-14

React 19.2.3 和 Vue 3.5.45 各在独立项目安装本地 tarball，Vite 8.1.5 分别构建服务端与客户端，Tailwind 4.3.3 从包内主题扫描样式。服务端渲染六项后由客户端接管，Chromium、Firefox、Linux WebKit 中首个评分按钮保持同一节点，控制台不再报告首屏差异。Vue 文件树和热力图原先把样式引号转成实体，改成只写入组件自带的静态样式，另查初始 HTML 确认样式非空。Svelte 走 CLI 独立安装路径。未测试任意依赖版本组合。

| 项目 | 操作及可观察结果 |
| --- | --- |
| 数字展示 | 即时与滚动切换保留数值。Orca 记录从 999 更新为 1,000。独立项目以 `en-US` 显示 12,345。 |
| 评分 | 键盘选 5，Orca 记录 `5 / 5 selected radio button`。暗色从右到左时按左键从 3 到 4。只读值随表单提交，禁用值不提交。 |
| 滚轮 | End 从 12:00 到 18:00，确认一次。iPhone 17 Pro 模拟器（iOS 26.5 Safari）三端在深色弹窗各上滑一次，均停在可用时间且只确认一次。全禁用列表不提交。 |
| 自动补全 | Linux 图形会话中启用 IBus 智能拼音，三框架在 Chromium 逐键输入 `sheji`，空格选词，观察到真实组字开始、更新和结束，最终值为“设计”。回车防误选另用模拟组字测试，不等同于覆盖所有输入法。 |
| 文件树 | Orca 记录 src 从折叠切为展开，键盘回到父级、跨层多选与无匹配空态可用。 |
| 贡献热力图 | 原网格缺少行，按星期分行后 33 格分属 7 行。Orca 从 2 月 28 日 3 次读到闰日 0 次。RTL 环境下英文日期和数量保持顺序。回归见 `tree-graph.spec.ts`。 |

macOS Safari 27.2 通过 WebDriver 对三框架逐项执行加一、选五星、End、自定义输入后 Esc、展开、跨闰日，18 组符合预期。Orca 48.1 的证据为英文语音输出日志，不代表中文语音质量或 VoiceOver。Chromium 使用 axe-core 4.11.1 扫描 6 项 × 三框架 × 浅色 LTR / 深色 RTL，280 px、减动，36 组没有整页超宽或 WCAG 2.0/2.1 A、AA 自动规则报错。数字和评分示例的原深色主按钮对比度为 4.22:1，仅在新示例中选用已有 secondary 样式，不修改通用按钮和主题。六张旧基线复测一致。

表单回归：修改评分、滚轮和自动补全后，原先重置会留下滚轮值和输入文字；页面取消重置时又可能误清空三项。现在先让表单完成是否取消的判断。`docs/scripts/check-consumer.ts` 在 Svelte 安装后验证取消时保留 4 分、Tuesday、Custom tag，再次重置回未评分、Monday、空文字。React、Vue 独立项目在 Chromium、Firefox、WebKit 各验证一次取消与正常重置，另测上限 7 分、无建议时自由输入、全禁用滚轮、空树、空热力图和负数补零。macOS Safari 27.2 三框架复测：取消后提交值保留 0 分、c、Custom；再次正常重置恢复 7 分、a、空文字。只读项一直为 3 分。

VoiceOver 在 macOS Safari 的字幕抽查覆盖三端：数显从 999 减至 998，评分读为 5/5 已选，滚轮为 13:00 已选，输入框显示折叠状态和输入 a，文件树为 src 折叠，热力图为 2024 年 2 月 29 日、0 次提交和行列。字幕只验证文字，不代表发音、完整读屏导航或手机读屏体验。

三框架 × Chromium、Firefox、Linux WebKit 共 9 组 360 px 触控模拟，均确认粗指针：负数取整补零为 -0013，7 星上限截断后轻点改为 2 星，禁用的输入框和滚轮不提交，树单选替换、跨年热力图去重和隐藏月份符合预期。两项新增文档的中英文页面分别操作筛选与闰日提示。修正 Playwright 减动设置传递位置，并修复热力图减动时提示仍过渡 120 ms、零值格仍有淡入的问题。18 项浏览器回归和 36 组自动无障碍检查复测通过，6 张旧基线一致。中英文和总搜索接口均未返回六项直达页。

**仍属部分验收。** 云端 Mac 仅列出主机和模拟器，没有实体手机。真机需验证滚轮快速反向后只确认一次、滑到边界可继续滚动外层、中文选词不提前提交；在实际使用页复核数显快速更新、评分撤销、文件多选及长时间跨度图表的触控和读屏。没有真实业务接入或全平台辅助技术证据。维持按名称试装，不开放基础目录、导航及搜索，本次不发布或部署。
