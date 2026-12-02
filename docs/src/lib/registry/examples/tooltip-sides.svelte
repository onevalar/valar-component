<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		addToLibrary = "Add to library",
		leftLabel = "left",
		rightLabel = "right",
		topLabel = "top",
		bottomLabel = "bottom",
	} = $props();

	const sides = ["left", "top", "bottom", "right"] as const;
	const sideLabels = $derived({
		left: leftLabel,
		right: rightLabel,
		top: topLabel,
		bottom: bottomLabel,
	});
</script>

<div class="flex flex-wrap gap-2">
	{#each sides as side (side)}
		<Tooltip.Root>
			<Tooltip.Trigger class={buttonVariants({ variant: "outline", class: "w-fit capitalize" })}>
				{sideLabels[side]}
			</Tooltip.Trigger>
			<Tooltip.Content {side}>
				<p>{addToLibrary}</p>
			</Tooltip.Content>
		</Tooltip.Root>
	{/each}
</div>
