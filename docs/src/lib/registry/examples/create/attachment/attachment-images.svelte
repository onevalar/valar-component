<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import AttachmentRemove from "./attachment-remove.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const images = [
		{
			name: "workspace.png",
			meta: "PNG · 820 KB",
			get alt() {
				return previewCopy("Workspace", "工作区");
			},
			src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
		},
		{
			name: "desk-reference.jpg",
			meta: "JPG · 1.1 MB",
			get alt() {
				return previewCopy("Desk", "书桌");
			},
			src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
		},
		{
			name: "office-reference.jpg",
			meta: "JPG · 940 KB",
			get alt() {
				return previewCopy("Office", "办公室");
			},
			src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
		},
	];

	const extra = [
		{
			name: "patio-reference.jpg",
			meta: "JPG · 1.6 MB",
			get alt() {
				return previewCopy("Outdoor patio", "露天庭院");
			},
			src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&auto=format&fit=crop&q=80",
		},
		{
			name: "house-exterior.jpg",
			meta: "JPG · 1.4 MB",
			get alt() {
				return previewCopy("House exterior", "房屋外观");
			},
			src: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=900&auto=format&fit=crop&q=80",
		},
	];
</script>

{#snippet ImageAttachment({
	image,
	orientation,
}: {
	image: (typeof images)[number];
	orientation?: "vertical";
})}
	<Attachment.Root {orientation} class={orientation ? undefined : "w-full"}>
		<Attachment.Media variant="image">
			<img src={image.src} alt={image.alt} />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{image.name}</Attachment.Title>
			<Attachment.Description>{image.meta}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<AttachmentRemove label={previewCopy(`Remove ${image.name}`, `移除 ${image.name}`)} />
		</Attachment.Actions>
		<Attachment.Trigger aria-label={previewCopy(`Open ${image.name}`, `打开 ${image.name}`)}>
			{#snippet child({ props })}
				<a href={image.src} target="_blank" rel="noreferrer" {...props}></a>
			{/snippet}
		</Attachment.Trigger>
	</Attachment.Root>
{/snippet}

<Example title="Images" class="gap-8">
	<div class="flex w-full flex-col gap-3">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Horizontal", "水平")}
		</div>
		<div class="flex flex-col gap-2">
			{#each images as image (image.name)}
				{@render ImageAttachment({ image })}
			{/each}
		</div>
	</div>
	<div class="flex w-full flex-col gap-2">
		<div class="px-1 text-xs font-medium text-muted-foreground">
			{previewCopy("Vertical", "垂直")}
		</div>
		<Attachment.Group class="w-full">
			{#each [...images, ...extra] as image (`v-${image.name}`)}
				{@render ImageAttachment({ image, orientation: "vertical" })}
			{/each}
		</Attachment.Group>
	</div>
</Example>
