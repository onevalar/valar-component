<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";

	let {
		toggleAll = "Toggle all",
		all = "All",
		toggleMissed = "Toggle missed",
		missed = "Missed",
	} = $props();
</script>

<ToggleGroup.Root variant="outline" type="single" value="all">
	<ToggleGroup.Item value="all" aria-label={toggleAll}>{all}</ToggleGroup.Item>
	<ToggleGroup.Item value="missed" aria-label={toggleMissed}>{missed}</ToggleGroup.Item>
</ToggleGroup.Root>
