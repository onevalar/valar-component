<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openLeftDrawer: "Open Left Drawer",
		moveGoal: "Move Goal",
		setYourDailyActivityGoal: "Set your daily activity goal.",
		close: "Close",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Drawer.Root direction="left">
	<Drawer.Trigger class={buttonVariants({ variant: "secondary" })}
		>{copy.openLeftDrawer}</Drawer.Trigger
	>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{copy.moveGoal}</Drawer.Title>
			<Drawer.Description>{copy.setYourDailyActivityGoal}</Drawer.Description>
		</Drawer.Header>
		<div class="flex-1 p-4">
			<div class="size-full rounded-2xl bg-muted"></div>
		</div>
		<Drawer.Footer>
			<Drawer.Close class={buttonVariants()}>{copy.close}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
