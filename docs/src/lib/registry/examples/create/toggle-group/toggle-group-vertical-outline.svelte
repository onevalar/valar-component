<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("all");
</script>

<Example title="Vertical Outline">
	<ToggleGroup.Root variant="outline" type="single" bind:value orientation="vertical" size="sm">
		<ToggleGroup.Item value="all" aria-label={previewCopy("Toggle all", "切换全部")}
			>{previewCopy("All", "全部")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="active" aria-label={previewCopy("Toggle active", "切换活跃")}
			>{previewCopy("Active", "活跃")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="completed" aria-label={previewCopy("Toggle completed", "切换已完成")}
			>{previewCopy("Completed", "已完成")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="archived" aria-label={previewCopy("Toggle archived", "切换已归档")}
			>{previewCopy("Archived", "已归档")}</ToggleGroup.Item
		>
	</ToggleGroup.Root>
</Example>
