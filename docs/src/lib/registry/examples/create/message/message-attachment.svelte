<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Attachment">
	<div class="flex w-full max-w-sm flex-col gap-8">
		<Message.Root align="end">
			<Message.Content>
				<Attachment.Root orientation="vertical">
					<Attachment.Media variant="image">
						<img
							src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
							alt={previewCopy("Workspace", "工作区")}
						/>
					</Attachment.Media>
				</Attachment.Root>
				<Bubble.Root>
					<Bubble.Content>
						{previewCopy(
							"Here's the image. Can you add it to the PDF? Use it for the cover page.",
							"这是图片。能加到 PDF 里当封面吗？"
						)}
					</Bubble.Content>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content
						>{previewCopy(
							"Done. Here's the PDF with the image added as the cover page.",
							"好了，这是用那张图片作封面的 PDF。"
						)}</Bubble.Content
					>
				</Bubble.Root>
				<Attachment.Root>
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
						<Attachment.Title>sales-dashboard.pdf</Attachment.Title>
						<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
					</Attachment.Content>
					<Attachment.Actions>
						<Attachment.Action
							type="button"
							title={previewCopy("Download", "下载")}
							aria-label={previewCopy("Download", "下载")}
							size="icon-sm"
							variant="secondary"
						>
							<IconPlaceholder
								lucide="DownloadIcon"
								tabler="IconDownload"
								hugeicons="Download01Icon"
								phosphor="DownloadIcon"
								remixicon="RiDownloadLine"
							/>
						</Attachment.Action>
					</Attachment.Actions>
				</Attachment.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root align="end">
			<Message.Content>
				<Bubble.Root>
					<Bubble.Content>{previewCopy("Thanks. Looks good.", "谢谢，看起来不错。")}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
