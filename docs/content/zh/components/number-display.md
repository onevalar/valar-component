---
title: 数字展示
description: 在统计卡中展示只读整数。
component: true
links:
  source: https://github.com/onevalar/valar-component/tree/main/docs/src/lib/registry/ui/number-display
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="number-display-demo">

<div></div>

</ComponentPreview>

默认即时更新，开启 `rolling` 后仅变化的数字滚动，系统减动时即时显示。首次显示不通知，连续变化只在最终读数稳定后调用一次 `onComplete`。用 `locale` 指定分组格式，`pad` 指定最少位数（1 至 21）。小数取最近整数，非有限值显示 0。

<PMAddComp name="number-display" />

```svelte
<script lang="ts">
  import { NumberDisplay } from "$lib/components/ui/number-display/index.js";
</script>

<NumberDisplay value={1000} locale="en-US" />
```
