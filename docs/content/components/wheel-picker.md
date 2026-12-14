---
title: Wheel Picker
description: Pick one available time after scrolling stops.
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

<ComponentPreview name="wheel-picker-demo">

<div></div>

</ComponentPreview>

Candidate pending physical device tests. Run `node packages/cli/dist/index.mjs add wheel-picker -c <project>` against the local registry. Private package paths: `@valar/svelte-ui/wheel-picker`, `@valar/react-ui/wheel-picker`, `@valar/vue-ui/wheel-picker`.

Supply a unique string `value`, `label` and optional `disabled` per option. The first available option is the fallback. Home and End skip unavailable times. `name` submits the selected value. Use Svelte `bind:value`, React `value` with `onValueCommit`, or Vue `v-model` with `@value-commit`. The counter increments only when the settled selection changes.
