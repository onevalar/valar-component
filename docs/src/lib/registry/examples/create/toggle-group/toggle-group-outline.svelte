<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("all");
</script>

<Example title="Outline">
	<ToggleGroup.Root variant="outline" type="single" bind:value>
		<ToggleGroup.Item value="all" aria-label={previewCopy("Toggle all", "切换全部")}
			>{previewCopy("All", "全部")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="missed" aria-label={previewCopy("Toggle missed", "切换未接")}
			>{previewCopy("Missed", "未接")}</ToggleGroup.Item
		>
	</ToggleGroup.Root>
</Example>
