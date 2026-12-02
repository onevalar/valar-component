<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	let value = $state("top");
</script>

<Example title="Vertical With Spacing">
	<ToggleGroup.Root
		size="sm"
		type="single"
		bind:value
		variant="outline"
		orientation="vertical"
		spacing={1}
	>
		<ToggleGroup.Item value="top" aria-label={previewCopy("Toggle top", "切换顶部")}
			>{previewCopy("Top", "顶部")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="bottom" aria-label={previewCopy("Toggle bottom", "切换底部")}
			>{previewCopy("Bottom", "底部")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="left" aria-label={previewCopy("Toggle left", "切换左侧")}
			>{previewCopy("Left", "左侧")}</ToggleGroup.Item
		>
		<ToggleGroup.Item value="right" aria-label={previewCopy("Toggle right", "切换右侧")}
			>{previewCopy("Right", "右侧")}</ToggleGroup.Item
		>
	</ToggleGroup.Root>
</Example>
