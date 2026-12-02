<script lang="ts">
	import ClipboardPasteIcon from "@lucide/svelte/icons/clipboard-paste";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import ScissorsIcon from "@lucide/svelte/icons/scissors";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		rightClickHere: "Right click here",
		longPressHere: "Long press here",
		copy: "Copy",
		cut: "Cut",
		paste: "Paste",
		delete: "Delete",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm"
	>
		<span class="hidden pointer-fine:inline-block">{copy.rightClickHere}</span>
		<span class="hidden pointer-coarse:inline-block">{copy.longPressHere}</span>
	</ContextMenu.Trigger>
	<ContextMenu.Content>
		<ContextMenu.Group>
			<ContextMenu.Item>
				<CopyIcon />
				{copy.copy}
			</ContextMenu.Item>
			<ContextMenu.Item>
				<ScissorsIcon />
				{copy.cut}
			</ContextMenu.Item>
			<ContextMenu.Item>
				<ClipboardPasteIcon />
				{copy.paste}
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Item variant="destructive">
				<TrashIcon />
				{copy.delete}
			</ContextMenu.Item>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
