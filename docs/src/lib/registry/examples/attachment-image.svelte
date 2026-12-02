<script lang="ts">
	import XIcon from "@lucide/svelte/icons/x";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";

	const defaultCopy = {
		removeValue: "Remove {value}",
		openValue: "Open {value}",
		workspace: "Workspace",
		desk: "Desk",
		office: "Office",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const images = $derived([
		{
			name: "workspace.png",
			meta: "PNG · 820 KB",
			src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
			alt: copy.workspace,
		},
		{
			name: "desk-reference.jpg",
			meta: "JPG · 1.1 MB",
			src: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=900&auto=format&fit=crop&q=80",
			alt: copy.desk,
		},
		{
			name: "office-reference.jpg",
			meta: "JPG · 940 KB",
			src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900&auto=format&fit=crop&q=80",
			alt: copy.office,
		},
	]);
</script>

<div class="mx-auto w-full max-w-sm py-12">
	<Attachment.Group class="w-full">
		{#each images as image (image.name)}
			<Attachment.Root orientation="vertical">
				<Attachment.Media variant="image">
					<img src={image.src} alt={image.alt} />
				</Attachment.Media>
				<Attachment.Content>
					<Attachment.Title>{image.name}</Attachment.Title>
					<Attachment.Description>{image.meta}</Attachment.Description>
				</Attachment.Content>
				<Attachment.Actions>
					<Attachment.Action
						aria-label={copy.removeValue.replace("{value}", () => String(image.name))}
					>
						<XIcon />
					</Attachment.Action>
				</Attachment.Actions>
				<Attachment.Trigger
					aria-label={copy.openValue.replace("{value}", () => String(image.name))}
				>
					{#snippet child({ props })}
						<a href={image.src} target="_blank" rel="noreferrer" {...props}></a>
					{/snippet}
				</Attachment.Trigger>
			</Attachment.Root>
		{/each}
	</Attachment.Group>
</div>
