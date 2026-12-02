<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";

	let {
		width = "Width",
		height = "Height",
		dimensions = "Dimensions",
		maxWidth = "Max. width",
		maxHeight = "Max. height",
		openPopover = "Open popover",
		setTheDimensionsForTheLayer = "Set the dimensions for the layer.",
	} = $props();
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })}>{openPopover}</Popover.Trigger>
	<Popover.Content class="w-80">
		<div class="grid gap-4">
			<div class="space-y-2">
				<h4 class="leading-none font-medium">{dimensions}</h4>
				<p class="text-sm text-muted-foreground">{setTheDimensionsForTheLayer}</p>
			</div>
			<div class="grid gap-2">
				<div class="grid grid-cols-3 items-center gap-4">
					<Label for="width">{width}</Label>
					<Input id="width" value="100%" class="col-span-2 h-8" />
				</div>
				<div class="grid grid-cols-3 items-center gap-4">
					<Label for="maxWidth">{maxWidth}</Label>
					<Input id="maxWidth" value="300px" class="col-span-2 h-8" />
				</div>
				<div class="grid grid-cols-3 items-center gap-4">
					<Label for="height">{height}</Label>
					<Input id="height" value="25px" class="col-span-2 h-8" />
				</div>
				<div class="grid grid-cols-3 items-center gap-4">
					<Label for="maxHeight">{maxHeight}</Label>
					<Input id="maxHeight" value="none" class="col-span-2 h-8" />
				</div>
			</div>
		</div>
	</Popover.Content>
</Popover.Root>
