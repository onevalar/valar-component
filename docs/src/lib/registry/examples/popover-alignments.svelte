<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		alignedTo = "Aligned to",
		startLabel = "start",
		centerLabel = "center",
		endLabel = "end",
	} = $props();

	const alignments = ["start", "center", "end"] as const;
	const labels = $derived({ start: startLabel, center: centerLabel, end: endLabel });
</script>

<div class="flex gap-6">
	{#each alignments as align (align)}
		<Popover.Root>
			<Popover.Trigger
				class={buttonVariants({ variant: "outline", size: "sm", class: "capitalize" })}
			>
				{labels[align]}
			</Popover.Trigger>
			<Popover.Content {align} class="w-40">{alignedTo} {labels[align]}</Popover.Content>
		</Popover.Root>
	{/each}
</div>
