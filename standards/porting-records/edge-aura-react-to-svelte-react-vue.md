# Edge Aura（takuyajodai/edge-aura v0.6.0 → Valar Svelte / React / Vue）

## 1. 基本信息与范围

- 规范：[Valar 跨框架组件转换规范 1.0](../COMPONENT_PORTING.md)。日期：2026-12-17。状态：**本地源码、三端类型检查与单元测试通过；真实浏览器 Canvas 渲染帧与独立消费安装待补**。
- 来源：`https://github.com/takuyajodai/edge-aura`（v0.6.0，MIT License，Copyright (c) 2026 Takuya Jodai）。已在三端目标目录保留原 `LICENSE.md`。
- 目标落地：
  - Svelte：`docs/src/lib/registry/ui/edge-aura/` + `docs/src/lib/registry/examples/edge-aura-demo.svelte` + 中英文文档与分类入口（`charts` 与 `texture-fill` 并列）
  - React：`packages/react-ui/src/edge-aura.tsx` + `packages/react-ui/src/edge-aura-core/`
  - Vue：`packages/vue-ui/src/ui/edge-aura/`
  - Paper 设计系统：`valar design` 独立可复用组件 `EdgeAura` 并摆入 `06 Data Visualization` 浅色/深色画板。

## 2. 能力对照与 Valar 有意适配

| 能力 | 来源（edge-aura v0.6.0） | Valar 三端实现 | 差异与依据 |
| --- | --- | --- | --- |
| 核心物理引擎 | 零依赖 Canvas 2D 弹簧引擎（`engine.ts`） | 三端共享同一套零依赖引擎与 `mountAuraController` 生命周期控制器 | 保持三端渲染与弹簧物理完全一致，不引入 React 运行时到 Svelte/Vue |
| 挂载范围 | 仅 `position: fixed` 全屏视口 | 新增 `mode?: "container" \| "viewport"`，默认 `"container"`（支持 `ResizeObserver` 贴合父容器圆角边缘） | 适配 AI 对话框、局部卡片与文档预览，避免遮挡整个视口 |
| 默认色板 | `opal`（多色炫彩） | 新增克制的 `valar` 默认色板（品牌蓝与冷中性色循环），保留全部 7 套原色板及自定义 stops | 贴合 Valar / Linear 克制视觉体系 |
| 状态与脉冲 | `state` (`idle`/`typing`)、`savedAt`、`active`、`quiescentFps`、`kindle(x, y)`、`eventPrefix` | 三端完整保留并响应式同步 | 与原库行为一致 |
| 无障碍与省电 | `aria-hidden`、`pointer-events: none`、后台暂停、`prefers-reduced-motion` 静态帧 | 完整保留 | 不干扰交互与读屏 |

## 3. 验收与证据

- Svelte 单元测试：`cd docs && ./node_modules/.bin/vitest run tests/edge-aura.test.ts` → **3/3 passed**（验证 `valar` 首尾闭环色板、默认容器模式 `aria-hidden`/`pointer-events-none`/`absolute`、`viewport` 模式与 `kindle` 调用）。
- React 类型检查：`cd packages/react-ui && ../../node_modules/.bin/tsc --noEmit` → **0 errors**。
- Vue 类型检查：`cd packages/vue-ui && ./node_modules/.bin/vue-tsc --noEmit` → **0 errors**。
- Svelte 全站检查：`cd docs && ./node_modules/.bin/svelte-check --tsconfig ./tsconfig.json` → **0 errors, 0 warnings**。
- 待补项：真实浏览器（含浅深主题、真机 `prefers-reduced-motion`、容器缩放动态帧）与独立 tarball/CLI 安装验证。
