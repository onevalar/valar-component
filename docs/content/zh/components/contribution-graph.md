---
title: 贡献热力图
description: 按周展示每日贡献次数，选择日期查看记录。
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

按 UTC 日期补齐缺失日，计数为零。上下键换日，左右键换周，回车或空格选择。

用 `level` 指定颜色深浅（0 到 4），`count` 指定次数。日期重复时取最后一条。设置 `locale="zh"` 显示中文日期和图例。

<PMAddComp name="contribution-graph" />

```svelte
<script lang="ts">
  import { ContributionGraph } from "$lib/components/ui/contribution-graph/index.js";
  let result = $state("");
</script>

<div class="w-full max-w-sm text-sm">
  <ContributionGraph
    locale="zh"
    data={[
      { date: "2024-02-28", count: 3, level: 2 },
      { date: "2024-03-31", count: 8, level: 4 },
    ]}
    onSelect={(value) => (result = value.date)}
  /><output>{result}</output>
</div>
```
