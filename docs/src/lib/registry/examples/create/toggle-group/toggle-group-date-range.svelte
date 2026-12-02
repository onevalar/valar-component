<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("today");
</script>

<Example title="Date Range">
	<ToggleGroup.Root type="single" bind:value variant="outline" size="sm" spacing={2}>
		<ToggleGroup.Item value="today" aria-label={previewCopy("Today", "今天")}
			>{previewCopy("Today", "今天")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="week" aria-label={previewCopy("This Week", "本周")}
			>{previewCopy("This Week", "本周")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="month" aria-label={previewCopy("This Month", "本月")}
			>{previewCopy("This Month", "本月")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="year" aria-label={previewCopy("This Year", "今年")}
			>{previewCopy("This Year", "今年")}</ToggleGroup.Item
		>
	</ToggleGroup.Root>
</Example>
