<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Destructive Items">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.Item>
					<IconPlaceholder
						lucide="PencilIcon"
						tabler="IconPencil"
						hugeicons="EditIcon"
						phosphor="PencilIcon"
						remixicon="RiPencilLine"
					/>
					{previewCopy("Edit", "编辑")}
				</ContextMenu.Item>
				<ContextMenu.Item>
					<IconPlaceholder
						lucide="ShareIcon"
						tabler="IconShare"
						hugeicons="ShareIcon"
						phosphor="ShareIcon"
						remixicon="RiShareLine"
					/>
					{previewCopy("Share", "分享")}
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Item>
					<IconPlaceholder
						lucide="ArchiveIcon"
						tabler="IconArchive"
						hugeicons="Archive02Icon"
						phosphor="ArchiveIcon"
						remixicon="RiArchiveLine"
					/>
					{previewCopy("Archive", "归档")}
				</ContextMenu.Item>
				<ContextMenu.Item variant="destructive">
					<IconPlaceholder
						lucide="TrashIcon"
						tabler="IconTrash"
						hugeicons="DeleteIcon"
						phosphor="TrashIcon"
						remixicon="RiDeleteBinLine"
					/>
					{previewCopy("Delete", "删除")}
				</ContextMenu.Item>
			</ContextMenu.Group>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
