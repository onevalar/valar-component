<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		nonModal: "Non Modal",
		nonModalDrawer: "Non Modal Drawer",
		close: "Close",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Drawer.Root modal={false} direction="right">
	<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>{copy.nonModal}</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{copy.nonModalDrawer}</Drawer.Title>
		</Drawer.Header>
		<div class="flex-1 p-4">
			<div class="size-full rounded-2xl bg-muted"></div>
		</div>
		<Drawer.Footer>
			<Drawer.Close class={buttonVariants()}>{copy.close}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
