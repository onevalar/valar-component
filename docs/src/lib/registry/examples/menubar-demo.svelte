<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";

	let {
		cut = "Cut",
		file = "File",
		edit = "Edit",
		find = "Find",
		copy = "Copy",
		view = "View",
		share = "Share",
		notes = "Notes",
		paste = "Paste",
		find2 = "Find...",
		edit2 = "Edit...",
		messages = "Messages",
		profiles = "Profiles",
		findNext = "Find Next",
		fullURLs = "Full URLs",
		emailLink = "Email link",
		undo = "Undo",
		redo = "Redo",
		hideSidebar = "Hide Sidebar",
		findPrevious = "Find Previous",
		bookmarksBar = "Bookmarks Bar",
		reload = "Reload",
		newTab = "New Tab",
		searchTheWeb = "Search the web",
		addProfile = "Add Profile...",
		print = "Print...",
		newWindow = "New Window",
		toggleFullscreen = "Toggle Fullscreen",
		forceReload = "Force Reload",
		newIncognitoWindow = "New Incognito Window",
	} = $props();

	let bookmarks = $state(false);
	let fullUrls = $state(true);
	let profileRadioValue = $state("benoit");
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>{file}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Group>
				<Menubar.Item>
					{newTab}
					<Menubar.Shortcut>⌘T</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					{newWindow}
					<Menubar.Shortcut>⌘N</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item disabled>{newIncognitoWindow}</Menubar.Item>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Sub>
					<Menubar.SubTrigger>{share}</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Group>
							<Menubar.Item>{emailLink}</Menubar.Item>
							<Menubar.Item>{messages}</Menubar.Item>
							<Menubar.Item>{notes}</Menubar.Item>
						</Menubar.Group>
					</Menubar.SubContent>
				</Menubar.Sub>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item>
					{print}
					<Menubar.Shortcut>⌘P</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{edit}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Group>
				<Menubar.Item>
					{undo}
					<Menubar.Shortcut>⌘Z</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					{redo}
					<Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Sub>
					<Menubar.SubTrigger>{find}</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Group>
							<Menubar.Item>{searchTheWeb}</Menubar.Item>
						</Menubar.Group>
						<Menubar.Separator />
						<Menubar.Group>
							<Menubar.Item>{find2}</Menubar.Item>
							<Menubar.Item>{findNext}</Menubar.Item>
							<Menubar.Item>{findPrevious}</Menubar.Item>
						</Menubar.Group>
					</Menubar.SubContent>
				</Menubar.Sub>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item>{cut}</Menubar.Item>
				<Menubar.Item>{copy}</Menubar.Item>
				<Menubar.Item>{paste}</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{view}</Menubar.Trigger>
		<Menubar.Content class="w-44">
			<Menubar.Group>
				<Menubar.CheckboxItem bind:checked={bookmarks}>{bookmarksBar}</Menubar.CheckboxItem>
				<Menubar.CheckboxItem bind:checked={fullUrls}>{fullURLs}</Menubar.CheckboxItem>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item inset>
					{reload}
					<Menubar.Shortcut>⌘R</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item disabled inset>
					{forceReload}
					<Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item inset>{toggleFullscreen}</Menubar.Item>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item inset>{hideSidebar}</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{profiles}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.RadioGroup bind:value={profileRadioValue}>
				<Menubar.RadioItem value="andy">Andy</Menubar.RadioItem>
				<Menubar.RadioItem value="benoit">Benoit</Menubar.RadioItem>
				<Menubar.RadioItem value="Luis">Luis</Menubar.RadioItem>
			</Menubar.RadioGroup>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item inset>{edit2}</Menubar.Item>
			</Menubar.Group>
			<Menubar.Separator />
			<Menubar.Group>
				<Menubar.Item inset>{addProfile}</Menubar.Item>
			</Menubar.Group>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
