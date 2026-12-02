<script lang="ts">
	import CircleFadingPlusIcon from "@lucide/svelte/icons/circle-fading-plus";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		shareProject: "Share Project",
		shareThisProject: "Share this project?",
		anyoneWithTheLinkWillBe: "Anyone with the link will be able to view and edit this project.",
		cancel: "Cancel",
		share: "Share",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}
		>{copy.shareProject}</AlertDialog.Trigger
	>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Media>
				<CircleFadingPlusIcon />
			</AlertDialog.Media>
			<AlertDialog.Title>{copy.shareThisProject}</AlertDialog.Title>
			<AlertDialog.Description>
				{copy.anyoneWithTheLinkWillBe}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel>{copy.cancel}</AlertDialog.Cancel>
			<AlertDialog.Action onclick={() => (open = false)}>{copy.share}</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
