<script lang="ts">
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";

	let {
		hoverCard = "Hover Card",
		placement = "This hover card appears on the {side} side of the trigger.",
		leftLabel = "left",
		topLabel = "top",
		bottomLabel = "bottom",
		rightLabel = "right",
	} = $props();

	const HOVER_CARD_SIDES = ["left", "top", "bottom", "right"] as const;
	const labels = $derived({
		left: leftLabel,
		top: topLabel,
		bottom: bottomLabel,
		right: rightLabel,
	});
</script>

<div class="flex flex-wrap justify-center gap-2">
	{#each HOVER_CARD_SIDES as side (side)}
		<HoverCard.Root openDelay={100} closeDelay={100}>
			<HoverCard.Trigger class={cn(buttonVariants({ variant: "outline" }), "capitalize")}>
				{labels[side]}
			</HoverCard.Trigger>
			<HoverCard.Content {side}>
				<div class="flex flex-col gap-1">
					<h4 class="font-medium">{hoverCard}</h4>
					<p>{placement.replace("{side}", labels[side])}</p>
				</div>
			</HoverCard.Content>
		</HoverCard.Root>
	{/each}
</div>
