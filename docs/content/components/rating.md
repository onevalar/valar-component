---
title: Rating
description: Collect a whole-star score in a feedback form.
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

Hover previews without changing the form. Click the selected star again or press 0 to clear. Number keys, arrows, Home and End select a score. Set `label` for the group and `max` for the scale (default 5). Reset restores the initial score. `readOnly` submits the score; `disabled` excludes it.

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
