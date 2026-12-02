<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";

	let {
		cut = "Cut",
		file = "File",
		edit = "Edit",
		find = "Find",
		copy = "Copy",
		share = "Share",
		notes = "Notes",
		paste = "Paste",
		find2 = "Find...",
		messages = "Messages",
		findNext = "Find Next",
		emailLink = "Email link",
		undo = "Undo",
		redo = "Redo",
		findPrevious = "Find Previous",
		print = "Print...",
	} = $props();
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>{file}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Sub>
				<Menubar.SubTrigger>{share}</Menubar.SubTrigger>
				<Menubar.SubContent>
					<Menubar.Item>{emailLink}</Menubar.Item>
					<Menubar.Item>{messages}</Menubar.Item>
					<Menubar.Item>{notes}</Menubar.Item>
				</Menubar.SubContent>
			</Menubar.Sub>
			<Menubar.Separator />
			<Menubar.Item>
				{print}
				<Menubar.Shortcut>⌘P</Menubar.Shortcut>
			</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>{edit}</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.Item>
				{undo}
				<Menubar.Shortcut>⌘Z</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item>
				{redo}
				<Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Separator />
			<Menubar.Sub>
				<Menubar.SubTrigger>{find}</Menubar.SubTrigger>
				<Menubar.SubContent>
					<Menubar.Item>{find2}</Menubar.Item>
					<Menubar.Item>{findNext}</Menubar.Item>
					<Menubar.Item>{findPrevious}</Menubar.Item>
				</Menubar.SubContent>
			</Menubar.Sub>
			<Menubar.Separator />
			<Menubar.Item>{cut}</Menubar.Item>
			<Menubar.Item>{copy}</Menubar.Item>
			<Menubar.Item>{paste}</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
