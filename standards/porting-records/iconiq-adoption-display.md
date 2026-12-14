# Iconiq 展示组合 · 规范 1.0

范围：按 `labs/iconiq/original/registry` 同名 React 源码的使用场景重新组合 Valar 控件。仅示例，无新增组件 API、依赖或分发；来源与许可沿用 [Labs 记录](iconiq-react-to-svelte-react-vue.md)。

状态：组合范围通过以下实测，来源仅部分采用。只在当前实例保存状态，不移植动画、外部图标请求、完整时区目录或来源自定义渲染接口。

## 入口与复验

Svelte 5.57.2 runes、React 19.2.3 hooks、Vue 3.5.45 setup。下表名称加 `-01` 对应 `docs/src/lib/registry/examples`、`apps/{react,vue}-preview/src/examples`。三端 `chinese` 默认 false，中文页传 true。运行 `pnpm --filter docs build:registry`、`pnpm --filter docs build:content` 后以 `amp orb services ensure` 启动文档，打开 `/docs/installation/display-examples` 或加 `/zh` 前缀。FrameworkUsage 切换全页框架，ComponentPreview 与原生预览提供对应源码。没有新增共享包导出或独立安装项。

| 来源 → 示例 | 控件与已验证行为 |
| --- | --- |
| faq-pro | Input + Accordion：无匹配时清空，csv 命中答案，Enter 展开唯一结果 |
| table → sorted-table | Table + Button：2 条一页，末页禁用下一页，Space 改全表排序后首行 Nova 31，回到首页 |
| scroll-progress | Progress：聚焦局部列表，End 到 100%，Home 回 0%，无全局监听 |
| timezone | Button + Intl：上海、伦敦、纽约共享每秒一次更新，Enter 切换 12 小时制 |
| banner | Button：展开详情，关闭后只留恢复操作，恢复后详情收起 |
| favicon-badge | Input + Badge：valar.example 使用本地矢量图，docs.example 回退首字母，清空显示问号 |

Chromium 文档实测：英文深色 360px 减动、中文浅色 1152px 常规，等时钟挂载后执行上述三端交互，36 个组合根节点横向溢出均为 0px。控件间距沿用 gap-2，区块 gap-3，窄屏公告允许换行。双语页各 6 个 Svelte 源码块，切换 React/Vue 各 6 个预览框。切走 Svelte 后主文档一秒定时器从 1 降至 0，切换原生框架会移除旧预览文档；React effect 和 Vue onUnmounted 清理逻辑经源码核对，未单独测同文档卸载。两端原生预览类型检查通过。未测剪贴板写入、真机、原 Labs 并排等价或全站构建；不作 Linear 整体对齐声明。
