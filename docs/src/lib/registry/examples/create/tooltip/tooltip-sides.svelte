<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { sideLabel } from "../overlay-copy.js";
</script>

<Example title="Sides">
	<div class="flex flex-wrap gap-2">
		{#each ["top", "right", "bottom", "left"] as const as side (side)}
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="w-fit capitalize" {...props}>{sideLabel(side)}</Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content {side}>
					<p>{previewCopy("Add to library", "添加到收藏库")}</p>
				</Tooltip.Content>
			</Tooltip.Root>
		{/each}
	</div>
</Example>
