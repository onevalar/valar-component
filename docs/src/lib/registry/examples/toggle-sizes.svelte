<script lang="ts">
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let {
		toggleSmall = "Toggle small",
		small = "Small",
		toggleDefault = "Toggle default",
		defaultLabel = "Default",
		toggleLarge = "Toggle large",
		large = "Large",
	} = $props();
</script>

<div class="flex flex-wrap items-center gap-2">
	<Toggle variant="outline" aria-label={toggleSmall} size="sm">{small}</Toggle>
	<Toggle variant="outline" aria-label={toggleDefault} size="default">{defaultLabel}</Toggle>
	<Toggle variant="outline" aria-label={toggleLarge} size="lg">{large}</Toggle>
</div>
