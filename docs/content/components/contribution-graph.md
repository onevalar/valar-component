---
title: Contribution Graph
description: Browse daily contributions by week and select a date.
component: true
links:
  source: https://github.com/onevalar/valar-component/tree/main/docs/src/lib/registry/ui/contribution-graph
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
  import PMAddComp from "$lib/components/pm-add-comp.svelte";
</script>

<ComponentPreview name="contribution-graph-candidate">

<div></div>

</ComponentPreview>

Missing UTC dates count as zero. Move by day with Up and Down or by week with Left and Right. Press Enter or Space to select.

Set `level` from 0 to 4 for intensity and `count` for the total on each date. The last entry wins for duplicate dates. Set `locale="zh"` for Chinese dates and labels.

<PMAddComp name="contribution-graph" />

```svelte
<script lang="ts">
  import { ContributionGraph } from "$lib/components/ui/contribution-graph/index.js";
  let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
  <ContributionGraph
    data={[
      { date: "2024-02-28", count: 3, level: 2 },
      { date: "2024-03-31", count: 8, level: 4 },
    ]}
    onSelect={(value) => (result = value.date)}
  /><output>{result}</output>
</div>
```
