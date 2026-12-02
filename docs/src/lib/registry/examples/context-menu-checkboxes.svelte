<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		checkboxActions: "Checkbox actions",
		rightClickHere: "Right click here",
		longPressHere: "Long press here",
		showBookmarksBar: "Show Bookmarks Bar",
		showFullUrls: "Show Full URLs",
		showDeveloperTools: "Show Developer Tools",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let showBookmarksBar = $state(true);
	let showFullURLs = $state(false);
	let showDeveloperTools = $state(false);
	let toolsIndeterminate = $state(true);
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		role="group"
		aria-label={copy.checkboxActions}
		tabindex={0}
		class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
	>
		<span class="hidden pointer-fine:inline-block">{copy.rightClickHere}</span>
		<span class="hidden pointer-coarse:inline-block">{copy.longPressHere}</span>
	</ContextMenu.Trigger>
	<ContextMenu.Content>
		<ContextMenu.Group>
			<ContextMenu.CheckboxItem bind:checked={showBookmarksBar}>
				{copy.showBookmarksBar}
			</ContextMenu.CheckboxItem>
			<ContextMenu.CheckboxItem bind:checked={showFullURLs}
				>{copy.showFullUrls}</ContextMenu.CheckboxItem
			>
			<ContextMenu.CheckboxItem
				bind:checked={showDeveloperTools}
				bind:indeterminate={toolsIndeterminate}
			>
				{copy.showDeveloperTools}
			</ContextMenu.CheckboxItem>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
