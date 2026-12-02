<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		eventHasBeenCreated = "Event has been created",
		mondayJanuary3rdAt6 = "Monday, January 3rd at 6:00pm",
		showToast = "Show Toast",
	} = $props();
</script>

<Button
	onclick={() =>
		toast(eventHasBeenCreated, {
			description: mondayJanuary3rdAt6,
		})}
	variant="outline"
	class="w-fit"
>
	{showToast}
</Button>
