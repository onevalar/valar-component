<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		eventHasBeenCreated = "Event has been created",
		topLeft = "Top Left",
		topCenter = "Top Center",
		topRight = "Top Right",
		bottomLeft = "Bottom Left",
		bottomCenter = "Bottom Center",
		bottomRight = "Bottom Right",
	} = $props();

	const positions = $derived([
		{ label: topLeft, value: "top-left" },
		{ label: topCenter, value: "top-center" },
		{ label: topRight, value: "top-right" },
		{ label: bottomLeft, value: "bottom-left" },
		{ label: bottomCenter, value: "bottom-center" },
		{ label: bottomRight, value: "bottom-right" },
	] as const);
</script>

<div class="flex flex-wrap justify-center gap-2">
	{#each positions as position (position.value)}
		<Button
			variant="outline"
			onclick={() => toast(eventHasBeenCreated, { position: position.value })}
		>
			{position.label}
		</Button>
	{/each}
</div>
