<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		rightClickHere: "Right click here",
		longPressHere: "Long press here",
		copy: "Copy",
		cut: "Cut",
		moreTools: "More Tools",
		savePage: "Save Page...",
		createShortcut: "Create Shortcut...",
		nameWindow: "Name Window...",
		developerTools: "Developer Tools",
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
				{copy.copy}
				<ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item>
				{copy.cut}
				<ContextMenu.Shortcut>⌘X</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger>{copy.moreTools}</ContextMenu.SubTrigger>
			<ContextMenu.SubContent>
				<ContextMenu.Group>
					<ContextMenu.Item>{copy.savePage}</ContextMenu.Item>
					<ContextMenu.Item>{copy.createShortcut}</ContextMenu.Item>
					<ContextMenu.Item>{copy.nameWindow}</ContextMenu.Item>
				</ContextMenu.Group>
				<ContextMenu.Separator />
				<ContextMenu.Group>
					<ContextMenu.Item>{copy.developerTools}</ContextMenu.Item>
				</ContextMenu.Group>
				<ContextMenu.Separator />
				<ContextMenu.Group>
					<ContextMenu.Item variant="destructive">{copy.delete}</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
	</ContextMenu.Content>
</ContextMenu.Root>
