<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons">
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
						lucide="CopyIcon"
						tabler="IconCopy"
						hugeicons="CopyIcon"
						phosphor="CopyIcon"
						remixicon="RiFileCopyLine"
					/>
					{previewCopy("Copy", "复制")}
				</ContextMenu.Item>
				<ContextMenu.Item>
					<IconPlaceholder
						lucide="ScissorsIcon"
						tabler="IconCut"
						hugeicons="ScissorIcon"
						phosphor="ScissorsIcon"
						remixicon="RiScissorsLine"
					/>
					{previewCopy("Cut", "剪切")}
				</ContextMenu.Item>
				<ContextMenu.Item>
					<IconPlaceholder
						lucide="ClipboardPasteIcon"
						tabler="IconClipboard"
						hugeicons="ClipboardIcon"
						phosphor="ClipboardIcon"
						remixicon="RiClipboardLine"
					/>
					{previewCopy("Paste", "粘贴")}
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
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
