<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";
	import AttachmentRemove from "./attachment-remove.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const states = [
		{
			state: "idle" as const,
			title: "selected-file.pdf",
			get horizontalMeta() {
				return previewCopy("Ready to upload", "准备上传");
			},
			get verticalMeta() {
				return previewCopy("Ready", "就绪");
			},
			media: "clock" as const,
		},
		{
			state: "uploading" as const,
			title: "design-system.zip",
			get horizontalMeta() {
				return previewCopy("Uploading · 64%", "正在上传 · 64%");
			},
			get verticalMeta() {
				return previewCopy("Uploading", "正在上传");
			},
			media: "spinner" as const,
		},
		{
			state: "processing" as const,
			title: "market-research.pdf",
			get horizontalMeta() {
				return previewCopy("Processing document", "正在处理文档");
			},
			get verticalMeta() {
				return previewCopy("Processing", "正在处理");
			},
			media: "file" as const,
		},
		{
			state: "error" as const,
			title: "financial-model.xlsx",
			get horizontalMeta() {
				return previewCopy("Upload failed. Try again.", "上传失败，请重试。");
			},
			get verticalMeta() {
				return previewCopy("Failed", "失败");
			},
			media: "warning" as const,
		},
		{
			state: "done" as const,
			title: "uploaded-report.pdf",
			get horizontalMeta() {
				return previewCopy("Uploaded · 1.8 MB", "已上传 · 1.8 MB");
			},
			get verticalMeta() {
				return previewCopy("Done", "完成");
			},
			media: "check" as const,
		},
	];
</script>

{#snippet Media({ media }: { media: (typeof states)[number]["media"] })}
	{#if media === "spinner"}
		<Spinner />
	{:else if media === "clock"}
		<IconPlaceholder
			lucide="ClockIcon"
			tabler="IconClock"
			hugeicons="Clock01Icon"
			phosphor="ClockIcon"
			remixicon="RiTimeLine"
		/>
	{:else if media === "file"}
		<IconPlaceholder
			lucide="FileTextIcon"
			tabler="IconFileText"
			hugeicons="FileIcon"
			phosphor="FileTextIcon"
			remixicon="RiFileTextLine"
		/>
	{:else if media === "warning"}
		<IconPlaceholder
			lucide="FileWarningIcon"
			tabler="IconFileAlert"
			hugeicons="FileCorruptIcon"
			phosphor="FileXIcon"
			remixicon="RiFileWarningLine"
		/>
	{:else}
		<IconPlaceholder
			lucide="CheckIcon"
			tabler="IconCheck"
			hugeicons="Tick02Icon"
			phosphor="CheckIcon"
			remixicon="RiCheckLine"
		/>
	{/if}
{/snippet}

{#snippet Retry()}
	<Attachment.Action aria-label={previewCopy("Retry upload", "重试上传")}>
		<IconPlaceholder
			lucide="RefreshCwIcon"
			tabler="IconRefresh"
			hugeicons="RefreshIcon"
			phosphor="ArrowClockwiseIcon"
			remixicon="RiRefreshLine"
		/>
	</Attachment.Action>
{/snippet}

<Example title="States" class="gap-8">
	<div class="flex w-full flex-col gap-3">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Horizontal", "水平")}
		</div>
		<div class="flex flex-col gap-2">
			{#each states as item (item.title + item.state)}
				<Attachment.Root state={item.state} class="w-full">
					<Attachment.Media>{@render Media({ media: item.media })}</Attachment.Media>
					<Attachment.Content>
						<Attachment.Title>{item.title}</Attachment.Title>
						<Attachment.Description>{item.horizontalMeta}</Attachment.Description>
					</Attachment.Content>
					<Attachment.Actions>
						{#if item.state === "error"}{@render Retry()}{/if}
						<AttachmentRemove
							label={item.state === "error"
								? previewCopy("Remove attachment", "移除附件")
								: previewCopy(`Remove ${item.title}`, `移除 ${item.title}`)}
						/>
					</Attachment.Actions>
				</Attachment.Root>
			{/each}
		</div>
	</div>
	<div class="flex w-full flex-col gap-3">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Vertical", "垂直")}
		</div>
		<Attachment.Group class="w-full">
			{#each states as item (`v-${item.title}`)}
				<Attachment.Root state={item.state} orientation="vertical">
					<Attachment.Media>{@render Media({ media: item.media })}</Attachment.Media>
					<Attachment.Content>
						<Attachment.Title>{item.title}</Attachment.Title>
						<Attachment.Description>{item.verticalMeta}</Attachment.Description>
					</Attachment.Content>
					<Attachment.Actions>
						{#if item.state === "error"}
							<Attachment.Action
								aria-label={previewCopy(`Retry ${item.title}`, `重试 ${item.title}`)}
							>
								<IconPlaceholder
									lucide="RefreshCwIcon"
									tabler="IconRefresh"
									hugeicons="RefreshIcon"
									phosphor="ArrowClockwiseIcon"
									remixicon="RiRefreshLine"
								/>
							</Attachment.Action>
						{/if}
						<AttachmentRemove label={previewCopy(`Remove ${item.title}`, `移除 ${item.title}`)} />
					</Attachment.Actions>
				</Attachment.Root>
			{/each}
		</Attachment.Group>
	</div>
</Example>
