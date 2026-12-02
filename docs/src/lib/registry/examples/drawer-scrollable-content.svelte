<script lang="ts">
	import * as Drawer from "$lib/registry/ui/drawer/index.js";
	import { Button, buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		scrollableContent: "Scrollable Content",
		moveGoal: "Move Goal",
		setYourDailyActivityGoal: "Set your daily activity goal.",
		loremIpsumDolorSitAmetConsectetur:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
		submit: "Submit",
		cancel: "Cancel",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Drawer.Root direction="right">
	<Drawer.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.scrollableContent}</Drawer.Trigger
	>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>{copy.moveGoal}</Drawer.Title>
			<Drawer.Description>{copy.setYourDailyActivityGoal}</Drawer.Description>
		</Drawer.Header>
		<div class="no-scrollbar overflow-y-auto px-4">
			{#each { length: 10 } as _, i (i)}
				<p class="mb-4 leading-normal">
					{copy.loremIpsumDolorSitAmetConsectetur}
				</p>
			{/each}
		</div>
		<Drawer.Footer>
			<Button>{copy.submit}</Button>
			<Drawer.Close class={buttonVariants({ variant: "outline" })}>{copy.cancel}</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
