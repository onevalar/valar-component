---
title: Number Display
description: Show a read-only integer in a statistics card.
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

Updates are instant by default. Enable `rolling` to animate changed digits unless reduced motion is requested. `onComplete` fires once for the latest settled display, never on mount. Set `locale` for grouping and `pad` for minimum integer digits (1–21). Values round to the nearest integer; non-finite values display zero.

<PMAddComp name="number-display" />

```svelte
<script lang="ts">
  import { NumberDisplay } from "$lib/components/ui/number-display/index.js";
</script>

<NumberDisplay value={1000} locale="en-US" />
```
