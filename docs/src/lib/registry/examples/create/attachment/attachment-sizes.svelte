<script lang="ts">
	import * as Attachment from "$lib/registry/ui/attachment/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const fileIcon = {
		lucide: "FileTextIcon",
		tabler: "IconFileText",
		hugeicons: "FileIcon",
		phosphor: "FileTextIcon",
		remixicon: "RiFileTextLine",
	} as const;
</script>

<Example title="Sizes" class="gap-3">
	<Attachment.Root size="default" class="w-full">
		<Attachment.Media><IconPlaceholder {...fileIcon} /></Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{previewCopy("Default attachment", "默认附件")}</Attachment.Title>
			<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
		</Attachment.Content>
	</Attachment.Root>
	<Attachment.Root size="sm" class="w-full">
		<Attachment.Media><IconPlaceholder {...fileIcon} /></Attachment.Media>
		<Attachment.Content>
			<Attachment.Title>{previewCopy("Small attachment", "小号附件")}</Attachment.Title>
			<Attachment.Description>PDF · 2.4 MB</Attachment.Description>
		</Attachment.Content>
	</Attachment.Root>
	<Attachment.Root size="xs" class="w-full">
		<Attachment.Media><IconPlaceholder {...fileIcon} /></Attachment.Media>
		<Attachment.Content
			><Attachment.Title>{previewCopy("Extra small attachment", "特小号附件")}</Attachment.Title
			></Attachment.Content
		>
	</Attachment.Root>
</Example>
