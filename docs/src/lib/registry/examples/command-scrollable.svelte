<script lang="ts">
	import BellIcon from "@lucide/svelte/icons/bell";
	import CalculatorIcon from "@lucide/svelte/icons/calculator";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CircleQuestionMarkIcon from "@lucide/svelte/icons/circle-question-mark";
	import ClipboardPasteIcon from "@lucide/svelte/icons/clipboard-paste";
	import CodeIcon from "@lucide/svelte/icons/code";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import FolderPlusIcon from "@lucide/svelte/icons/folder-plus";
	import HouseIcon from "@lucide/svelte/icons/house";
	import ImageIcon from "@lucide/svelte/icons/image";
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import LayoutGridIcon from "@lucide/svelte/icons/layout-grid";
	import ListIcon from "@lucide/svelte/icons/list";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import ScissorsIcon from "@lucide/svelte/icons/scissors";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import UserIcon from "@lucide/svelte/icons/user";
	import ZoomInIcon from "@lucide/svelte/icons/zoom-in";
	import ZoomOutIcon from "@lucide/svelte/icons/zoom-out";
	import * as Command from "$lib/registry/ui/command/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		openMenu: "Open Menu",
		searchForACommandToRun: "Search for a command to run",
		commandMenu: "Command menu",
		typeACommandOrSearch: "Type a command or search...",
		noResultsFound: "No results found.",
		navigation: "Navigation",
		home: "Home",
		inbox: "Inbox",
		documents: "Documents",
		folders: "Folders",
		actions: "Actions",
		newFile: "New File",
		newFolder: "New Folder",
		copy: "Copy",
		cut: "Cut",
		paste: "Paste",
		delete: "Delete",
		view: "View",
		gridView: "Grid View",
		listView: "List View",
		zoomIn: "Zoom In",
		zoomOut: "Zoom Out",
		account: "Account",
		profile: "Profile",
		billing: "Billing",
		settings: "Settings",
		notifications: "Notifications",
		helpSupport: "Help & Support",
		tools: "Tools",
		calculator: "Calculator",
		calendar: "Calendar",
		imageEditor: "Image Editor",
		codeEditor: "Code Editor",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let open = $state(false);
</script>

<div class="flex flex-col gap-4">
	<Button onclick={() => (open = true)} variant="outline" class="w-fit">{copy.openMenu}</Button>
	<Command.Dialog description={copy.searchForACommandToRun} title={copy.commandMenu} bind:open>
		<Command.Input placeholder={copy.typeACommandOrSearch} />
		<Command.List>
			<Command.Empty>{copy.noResultsFound}</Command.Empty>
			<Command.Group heading={copy.navigation}>
				<Command.Item>
					<HouseIcon />
					<span>{copy.home}</span>
					<Command.Shortcut>⌘H</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<InboxIcon />
					<span>{copy.inbox}</span>
					<Command.Shortcut>⌘I</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<FileTextIcon />
					<span>{copy.documents}</span>
					<Command.Shortcut>⌘D</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<FolderIcon />
					<span>{copy.folders}</span>
					<Command.Shortcut>⌘F</Command.Shortcut>
				</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={copy.actions}>
				<Command.Item>
					<PlusIcon />
					<span>{copy.newFile}</span>
					<Command.Shortcut>⌘N</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<FolderPlusIcon />
					<span>{copy.newFolder}</span>
					<Command.Shortcut>⇧⌘N</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<CopyIcon />
					<span>{copy.copy}</span>
					<Command.Shortcut>⌘C</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<ScissorsIcon />
					<span>{copy.cut}</span>
					<Command.Shortcut>⌘X</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<ClipboardPasteIcon />
					<span>{copy.paste}</span>
					<Command.Shortcut>⌘V</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<TrashIcon />
					<span>{copy.delete}</span>
					<Command.Shortcut>⌫</Command.Shortcut>
				</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={copy.view}>
				<Command.Item>
					<LayoutGridIcon />
					<span>{copy.gridView}</span>
				</Command.Item>
				<Command.Item>
					<ListIcon />
					<span>{copy.listView}</span>
				</Command.Item>
				<Command.Item>
					<ZoomInIcon />
					<span>{copy.zoomIn}</span>
					<Command.Shortcut>⌘+</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<ZoomOutIcon />
					<span>{copy.zoomOut}</span>
					<Command.Shortcut>⌘-</Command.Shortcut>
				</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={copy.account}>
				<Command.Item>
					<UserIcon />
					<span>{copy.profile}</span>
					<Command.Shortcut>⌘P</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<CreditCardIcon />
					<span>{copy.billing}</span>
					<Command.Shortcut>⌘B</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<SettingsIcon />
					<span>{copy.settings}</span>
					<Command.Shortcut>⌘S</Command.Shortcut>
				</Command.Item>
				<Command.Item>
					<BellIcon />
					<span>{copy.notifications}</span>
				</Command.Item>
				<Command.Item>
					<CircleQuestionMarkIcon />
					<span>{copy.helpSupport}</span>
				</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={copy.tools}>
				<Command.Item>
					<CalculatorIcon />
					<span>{copy.calculator}</span>
				</Command.Item>
				<Command.Item>
					<CalendarIcon />
					<span>{copy.calendar}</span>
				</Command.Item>
				<Command.Item>
					<ImageIcon />
					<span>{copy.imageEditor}</span>
				</Command.Item>
				<Command.Item>
					<CodeIcon />
					<span>{copy.codeEditor}</span>
				</Command.Item>
			</Command.Group>
		</Command.List>
	</Command.Dialog>
</div>
