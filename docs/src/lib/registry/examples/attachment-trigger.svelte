<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import FileSearchIcon from "@lucide/svelte/icons/file-search";
	import XIcon from "@lucide/svelte/icons/x";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";

	const defaultCopy = {
		openPreviewDialog: "Open preview dialog",
		copyLink: "Copy link",
		removeResearchSummaryPdf: "Remove research-summary.pdf",
		previewResearchSummaryPdf: "Preview research-summary.pdf",
		close: "Close",
		theAttachmentTriggerFillsTheCard:
			"The attachment trigger fills the card and opens the dialog, while the actions stay independently clickable above it.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto w-full max-w-sm py-12">
	<Dialog.Root>
		<Attachment.Root class="w-full">
			<Attachment.Media>
				<FileSearchIcon />
			</Attachment.Media>
			<Attachment.Content>
				<Attachment.Title>research-summary.pdf</Attachment.Title>
				<Attachment.Description>{copy.openPreviewDialog}</Attachment.Description>
			</Attachment.Content>
			<Attachment.Actions>
				<Attachment.Action aria-label={copy.copyLink}>
					<CopyIcon />
				</Attachment.Action>
				<Attachment.Action aria-label={copy.removeResearchSummaryPdf}>
					<XIcon />
				</Attachment.Action>
			</Attachment.Actions>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<Attachment.Trigger {...props} aria-label={copy.previewResearchSummaryPdf} />
				{/snippet}
			</Dialog.Trigger>
		</Attachment.Root>
		<Dialog.Content closeLabel={copy.close} class="sm:max-w-md">
			<Dialog.Header>
				<Dialog.Title>research-summary.pdf</Dialog.Title>
				<Dialog.Description>
					{copy.theAttachmentTriggerFillsTheCard}
				</Dialog.Description>
			</Dialog.Header>
		</Dialog.Content>
	</Dialog.Root>
</div>
