---
title: 滚轮选择
description: 滚动停稳后确认一个可用时间。
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

<ComponentPreview name="wheel-picker-demo">

<div></div>

</ComponentPreview>

候选组件，等待真机验证。本地注册表启动后运行 `node packages/cli/dist/index.mjs add wheel-picker -c <项目目录>`。私有包入口为 `@valar/svelte-ui/wheel-picker`、`@valar/react-ui/wheel-picker` 或 `@valar/vue-ui/wheel-picker`。

每项包含唯一字符串 `value`、显示文字 `label` 和可选的 `disabled`。没有有效初值时显示首个可选时间。Home 和 End 跳过禁用项。`name` 用于提交选中值。Svelte 用 `bind:value`，React 用 `value` 和 `onValueCommit`，Vue 用 `v-model` 和 `@value-commit`。停稳后的时间变化才计数。
