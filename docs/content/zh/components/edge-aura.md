---
title: Edge Aura 边缘流光
description: 贴合视口或局部容器边缘的有机呼吸流光效果，基于零依赖 Canvas 2D 弹簧物理引擎，支持浅深主题与减弱动态降级。
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="edge-aura-demo"><div></div></ComponentPreview>

## 安装

<PMAddComp name="edge-aura" />

## 使用说明与能力合同

在 Playground 中可以切换容器和视口，试用点按、输入与保存脉冲。选择「自定义 · 主题色标」可用四个主题色组成循环色带。「复制用法」会把色标转为当前画布的 RGB 值，切换明暗后可以再次复制。

底层由零依赖、框架无关的 Canvas 2D 物理引擎（`takuyajodai/edge-aura` v0.6.0，MIT 许可）驱动，已同步提供 **Svelte、React、Vue** 三框架实现：

- **双挂载模式（`mode`）**：默认 `"container"` 自动贴合父容器圆角边缘并随容器尺寸变化自适应；传入 `"viewport"` 可切换为全屏视口边缘流光。
- **默认色板（`palette`）**：默认 `"valar"`（品牌蓝与冷中性色循环）；同时保留 `"opal"`、`"aurora"`、`"sunset"`、`"ocean"`、`"sakura"`、`"ember"`、`"ultraviolet"` 及自定义色标数组，切换时平滑过渡。
- **状态与反馈**：支持 `state`（`"idle"` / `"typing"`）、`savedAt` 保存脉冲、`active` 启停冻结，以及通过实例方法 `kindle(x, y)` 从点击位置点亮波纹。
- **无障碍与性能保护**：默认 `aria-hidden` 且完全点击穿透；自动在后台标签页暂停、静止时降帧省电，并在系统开启“减弱动态效果”时退化为静态微光。
