<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		closeDraft: "Close draft",
		saveToDrafts: "Save to drafts?",
		saveThisExampleDraftToContinue: "Save this example draft to continue working on it later.",
		discardedTheExampleDraft: "Discarded the example draft.",
		discardDraft: "Discard draft",
		keptEditingTheDraft: "Kept editing the draft.",
		keepEditing: "Keep editing",
		savedTheExampleDraft: "Saved the example draft.",
		saveDraft: "Save draft",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
	let status = $state("");
</script>

<div class="grid justify-items-center gap-3">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline">{copy.closeDraft}</Button>
			{/snippet}
		</AlertDialog.Trigger>
		<AlertDialog.Content appearance="confirmation" focusCancel>
			<AlertDialog.Header>
				<AlertDialog.Title>{copy.saveToDrafts}</AlertDialog.Title>
				<AlertDialog.Description>
					{copy.saveThisExampleDraftToContinue}
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Action
					variant="ghost"
					onclick={() => {
						status = copy.discardedTheExampleDraft;
						open = false;
					}}>{copy.discardDraft}</AlertDialog.Action
				>
				<AlertDialog.Cancel onclick={() => (status = copy.keptEditingTheDraft)}>
					{copy.keepEditing}
				</AlertDialog.Cancel>
				<AlertDialog.Action
					onclick={() => {
						status = copy.savedTheExampleDraft;
						open = false;
					}}>{copy.saveDraft}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
	<p role="status" class="min-h-5 text-xs text-muted-foreground">{status}</p>
</div>
