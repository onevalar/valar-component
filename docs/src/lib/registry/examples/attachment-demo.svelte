<script lang="ts">
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import XIcon from "@lucide/svelte/icons/x";
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	const defaultCopy = {
		uploading64: "Uploading · 64%",
		cancelUpload: "Cancel upload",
		removeTokens: "Remove design-tokens.json",
		removeSpec: "Remove workspace-spec.md",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto flex w-full max-w-xs flex-col gap-2 py-2">
	<Attachment.Root size="sm" class="w-full">
		<Attachment.Media>
			<FileCodeIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>design-tokens.json</Attachment.Title>
			<Attachment.Description>JSON · 18 KB</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.removeTokens}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root size="sm" state="uploading" class="w-full">
		<Attachment.Media>
			<Spinner aria-hidden="true" aria-label={null} />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>settings-audit.pdf</Attachment.Title>
			<Attachment.Description>{copy.uploading64}</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.cancelUpload}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
	<Attachment.Root size="sm" class="w-full">
		<Attachment.Media>
			<FileTextIcon />
		</Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>workspace-spec.md</Attachment.Title>
			<Attachment.Description>Markdown · 6 KB</Attachment.Description>
		</Attachment.Content>
		<Attachment.Actions>
			<Attachment.Action aria-label={copy.removeSpec}>
				<XIcon />
			</Attachment.Action>
		</Attachment.Actions>
	</Attachment.Root>
</div>
