---
title: 自动补全
description: 可以从建议中选择标签，也可以保留自己输入的文字。
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

<ComponentPreview name="autocomplete-demo">

<div></div>

</ComponentPreview>

候选组件。本地注册表启动后运行 `node packages/cli/dist/index.mjs add autocomplete -c <项目目录>`。私有包入口为 `@valar/svelte-ui/autocomplete`、`@valar/react-ui/autocomplete` 或 `@valar/vue-ui/autocomplete`。

每项提供唯一的 `label`，不可选时设置 `disabled`。Svelte 用 `bind:value`，React 用 `value` 和 `onValueChange`，Vue 用 `v-model`。`name` 用于提交文字。方向键跳过禁用项，回车采用高亮建议，中文组字时不接管回车。Esc 收起列表并保留原文。只能从列表选时用组合框。
