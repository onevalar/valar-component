<script lang="ts">
	import { toast } from "svelte-sonner";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		eventHasBeenCreated = "Event has been created",
		defaultLabel = "Default",
		successLabel = "Success",
		beAtTheArea10 = "Be at the area 10 minutes before the event time",
		info = "Info",
		eventStartTimeCannotBe = "Event start time cannot be earlier than 8am",
		warning = "Warning",
		eventHasNotBeenCreated = "Event has not been created",
		errorLabel = "Error",
		event = "Event",
		loadingLabel = "Loading...",
		promise = "Promise",
		created = "{name} has been created",
	} = $props();
</script>

<div class="flex flex-wrap gap-2">
	<Button variant="outline" onclick={() => toast(eventHasBeenCreated)}>{defaultLabel}</Button>
	<Button variant="outline" onclick={() => toast.success(eventHasBeenCreated)}
		>{successLabel}</Button
	>
	<Button variant="outline" onclick={() => toast.info(beAtTheArea10)}>
		{info}
	</Button>
	<Button variant="outline" onclick={() => toast.warning(eventStartTimeCannotBe)}>
		{warning}
	</Button>
	<Button variant="outline" onclick={() => toast.error(eventHasNotBeenCreated)}>{errorLabel}</Button
	>
	<Button
		variant="outline"
		onclick={() => {
			toast.promise<{ name: string }>(
				() => new Promise((resolve) => setTimeout(() => resolve({ name: event }), 2000)),
				{
					loading: loadingLabel,
					success: (data) => created.replace("{name}", () => data.name),
					error: errorLabel,
				}
			);
		}}
	>
		{promise}
	</Button>
</div>
