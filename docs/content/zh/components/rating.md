---
title: 评分
description: 在反馈表单中选择整数星级。
component: true
links:
  source: https://github.com/onevalar/valar-component/tree/main/docs/src/lib/registry/ui/rating
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="rating-demo">

<div></div>

</ComponentPreview>

悬停只预览，再点选中星或按 0 清零。数字、方向键、Home 和 End 可选分。用 `label` 指定名称，`max` 指定满分（默认 5）。重置恢复初始分。`readOnly` 保留提交值，`disabled` 不参与提交。

<PMAddComp name="rating" />

```svelte
<script lang="ts">
  import { Rating } from "$lib/components/ui/rating/index.js";
  let score = $state(3);
</script>

<form>
  <Rating name="score" bind:value={score} />
  <button type="reset">Reset</button>
</form>
```
