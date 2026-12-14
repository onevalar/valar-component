# 文件树与贡献图：React → Svelte、React、Vue

## 来源与约定

Iconiq 236a851dd5ebb4c3a079d81c4646e19ab57d7574，registry/file-tree.tsx、contribution-graph.tsx，Edwin Vakayil MIT。基于同仓 data 组原生适配，沿用其版本矩阵和对照页。正式包独立包含许可和计算逻辑。没有 Linear 同场景基线，按 Valar 文件列表、输入框和图表语义色设计。

## 能力与状态

文件树按唯一 id 管理展开、焦点和选择，默认收起、单选、无选中。搜索展开匹配路径；范围锚点独立于焦点，禁用项不可选。贡献图使用 UTC 日历、周日起列，范围内缺日补零，重复日期取最后记录。原版组合插槽、异步加载与受控模式不在本次适配范围。无表单提交。

## 复现与结果

分别在 packages/ui、react-ui、vue-ui 执行 pnpm build 和 pnpm check，三包通过。Svelte 5 runes、React 19 hooks、Vue 3 setup 通过子路径导入。apps/framework-comparison、react-preview、vue-preview 分别运行 pnpm dev，端口为 5212、5213、5214。Svelte 入口 /tree-graph.html，另两端 /，参数 ?example=file-tree 或 ?example=contribution-graph。原版见 data 组 Labs 对照，正式预览不加载 Labs。

在 apps/framework-comparison 运行 VALAR_TEST_BROWSER 指向 Chrome 的 pnpm exec playwright test tree-graph。Chromium 159、280px、减动、上海时区三端通过：浅色树连续右键进入第三层、跳过禁用项、Shift 选择仅回传 a 和 c、左键回父层、折叠后搜索；深色图从 2 月 28 日到 3 月 31 日共 33 格，闰日为零，Enter 选中，Home 后跨周空格选中 3 月 6 日。修复左侧提示裁切后复测完整可见。

## 仅候选

三份 pnpm pack 解包后六个 ESM 入口均可解析。独立安装、三栏实跑和跨引擎抽测见[集成记录](iconiq-adoption.md)。中英文文档位于 `docs/content/{,zh/}components/{file-tree,contribution-graph}.md`。三个框架均接受可选 `locale`，默认英文，`zh` 或 `zh-CN` 切换筛选、按钮、空态、图例、日期和辅助技术名称，文件名不翻译。对照入口加 `&lang=zh`。导航和搜索暂不开放。

三端在 360 px 模拟触控下检查默认展开、预选、初始筛选、单选替换和高亮；跨年热力图隐藏月份，方格 16 px、间距 2 px。倒序输入 2025-01-02（8 次）、2024-12-30（先 6 后 1 次）和无效的 2 月 30 日，得到连续 4 格、2024–2025 年共 9 次，避免把总数记到最后一年。Mac VoiceOver 字幕可见 `src, collapsed` 和闰日的中文次数、日期及行列。减动模式原先仍有 120 ms 提示移动，已补三端回归断言，普通模式不变。
