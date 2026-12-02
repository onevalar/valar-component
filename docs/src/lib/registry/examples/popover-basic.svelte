<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		dimensions = "Dimensions",
		openPopover = "Open Popover",
		setTheDimensionsForTheLayer = "Set the dimensions for the layer.",
	} = $props();
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "outline", class: "w-fit" })}
		>{openPopover}</Popover.Trigger
	>
	<Popover.Content align="start">
		<Popover.Header>
			<Popover.Title>{dimensions}</Popover.Title>
			<Popover.Description>{setTheDimensionsForTheLayer}</Popover.Description>
		</Popover.Header>
	</Popover.Content>
</Popover.Root>
