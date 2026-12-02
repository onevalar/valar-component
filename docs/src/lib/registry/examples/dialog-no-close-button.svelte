<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		noCloseButton: "No Close Button",
		close: "Close",
		thisDialogDoesnTHaveA: "This dialog doesn't have a close button in the top-right corner.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Dialog.Root>
	<Dialog.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.noCloseButton}</Dialog.Trigger
	>
	<Dialog.Content closeLabel={copy.close} showCloseButton={false}>
		<Dialog.Header>
			<Dialog.Title>{copy.noCloseButton}</Dialog.Title>
			<Dialog.Description>
				{copy.thisDialogDoesnTHaveA}
			</Dialog.Description>
		</Dialog.Header>
	</Dialog.Content>
</Dialog.Root>
