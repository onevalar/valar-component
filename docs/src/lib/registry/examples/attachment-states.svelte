<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import ClockIcon from "@lucide/svelte/icons/clock";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import FileWarningIcon from "@lucide/svelte/icons/file-warning";
	import RefreshCwIcon from "@lucide/svelte/icons/refresh-cw";
	import XIcon from "@lucide/svelte/icons/x";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	const defaultCopy = {
		readyToUpload: "Ready to upload",
		removeSelectedFilePdf: "Remove selected-file.pdf",
		uploading64: "Uploading · 64%",
		cancelUpload: "Cancel upload",
		processingDocument: "Processing document",
		removeMarketResearchPdf: "Remove market-research.pdf",
		uploadFailedTryAgain: "Upload failed. Try again.",
		retryUpload: "Retry upload",
		removeFinancialModelXlsx: "Remove financial-model.xlsx",
		uploaded18Mb: "Uploaded · 1.8 MB",
		removeUploadedReportPdf: "Remove uploaded-report.pdf",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-2 py-12">
	<Attachment.Root state="idle" class="w-full">
		<Attachment.Media>
			<ClockIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>selected-file.pdf</Attachment.Title>
			<Attachment.Description>{copy.readyToUpload}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.removeSelectedFilePdf}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root state="uploading" class="w-full">
		<Attachment.Media>
			<Spinner aria-hidden="true" aria-label={null} />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>design-system.zip</Attachment.Title>
			<Attachment.Description>{copy.uploading64}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.cancelUpload}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root state="processing" class="w-full">
		<Attachment.Media>
			<FileTextIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>market-research.pdf</Attachment.Title>
			<Attachment.Description>{copy.processingDocument}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.removeMarketResearchPdf}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root state="error" class="w-full">
		<Attachment.Media>
			<FileWarningIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>financial-model.xlsx</Attachment.Title>
			<Attachment.Description>{copy.uploadFailedTryAgain}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.retryUpload}>
				<RefreshCwIcon />
			</Attachment.Action>
			<Attachment.Action aria-label={copy.removeFinancialModelXlsx}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root state="done" class="w-full">
		<Attachment.Media>
			<CheckIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>uploaded-report.pdf</Attachment.Title>
			<Attachment.Description>{copy.uploaded18Mb}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.removeUploadedReportPdf}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
</div>
