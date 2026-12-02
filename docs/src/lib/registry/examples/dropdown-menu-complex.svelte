<script lang="ts">
	import BellIcon from "@lucide/svelte/icons/bell";
	import CircleQuestionMarkIcon from "@lucide/svelte/icons/circle-question-mark";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import EyeIcon from "@lucide/svelte/icons/eye";
	import FileIcon from "@lucide/svelte/icons/file";
	import FileCodeIcon from "@lucide/svelte/icons/file-code";
	import FileTextIcon from "@lucide/svelte/icons/file-text";
	import FolderIcon from "@lucide/svelte/icons/folder";
	import FolderOpenIcon from "@lucide/svelte/icons/folder-open";
	import FolderSearchIcon from "@lucide/svelte/icons/folder-search";
	import KeyboardIcon from "@lucide/svelte/icons/keyboard";
	import LanguagesIcon from "@lucide/svelte/icons/languages";
	import LogOutIcon from "@lucide/svelte/icons/log-out";
	import MailIcon from "@lucide/svelte/icons/mail";
	import MonitorIcon from "@lucide/svelte/icons/monitor";
	import MoonIcon from "@lucide/svelte/icons/moon";
	import PaletteIcon from "@lucide/svelte/icons/palette";
	import LayoutIcon from "@lucide/svelte/icons/panels-top-left";
	import SaveIcon from "@lucide/svelte/icons/save";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import ShieldIcon from "@lucide/svelte/icons/shield";
	import SunIcon from "@lucide/svelte/icons/sun";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		complexMenu: "Complex Menu",
		file: "File",
		newFile: "New File",
		newFolder: "New Folder",
		openRecent: "Open Recent",
		recentProjects: "Recent Projects",
		projectAlpha: "Project Alpha",
		projectBeta: "Project Beta",
		moreProjects: "More Projects",
		projectGamma: "Project Gamma",
		projectDelta: "Project Delta",
		browse: "Browse...",
		save: "Save",
		export: "Export",
		view: "View",
		showSidebar: "Show Sidebar",
		showStatusBar: "Show Status Bar",
		theme: "Theme",
		appearance: "Appearance",
		light: "Light",
		dark: "Dark",
		system: "System",
		account: "Account",
		profile: "Profile",
		billing: "Billing",
		settings: "Settings",
		preferences: "Preferences",
		keyboardShortcuts: "Keyboard Shortcuts",
		language: "Language",
		notifications: "Notifications",
		notificationTypes: "Notification Types",
		pushNotifications: "Push Notifications",
		emailNotifications: "Email Notifications",
		privacySecurity: "Privacy & Security",
		helpSupport: "Help & Support",
		documentation: "Documentation",
		signOut: "Sign Out",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let notifications = $state({
		email: true,
		sms: false,
		push: true,
	});
	let theme = $state("light");
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>
		{copy.complexMenu}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-44">
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.file}</DropdownMenu.Label>
			<DropdownMenu.Item>
				<FileIcon />
				{copy.newFile}
				<DropdownMenu.Shortcut>⌘N</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<FolderIcon />
				{copy.newFolder}
				<DropdownMenu.Shortcut>⇧⌘N</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					<FolderOpenIcon />
					{copy.openRecent}
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Group>
						<DropdownMenu.Label>{copy.recentProjects}</DropdownMenu.Label>
						<DropdownMenu.Item>
							<FileCodeIcon />
							{copy.projectAlpha}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<FileCodeIcon />
							{copy.projectBeta}
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<EllipsisIcon />
								{copy.moreProjects}
							</DropdownMenu.SubTrigger>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item>
									<FileCodeIcon />
									{copy.projectGamma}
								</DropdownMenu.Item>
								<DropdownMenu.Item>
									<FileCodeIcon />
									{copy.projectDelta}
								</DropdownMenu.Item>
							</DropdownMenu.SubContent>
						</DropdownMenu.Sub>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							<FolderSearchIcon />
							{copy.browse}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>
				<SaveIcon />
				{copy.save}
				<DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<DownloadIcon />
				{copy.export}
				<DropdownMenu.Shortcut>⇧⌘E</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.view}</DropdownMenu.Label>
			<DropdownMenu.CheckboxItem bind:checked={notifications.email}>
				<EyeIcon />
				{copy.showSidebar}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem bind:checked={notifications.sms}>
				<LayoutIcon />
				{copy.showStatusBar}
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					<PaletteIcon />
					{copy.theme}
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Group>
						<DropdownMenu.Label>{copy.appearance}</DropdownMenu.Label>
						<DropdownMenu.RadioGroup bind:value={theme}>
							<DropdownMenu.RadioItem value="light">
								<SunIcon />
								{copy.light}
							</DropdownMenu.RadioItem>
							<DropdownMenu.RadioItem value="dark">
								<MoonIcon />
								{copy.dark}
							</DropdownMenu.RadioItem>
							<DropdownMenu.RadioItem value="system">
								<MonitorIcon />
								{copy.system}
							</DropdownMenu.RadioItem>
						</DropdownMenu.RadioGroup>
					</DropdownMenu.Group>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Label>{copy.account}</DropdownMenu.Label>
			<DropdownMenu.Item>
				<UserIcon />
				{copy.profile}
				<DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<CreditCardIcon />
				{copy.billing}
			</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>
					<SettingsIcon />
					{copy.settings}
				</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Group>
						<DropdownMenu.Label>{copy.preferences}</DropdownMenu.Label>
						<DropdownMenu.Item>
							<KeyboardIcon />
							{copy.keyboardShortcuts}
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<LanguagesIcon />
							{copy.language}
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<BellIcon />
								{copy.notifications}
							</DropdownMenu.SubTrigger>
							<DropdownMenu.SubContent>
								<DropdownMenu.Group>
									<DropdownMenu.Label>{copy.notificationTypes}</DropdownMenu.Label>
									<DropdownMenu.CheckboxItem bind:checked={notifications.push}>
										<BellIcon />
										{copy.pushNotifications}
									</DropdownMenu.CheckboxItem>
									<DropdownMenu.CheckboxItem bind:checked={notifications.email}>
										<MailIcon />
										{copy.emailNotifications}
									</DropdownMenu.CheckboxItem>
								</DropdownMenu.Group>
							</DropdownMenu.SubContent>
						</DropdownMenu.Sub>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							<ShieldIcon />
							{copy.privacySecurity}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item>
				<CircleQuestionMarkIcon />
				{copy.helpSupport}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<FileTextIcon />
				{copy.documentation}
			</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item variant="destructive">
				<LogOutIcon />
				{copy.signOut}
				<DropdownMenu.Shortcut>⇧⌘Q</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
