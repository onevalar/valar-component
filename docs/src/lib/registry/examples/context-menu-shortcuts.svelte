<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		rightClickHere: "Right click here",
		longPressHere: "Long press here",
		back: "Back",
		forward: "Forward",
		reload: "Reload",
		save: "Save",
		saveAs: "Save As...",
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
				{copy.back}
				<ContextMenu.Shortcut>⌘[</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item disabled>
				{copy.forward}
				<ContextMenu.Shortcut>⌘]</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item>
				{copy.reload}
				<ContextMenu.Shortcut>⌘R</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Item>
				{copy.save}
				<ContextMenu.Shortcut>⌘S</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item>
				{copy.saveAs}
				<ContextMenu.Shortcut>⇧⌘S</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
