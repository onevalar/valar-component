<script lang="ts">
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";

	let {
		toggle = "Toggle",
		leftLabel = "left",
		rightLabel = "right",
		topLabel = "top",
		bottomLabel = "bottom",
	} = $props();

	const sides = ["top", "bottom", "left", "right"] as const;
	const sideLabels = $derived({
		left: leftLabel,
		right: rightLabel,
		top: topLabel,
		bottom: bottomLabel,
	});
</script>

<div class="flex flex-col gap-4">
	<ToggleGroup.Root type="single" size="sm" value="top" variant="outline">
		{#each sides as side (side)}
			<ToggleGroup.Item value={side} aria-label="{toggle} {sideLabels[side]}" class="capitalize">
				{sideLabels[side]}
			</ToggleGroup.Item>
		{/each}
	</ToggleGroup.Root>
	<ToggleGroup.Root type="single" value="top" variant="outline">
		{#each sides as side (side)}
			<ToggleGroup.Item value={side} aria-label="{toggle} {sideLabels[side]}" class="capitalize">
				{sideLabels[side]}
			</ToggleGroup.Item>
		{/each}
	</ToggleGroup.Root>
</div>
