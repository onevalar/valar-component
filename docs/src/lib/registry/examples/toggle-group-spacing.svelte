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

<ToggleGroup.Root type="single" size="sm" value="top" variant="outline" spacing={2}>
	{#each sides as side (side)}
		<ToggleGroup.Item value={side} aria-label="{toggle} {sideLabels[side]}" class="capitalize">
			{sideLabels[side]}
		</ToggleGroup.Item>
	{/each}
</ToggleGroup.Root>
