<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openSnapDrawer: "Open Snap Drawer",
		snapPoints: "Snap points",
		dragTheDrawerToSnapBetween:
			"Drag the drawer to snap between a compact peek and a near full-height view.",
		close: "Close",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const SNAP_POINTS = ["496px", 1];

	let snapPoint = $state<string | number | null>(SNAP_POINTS[0]);
</script>

<Drawer.Root snapPoints={SNAP_POINTS} bind:activeSnapPoint={snapPoint}>
	<Drawer.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.openSnapDrawer}</Drawer.Trigger
	>
	<Drawer.Content class="h-full data-[vaul-drawer-direction=bottom]:max-h-[97%]">
		<Drawer.Header>
			<Drawer.Title>{copy.snapPoints}</Drawer.Title>
			<Drawer.Description>
				{copy.dragTheDrawerToSnapBetween}
			</Drawer.Description>
		</Drawer.Header>
		<div class="p-4">
			<div class="h-80 w-full rounded-2xl bg-muted"></div>
		</div>
		<Drawer.Footer>
			<Drawer.Close class={buttonVariants()}>{copy.close}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
