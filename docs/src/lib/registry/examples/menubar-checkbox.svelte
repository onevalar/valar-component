<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";

	let {
		view = "View",
		codeText = "Code",
		format = "Format",
		superscriptText = "Superscript",
		reload = "Reload",
		strikethroughText = "Strikethrough",
		forceReload = "Force Reload",
		alwaysShowFullURLs = "Always Show Full URLs",
		alwaysShowBookmarksBar = "Always Show Bookmarks Bar",
	} = $props();

	let showBookmarksBar = $state(false);
	let showFullURLs = $state(true);
	let strikethrough = $state(true);
	let code = $state(false);
	let superscript = $state(false);
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>{view}</Menubar.Trigger>
		<Menubar.Content class="w-64">
			<Menubar.CheckboxItem bind:checked={showBookmarksBar}>
				{alwaysShowBookmarksBar}
			</Menubar.CheckboxItem>
			<Menubar.CheckboxItem bind:checked={showFullURLs}>{alwaysShowFullURLs}</Menubar.CheckboxItem>
			<Menubar.Separator />
			<Menubar.Item inset>
				{reload}
				<Menubar.Shortcut>⌘R</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item disabled inset>
				{forceReload}
				<Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
			</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{format}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.CheckboxItem bind:checked={strikethrough}>{strikethroughText}</Menubar.CheckboxItem>
			<Menubar.CheckboxItem bind:checked={code}>{codeText}</Menubar.CheckboxItem>
			<Menubar.CheckboxItem bind:checked={superscript}>{superscriptText}</Menubar.CheckboxItem>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
