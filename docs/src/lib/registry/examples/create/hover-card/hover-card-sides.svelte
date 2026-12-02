<script lang="ts">
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { sideLabel } from "../overlay-copy.js";

	const HOVER_CARD_SIDES = ["top", "right", "bottom", "left"] as const;
</script>

<Example title="Sides">
	<div class="flex flex-wrap items-center justify-center gap-4">
		{#each HOVER_CARD_SIDES as side (side)}
			<HoverCard.Root openDelay={100} closeDelay={100}>
				<HoverCard.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="capitalize" {...props}>
							{sideLabel(side)}
						</Button>
					{/snippet}
				</HoverCard.Trigger>
				<HoverCard.Content {side}>
					<div class="flex flex-col style-valar:gap-1.5">
						<h4 class="font-medium">{previewCopy("Hover Card", "悬浮卡片")}</h4>
						<p>
							{previewCopy(
								`This hover card appears on the ${side} side of the trigger.`,
								`这张悬浮卡片显示在按钮${sideLabel(side)}。`
							)}
						</p>
					</div>
				</HoverCard.Content>
			</HoverCard.Root>
		{/each}
	</div>
</Example>
