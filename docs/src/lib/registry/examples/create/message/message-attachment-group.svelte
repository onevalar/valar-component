<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Attachment Group">
	<div class="flex w-full max-w-sm flex-col gap-8">
		<Message.Root align="end">
			<Message.Content>
				<Attachment.Group class="w-[80%]">
					<Attachment.Root orientation="vertical">
						<Attachment.Media variant="image">
							<img
								src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80"
								alt={previewCopy("Workspace", "工作区")}
							/>
						</Attachment.Media>
					</Attachment.Root>
					<Attachment.Root orientation="vertical">
						<Attachment.Media variant="image">
							<img
								src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80"
								alt={previewCopy("Desk", "书桌")}
							/>
						</Attachment.Media>
					</Attachment.Root>
					<Attachment.Root orientation="vertical">
						<Attachment.Media variant="image">
							<img
								src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80"
								alt={previewCopy("Office", "办公室")}
							/>
						</Attachment.Media>
					</Attachment.Root>
				</Attachment.Group>
				<Bubble.Root>
					<Bubble.Content
						>{previewCopy(
							"Here are the brand photos. Can you add them to the deck?",
							"这些是品牌照片。能把它们加到演示文稿里吗？"
						)}</Bubble.Content
					>
				</Bubble.Root>
			</Message.Content>
		</Message.Root>
		<Message.Root>
			<Message.Content>
				<Bubble.Root variant="muted">
					<Bubble.Content
						>{previewCopy(
							"Done. Here's the draft deck and the exported assets.",
							"完成了。这是演示文稿草案和导出的素材。"
						)}</Bubble.Content
					>
				</Bubble.Root>
				<Attachment.Group class="w-full">
					<Attachment.Root class="w-64">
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
							<Attachment.Title>brand-deck.pdf</Attachment.Title>
							<Attachment.Description>PDF · 3.1 MB</Attachment.Description>
						</Attachment.Content>
						<Attachment.Actions>
							<Attachment.Action
								type="button"
								title={previewCopy("Download", "下载")}
								aria-label={previewCopy("Download brand-deck.pdf", "下载 brand-deck.pdf")}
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
					<Attachment.Root class="w-64">
						<Attachment.Media>
							<IconPlaceholder
								lucide="PresentationIcon"
								tabler="IconPresentation"
								hugeicons="Presentation01Icon"
								phosphor="PresentationIcon"
								remixicon="RiSlideshowLine"
							/>
						</Attachment.Media>
						<Attachment.Content>
							<Attachment.Title>brand-deck.key</Attachment.Title>
							<Attachment.Description>Keynote · 9 MB</Attachment.Description>
						</Attachment.Content>
						<Attachment.Actions>
							<Attachment.Action
								type="button"
								title={previewCopy("Download", "下载")}
								aria-label={previewCopy("Download brand-deck.key", "下载 brand-deck.key")}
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
					<Attachment.Root class="w-64">
						<Attachment.Media>
							<IconPlaceholder
								lucide="FileArchiveIcon"
								tabler="IconFileZip"
								hugeicons="File01Icon"
								phosphor="FileZipIcon"
								remixicon="RiFileZipLine"
							/>
						</Attachment.Media>
						<Attachment.Content>
							<Attachment.Title>brand-assets.zip</Attachment.Title>
							<Attachment.Description>ZIP · 4.2 MB</Attachment.Description>
						</Attachment.Content>
						<Attachment.Actions>
							<Attachment.Action
								type="button"
								title={previewCopy("Download", "下载")}
								aria-label={previewCopy("Download brand-assets.zip", "下载 brand-assets.zip")}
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
				</Attachment.Group>
			</Message.Content>
		</Message.Root>
	</div>
</Example>
