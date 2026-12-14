---
title: Autocomplete
description: Choose a suggested tag or keep your own text.
component: true
---

<script>
  import ComponentPreview from "$lib/components/component-preview.svelte";
</script>

<ComponentPreview name="autocomplete-demo">

<div></div>

</ComponentPreview>

Candidate. Run `node packages/cli/dist/index.mjs add autocomplete -c <project>` against the local registry. Use `@valar/svelte-ui/autocomplete`, `@valar/react-ui/autocomplete` or `@valar/vue-ui/autocomplete` with the corresponding private package.

Give each option a unique `label` and optional `disabled`. Use `bind:value`, React `value` and `onValueChange`, or Vue `v-model`. `name` submits the text. Arrow keys skip unavailable labels. Enter accepts a highlighted suggestion outside composition. Escape closes the list without changing the text. Use Combobox for closed choices.
