<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import AttachmentRemove from "./attachment-remove.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const retryIcon = {
		lucide: "RefreshCwIcon",
		tabler: "IconRefresh",
		hugeicons: "RefreshIcon",
		phosphor: "ArrowClockwiseIcon",
		remixicon: "RiRefreshLine",
	} as const;
	const states = [
		{
			state: "idle",
			name: "office-reference.jpg",
			get horizontal() {
				return previewCopy("Ready to upload", "准备上传");
			},
			get vertical() {
				return previewCopy("Ready", "就绪");
			},
			src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
			get alt() {
				return previewCopy("Office", "办公室");
			},
		},
		{
			state: "uploading",
			name: "workspace.png",
			get horizontal() {
				return previewCopy("Uploading · 72%", "正在上传 · 72%");
			},
			get vertical() {
				return previewCopy("Uploading", "正在上传");
			},
			src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
			get alt() {
				return previewCopy("Workspace", "工作区");
			},
		},
		{
			state: "processing",
			name: "desk-reference.jpg",
			get horizontal() {
				return previewCopy("Processing image", "正在处理图片");
			},
			get vertical() {
				return previewCopy("Processing", "正在处理");
			},
			src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
			get alt() {
				return previewCopy("Desk", "书桌");
			},
		},
		{
			state: "error",
			name: "office-reference.jpg",
			get horizontal() {
				return previewCopy("Upload failed", "上传失败");
			},
			get vertical() {
				return previewCopy("Failed", "失败");
			},
			src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
			get alt() {
				return previewCopy("Office", "办公室");
			},
		},
		{
			state: "done",
			name: "workspace.png",
			get horizontal() {
				return previewCopy("Uploaded · 1.2 MB", "已上传 · 1.2 MB");
			},
			get vertical() {
				return previewCopy("Done", "完成");
			},
			src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
			get alt() {
				return previewCopy("Workspace", "工作区");
			},
		},
	] as const;
</script>

<Example title="Image States" class="gap-8">
	<div class="flex w-full flex-col gap-3">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Horizontal", "水平")}
		</div>
		<div class="flex flex-col gap-2">
			{#each states as item, index (`${item.state}-${index}`)}
				<Attachment.Root state={item.state} class="w-full">
					<Attachment.Media variant="image"><img src={item.src} alt={item.alt} /></Attachment.Media>
					<Attachment.Content>
						<Attachment.Title>{item.name}</Attachment.Title>
						<Attachment.Description>{item.horizontal}</Attachment.Description>
					</Attachment.Content>
					<Attachment.Actions>
						{#if item.state === "error"}
							<Attachment.Action aria-label={previewCopy("Retry image upload", "重新上传图片")}>
								<IconPlaceholder {...retryIcon} />
							</Attachment.Action>
							<AttachmentRemove label={previewCopy("Remove attachment", "移除附件")} />
						{:else}
							<AttachmentRemove label={previewCopy(`Remove ${item.name}`, `移除 ${item.name}`)} />
						{/if}
					</Attachment.Actions>
				</Attachment.Root>
			{/each}
		</div>
	</div>
	<div class="flex w-full flex-col gap-2">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Vertical", "垂直")}
		</div>
		<Attachment.Group class="w-full">
			{#each states as item, index (`${item.state}-${index}`)}
				<Attachment.Root state={item.state} orientation="vertical">
					<Attachment.Media variant="image"><img src={item.src} alt={item.alt} /></Attachment.Media>
					<Attachment.Content>
						<Attachment.Title>{item.name}</Attachment.Title>
						<Attachment.Description>{item.vertical}</Attachment.Description>
					</Attachment.Content>
					<Attachment.Actions>
						{#if item.state === "error"}
							<Attachment.Action
								aria-label={previewCopy(
									"Retry office-reference.jpg",
									"重新上传 office-reference.jpg"
								)}
							>
								<IconPlaceholder {...retryIcon} />
							</Attachment.Action>
						{/if}
						<AttachmentRemove label={previewCopy(`Remove ${item.name}`, `移除 ${item.name}`)} />
					</Attachment.Actions>
				</Attachment.Root>
			{/each}
		</Attachment.Group>
	</div>
</Example>
