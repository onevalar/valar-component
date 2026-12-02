<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		width = "Width",
		height = "Height",
		dimensions = "Dimensions",
		openPopover = "Open Popover",
		setTheDimensionsForTheLayer = "Set the dimensions for the layer.",
	} = $props();
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })}>{openPopover}</Popover.Trigger>
	<Popover.Content class="w-64" align="start">
		<Popover.Header>
			<Popover.Title>{dimensions}</Popover.Title>
			<Popover.Description>{setTheDimensionsForTheLayer}</Popover.Description>
		</Popover.Header>
		<Field.Group class="gap-4">
			<Field.Field orientation="horizontal">
				<Field.Label for="width" class="w-1/2">{width}</Field.Label>
				<Input id="width" value="100%" />
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Field.Label for="height" class="w-1/2">{height}</Field.Label>
				<Input id="height" value="25px" />
			</Field.Field>
		</Field.Group>
	</Popover.Content>
</Popover.Root>
