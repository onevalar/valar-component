<script lang="ts">
	import * as Kbd from "$lib/registry/ui/kbd/index.js";

	let {
		press = "Press",
		shiftAndTab = "Shift and Tab",
		toMoveToThePreviousControl = "to move to the previous control.",
	} = $props();
</script>

<div class="flex flex-col items-center gap-4">
	<p class="text-sm text-muted-foreground">
		{press}
		<Kbd.Group aria-label={shiftAndTab}>
			<Kbd.Root>⇧</Kbd.Root>
			<Kbd.Root>Tab</Kbd.Root>
		</Kbd.Group>
		{toMoveToThePreviousControl}
	</p>
</div>
