<script lang="ts">
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		publishUpdate: "Publish update",
		publishThisUpdate: "Publish this update?",
		theUpdateWillBeVisibleTo: "The update will be visible to the project team.",
		cancel: "Cancel",
		publish: "Publish",
		exampleUpdatePublished: "Example update published.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
	let confirmed = $state(false);
</script>

<div class="grid justify-items-center gap-3">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}
			>{copy.publishUpdate}</AlertDialog.Trigger
		>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>{copy.publishThisUpdate}</AlertDialog.Title>
				<AlertDialog.Description>{copy.theUpdateWillBeVisibleTo}</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>{copy.cancel}</AlertDialog.Cancel>
				<AlertDialog.Action
					onclick={() => {
						confirmed = true;
						open = false;
					}}>{copy.publish}</AlertDialog.Action
				>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
	<p role="status" class="min-h-5 text-xs text-muted-foreground">
		{confirmed ? copy.exampleUpdatePublished : ""}
	</p>
</div>
