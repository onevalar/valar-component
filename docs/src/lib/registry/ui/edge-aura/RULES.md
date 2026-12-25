# Edge Aura 设计规范

- 默认使用 `mode="container"` 贴合父容器边缘（父容器需设 `position: relative`）；需要铺满整个浏览器窗口时显式传入 `mode="viewport"`。
- 默认采用克制的 `palette="valar"`（品牌蓝与冷中性色循环），与 Valar 的极简表面协调；需要氛围区分时可切换 `opal`、`aurora`、`ocean`、`sunset`、`sakura`、`ember`、`ultraviolet` 或传入自定义色标数组。
- 属于纯装饰与氛围状态反馈，不替代文字提示或无障碍播报；开启系统“减弱动态效果”时自动降级为静态微光帧。
- 来源：`takuyajodai/edge-aura` v0.6.0（MIT License），保留同目录 `LICENSE.md`。
