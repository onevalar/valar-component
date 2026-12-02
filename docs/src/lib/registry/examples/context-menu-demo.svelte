<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";

	const defaultCopy = {
		pageActions: "Page actions",
		rightClickHere: "Right click here",
		longPressHere: "Long press here",
		back: "Back",
		forward: "Forward",
		reload: "Reload",
		moreTools: "More Tools",
		moreTools2: "More tools",
		savePage: "Save Page...",
		createShortcut: "Create Shortcut...",
		nameWindow: "Name Window...",
		developerTools: "Developer Tools",
		delete: "Delete",
		showBookmarks: "Show Bookmarks",
		showFullUrls: "Show Full URLs",
		people: "People",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let showBookmarks = $state(true);
	let showFullURLs = $state(false);
	let value = $state("pedro");
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		role="group"
		aria-label={copy.pageActions}
		tabindex={0}
		class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
	>
		<span class="hidden pointer-fine:inline-block">{copy.rightClickHere}</span>
		<span class="hidden pointer-coarse:inline-block">{copy.longPressHere}</span>
	</ContextMenu.Trigger>
	<ContextMenu.Content aria-label={copy.pageActions} class="w-48">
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
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger>{copy.moreTools}</ContextMenu.SubTrigger>
				<ContextMenu.SubContent aria-label={copy.moreTools2} class="w-44">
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
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.CheckboxItem bind:checked={showBookmarks}
				>{copy.showBookmarks}</ContextMenu.CheckboxItem
			>
			<ContextMenu.CheckboxItem bind:checked={showFullURLs}
				>{copy.showFullUrls}</ContextMenu.CheckboxItem
			>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.RadioGroup bind:value>
				<ContextMenu.Label>{copy.people}</ContextMenu.Label>
				<ContextMenu.RadioItem value="pedro">Pedro Duarte</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="colm">Colm Tuite</ContextMenu.RadioItem>
			</ContextMenu.RadioGroup>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
