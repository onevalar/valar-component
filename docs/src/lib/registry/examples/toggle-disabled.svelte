<script lang="ts">
	import { Toggle } from "$lib/registry/ui/toggle/index.js";

	let {
		toggleDisabled = "Toggle disabled",
		disabled = "Disabled",
		toggleDisabledOutline = "Toggle disabled outline",
	} = $props();
</script>

<div class="flex flex-wrap items-center gap-2">
	<Toggle aria-label={toggleDisabled} disabled>{disabled}</Toggle>
	<Toggle variant="outline" aria-label={toggleDisabledOutline} disabled>{disabled}</Toggle>
</div>
