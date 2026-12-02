<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		eventHasBeenCreated = "Event has been created",
		sundayDecember032023At = "Sunday, December 03, 2023 at 9:00 AM",
		undo = "Undo",
		showToast = "Show Toast",
	} = $props();
</script>

<Button
	variant="outline"
	onclick={() =>
		toast(eventHasBeenCreated, {
			description: sundayDecember032023At,
			action: {
				label: undo,
				onClick: () => console.info(undo),
			},
		})}
>
	{showToast}
</Button>
