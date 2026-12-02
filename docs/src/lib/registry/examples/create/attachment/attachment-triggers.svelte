<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import AttachmentRemove from "./attachment-remove.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let isVisible = $state(true);
</script>

<Example title="Triggers" class="gap-3">
	{#if isVisible}
		<Attachment.Root class="w-full">
			<Attachment.Media>
				<IconPlaceholder
					lucide="FileTextIcon"
					tabler="IconFileText"
					hugeicons="FileIcon"
					phosphor="FileTextIcon"
					remixicon="RiFileTextLine"
				/>
			</Attachment.Media>
			<Attachment.Content>
				<Attachment.Title>contract-review.pdf</Attachment.Title>
				<Attachment.Description>PDF · 820 KB</Attachment.Description>
			</Attachment.Content>
			<Attachment.Actions>
				<Attachment.Action aria-label={previewCopy("Download attachment", "下载附件")}>
					<IconPlaceholder
						lucide="DownloadIcon"
						tabler="IconDownload"
						hugeicons="Download01Icon"
						phosphor="DownloadIcon"
						remixicon="RiDownloadLine"
					/>
				</Attachment.Action>
				<Attachment.Action
					aria-label={previewCopy("Remove attachment", "移除附件")}
					onclick={() => (isVisible = false)}
				>
					<IconPlaceholder
						lucide="XIcon"
						tabler="IconX"
						hugeicons="Cancel01Icon"
						phosphor="XIcon"
						remixicon="RiCloseLine"
					/>
				</Attachment.Action>
			</Attachment.Actions>
			<Attachment.Trigger
				aria-label={previewCopy("Open contract-review.pdf", "打开 contract-review.pdf")}
			>
				{#snippet child({ props })}
					<a href="#/" target="_blank" rel="noreferrer" {...props}></a>
				{/snippet}
			</Attachment.Trigger>
		</Attachment.Root>
	{:else}
		<Button variant="outline" onclick={() => (isVisible = true)}
			>{previewCopy("Restore attachment", "恢复附件")}</Button
		>
	{/if}
	<Dialog.Root>
		<Attachment.Root class="w-full">
			<Attachment.Media>
				<IconPlaceholder
					lucide="FileSearchIcon"
					tabler="IconFileSearch"
					hugeicons="FileSearchIcon"
					phosphor="FileMagnifyingGlassIcon"
					remixicon="RiFileSearchLine"
				/>
			</Attachment.Media>
			<Attachment.Content>
				<Attachment.Title>research-summary.pdf</Attachment.Title>
				<Attachment.Description
					>{previewCopy("Open preview dialog", "打开预览对话框")}</Attachment.Description
				>
			</Attachment.Content>
			<Attachment.Actions>
				<Attachment.Action aria-label={previewCopy("Copy link", "复制链接")}>
					<IconPlaceholder
						lucide="CopyIcon"
						tabler="IconCopy"
						hugeicons="Copy01Icon"
						phosphor="CopyIcon"
						remixicon="RiFileCopyLine"
					/>
				</Attachment.Action>
				<AttachmentRemove
					label={previewCopy("Remove research-summary.pdf", "移除 research-summary.pdf")}
				/>
			</Attachment.Actions>
			<Dialog.Trigger>
				{#snippet child({ props })}
					<Attachment.Trigger
						{...props}
						aria-label={previewCopy("Preview research-summary.pdf", "预览 research-summary.pdf")}
					/>
				{/snippet}
			</Dialog.Trigger>
		</Attachment.Root>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")} class="sm:max-w-md">
			<Dialog.Header>
				<Dialog.Title>research-summary.pdf</Dialog.Title>
				<Dialog.Description>
					{previewCopy(
						"Attachment triggers can open dialogs while actions remain independently reachable.",
						"点击附件可打开对话框，也可以单独使用附件上的操作按钮。"
					)}
				</Dialog.Description>
			</Dialog.Header>
		</Dialog.Content>
	</Dialog.Root>
</Example>
