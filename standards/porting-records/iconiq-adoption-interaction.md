# Iconiq 交互组合 · 部分验收

依据 COMPONENT_PORTING 1.0、LABS 1.0。来源 `labs/iconiq/original/registry/{下表名称}.tsx`，236a851dd5ebb4c3a079d81c4646e19ab57d7574，MIT Edwin Vakayil（原目录 LICENSE）。沿用 Labs 独立对照页，不复制原版 React 19.2.7、Motion 或依赖。目标为 Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 setup 的独立消费示例，不新增公开 API。

| 来源 | 目标与验收操作 |
|---|---|
| flux-button | 保存、忙碌防重、完成后复位 |
| theme-toggle | 只切换本卡片，不写站点偏好 |
| checkbox-group | 展开、收起保留选择与计数 |
| command-palette | 本地搜索、空结果、键盘选择和退出，无全局快捷键或历史存储 |
| ai-input | 模式切换、拒绝空白、Enter 提交、换行与输入法保护，仅本地回显 |
| thinking-indicator | 阶段轮换、停止和重新开始 |

不迁移外观、弹簧、远程搜索、模型服务或附件上传。预期 320px 无横向溢出，减动保留文字，卸载清理计时器。

## 入口与实测（2026-12-14）

双语 `installation/interaction-examples` 的 FrameworkUsage 读取 `<名称>-01`。Svelte 从 `docs/src/lib/registry/examples` 加载；React/Vue 从 `apps/{react,vue}-preview/src/examples` 加载，使用既有 `-01` 组合语言参数。复制后 React/Vue 传 chinese，Svelte 读取文档 lang。仅组合 Button、Checkbox、Command 和 Textarea，不注册新控件。原版对照仍在 `labs/iconiq`，本批未安装或运行独立原版依赖，不主张等价转换。

- Node 24、pnpm 12，React/Vue preview 的 check 通过。两份 Markdown 经 docs 的 Svelte 预处理和 compile 通过。复测可运行 `pnpm --filter @valar/react-preview dev`（5213）、Vue 同名脚本（5214），查询 `?example=command-palette-01&lang=zh&theme=dark`。Svelte 在 docs Vite 5186 临时同页挂载六个真实入口。
- Chromium 159、320px、减少动态效果：三端页面宽度均为 320px。Enter 保存后显示 Saved；局部主题卡背景从白色切到 oklch(0.182 0.004 272)；展开后 Space 选第四项，收起仍为 2/4；搜索 Proj 后回车显示 Projects；切换 Summary、输入 hello、Shift+Enter 后 Enter 回显 Summary · hello；停止后显示 Restart。React/Vue 另测中文无结果、Esc 焦点返回搜索按钮。Svelte 明暗截图已复核，减动时圆点 animation-name 为 none。
- 保存每 900ms 更新阶段，思考每 1800ms 换文案。分别记录这两类计时器的注册、到期与撤销，保存中同时卸载两个示例，三端活动数均从 2 变为 0。
- 未验收：整站集成后的复制粘贴、真实中文输入法、其他浏览器、原版并排对照及全站构建。总索引和构建由主线程统一处理。
