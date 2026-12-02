<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		stickyFooter: "Sticky Footer",
		close: "Close",
		thisDialogHasAStickyFooter:
			"This dialog has a sticky footer that stays visible while the content scrolls.",
		loremIpsumDolorSitAmetConsectetur:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Dialog.Root>
	<Dialog.Trigger class={buttonVariants({ variant: "outline" })}>{copy.stickyFooter}</Dialog.Trigger
	>
	<Dialog.Content
		closeLabel={copy.close}
		class="grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden"
	>
		<Dialog.Header>
			<Dialog.Title>{copy.stickyFooter}</Dialog.Title>
			<Dialog.Description>
				{copy.thisDialogHasAStickyFooter}
			</Dialog.Description>
		</Dialog.Header>
		<div class="max-h-[50dvh] overflow-y-auto overscroll-contain pe-2">
			{#each { length: 10 } as _, i (i)}
				<p class="mb-4 leading-normal">
					{copy.loremIpsumDolorSitAmetConsectetur}
				</p>
			{/each}
		</div>
		<Dialog.Footer>
			<Dialog.Close class={buttonVariants({ variant: "outline", shape: "pill" })}
				>{copy.close}</Dialog.Close
			>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
