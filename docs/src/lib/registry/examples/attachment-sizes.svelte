<script lang="ts">
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";

	const defaultCopy = {
		defaultAttachment: "Default attachment",
		smallAttachment: "Small attachment",
		extraSmallAttachment: "Extra small attachment",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-3 py-12">
	<Attachment.Root size="default" class="w-full">
		<Attachment.Media>
			<FileTextIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{copy.defaultAttachment}</Attachment.Title>
			<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
		</Attachment.Content>
	</Attachment.Root>
	<Attachment.Root size="sm" class="w-full">
		<Attachment.Media>
			<FileTextIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{copy.smallAttachment}</Attachment.Title>
			<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
		</Attachment.Content>
	</Attachment.Root>
	<Attachment.Root size="xs" class="w-full">
		<Attachment.Media>
			<FileTextIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{copy.extraSmallAttachment}</Attachment.Title>
		</Attachment.Content>
	</Attachment.Root>
</div>
