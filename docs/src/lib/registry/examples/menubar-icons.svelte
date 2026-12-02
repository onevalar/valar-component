<script lang="ts">
	import CircleQuestionMarkIcon from "@lucide/svelte/icons/circle-question-mark";
	import FileIcon from "@lucide/svelte/icons/file";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import SaveIcon from "@lucide/svelte/icons/save";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import * as Menubar from "$lib/registry/ui/menubar/index.js";

	let {
		fileText = "File",
		more = "More",
		saveText = "Save",
		newFile = "New File",
		help = "Help",
		deleteText = "Delete",
		settingsText = "Settings",
		openFolder = "Open Folder",
	} = $props();
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>{fileText}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Item>
				<FileIcon />
				{newFile}
				<Menubar.Shortcut>⌘N</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item>
				<FolderIcon />
				{openFolder}
			</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Item>
				<SaveIcon />
				{saveText}
				<Menubar.Shortcut>⌘S</Menubar.Shortcut>
			</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{more}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Group>
				<Menubar.Item>
					<SettingsIcon />
					{settingsText}
				</Menubar.Item>
				<Menubar.Item>
					<CircleQuestionMarkIcon />
					{help}
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item variant="destructive">
					<TrashIcon />
					{deleteText}
				</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
