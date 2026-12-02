<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let notifications = $state({
		email: true,
		sms: false,
		push: true,
	});
	let theme = $state("light");
</script>

<Example title="Complex">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Complex Menu", "多级菜单")}</Button
				>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content class="style-valar:w-48">
			<DropdownMenu.Group>
				<DropdownMenu.Label>{previewCopy("File", "文件")}</DropdownMenu.Label>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="FileIcon"
						tabler="IconFile"
						hugeicons="FileIcon"
						phosphor="FileIcon"
						remixicon="RiFileLine"
					/>
					{previewCopy("New File", "新建文件")}
					<DropdownMenu.Shortcut>⌘N</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="FolderIcon"
						tabler="IconFolder"
						hugeicons="FolderIcon"
						phosphor="FolderIcon"
						remixicon="RiFolderLine"
					/>
					{previewCopy("New Folder", "新建文件夹")}
					<DropdownMenu.Shortcut>⇧⌘N</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger>
						<IconPlaceholder
							lucide="FolderOpenIcon"
							tabler="IconFolderOpen"
							hugeicons="FolderOpenIcon"
							phosphor="FolderOpenIcon"
							remixicon="RiFolderOpenLine"
						/>
						{previewCopy("Open Recent", "打开最近使用的项目")}
					</DropdownMenu.SubTrigger>
					<DropdownMenu.Portal>
						<DropdownMenu.SubContent>
							<DropdownMenu.Group>
								<DropdownMenu.Label
									>{previewCopy("Recent Projects", "最近使用的项目")}</DropdownMenu.Label
								>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="FileCodeIcon"
										tabler="IconFileCode"
										hugeicons="CodeIcon"
										phosphor="CodeIcon"
										remixicon="RiFileCodeLine"
									/>
									{previewCopy("Project Alpha", "项目 Alpha")}
								</DropdownMenu.Item>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="FileCodeIcon"
										tabler="IconFileCode"
										hugeicons="CodeIcon"
										phosphor="CodeIcon"
										remixicon="RiFileCodeLine"
									/>
									{previewCopy("Project Beta", "项目 Beta")}
								</DropdownMenu.Item>
								<DropdownMenu.Sub>
									<DropdownMenu.SubTrigger>
										<IconPlaceholder
											lucide="MoreHorizontalIcon"
											tabler="IconDots"
											hugeicons="MoreHorizontalCircle01Icon"
											phosphor="DotsThreeOutlineIcon"
											remixicon="RiMoreLine"
										/>
										{previewCopy("More Projects", "更多项目")}
									</DropdownMenu.SubTrigger>
									<DropdownMenu.Portal>
										<DropdownMenu.SubContent>
											<DropdownMenu.Item>
												<IconPlaceholder
													lucide="FileCodeIcon"
													tabler="IconFileCode"
													hugeicons="CodeIcon"
													phosphor="FileCodeIcon"
													remixicon="RiFileCodeLine"
												/>
												{previewCopy("Project Gamma", "项目 Gamma")}
											</DropdownMenu.Item>
											<DropdownMenu.Item>
												<IconPlaceholder
													lucide="FileCodeIcon"
													tabler="IconFileCode"
													hugeicons="CodeIcon"
													phosphor="FileCodeIcon"
													remixicon="RiFileCodeLine"
												/>
												{previewCopy("Project Delta", "项目 Delta")}
											</DropdownMenu.Item>
										</DropdownMenu.SubContent>
									</DropdownMenu.Portal>
								</DropdownMenu.Sub>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="FolderSearchIcon"
										tabler="IconFolderSearch"
										hugeicons="SearchIcon"
										phosphor="MagnifyingGlassIcon"
										remixicon="RiSearchLine"
									/>
									{previewCopy("Browse...", "浏览…")}
								</DropdownMenu.Item>
							</DropdownMenu.Group>
						</DropdownMenu.SubContent>
					</DropdownMenu.Portal>
				</DropdownMenu.Sub>
				<DropdownMenu.Separator />
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="SaveIcon"
						tabler="IconDeviceFloppy"
						hugeicons="FloppyDiskIcon"
						phosphor="FloppyDiskIcon"
						remixicon="RiSaveLine"
					/>
					{previewCopy("Save", "保存")}
					<DropdownMenu.Shortcut>⌘S</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="DownloadIcon"
						tabler="IconDownload"
						hugeicons="DownloadIcon"
						phosphor="DownloadIcon"
						remixicon="RiDownloadLine"
					/>
					{previewCopy("Export", "导出")}
					<DropdownMenu.Shortcut>⇧⌘E</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Label>{previewCopy("View", "视图")}</DropdownMenu.Label>
				<DropdownMenu.CheckboxItem
					checked={notifications.email}
					onCheckedChange={(checked) =>
						(notifications = { ...notifications, email: checked === true })}
				>
					<IconPlaceholder
						lucide="EyeIcon"
						tabler="IconEye"
						hugeicons="EyeIcon"
						phosphor="EyeIcon"
						remixicon="RiEyeLine"
					/>
					{previewCopy("Show Sidebar", "显示侧边栏")}
				</DropdownMenu.CheckboxItem>
				<DropdownMenu.CheckboxItem
					checked={notifications.sms}
					onCheckedChange={(checked) =>
						(notifications = { ...notifications, sms: checked === true })}
				>
					<IconPlaceholder
						lucide="LayoutIcon"
						tabler="IconLayout"
						hugeicons="LayoutIcon"
						phosphor="LayoutIcon"
						remixicon="RiLayoutLine"
					/>
					{previewCopy("Show Status Bar", "显示状态栏")}
				</DropdownMenu.CheckboxItem>
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger>
						<IconPlaceholder
							lucide="PaletteIcon"
							tabler="IconPalette"
							hugeicons="PaintBoardIcon"
							phosphor="PaletteIcon"
							remixicon="RiPaletteLine"
						/>
						{previewCopy("Theme", "主题")}
					</DropdownMenu.SubTrigger>
					<DropdownMenu.Portal>
						<DropdownMenu.SubContent>
							<DropdownMenu.Group>
								<DropdownMenu.Label>{previewCopy("Appearance", "外观")}</DropdownMenu.Label>
								<DropdownMenu.RadioGroup bind:value={theme}>
									<DropdownMenu.RadioItem value="light">
										<IconPlaceholder
											lucide="SunIcon"
											tabler="IconSun"
											hugeicons="SunIcon"
											phosphor="SunIcon"
											remixicon="RiSunLine"
										/>
										{previewCopy("Light", "浅色")}
									</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="dark">
										<IconPlaceholder
											lucide="MoonIcon"
											tabler="IconMoon"
											hugeicons="MoonIcon"
											phosphor="MoonIcon"
											remixicon="RiMoonLine"
										/>
										{previewCopy("Dark", "深色")}
									</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="system">
										<IconPlaceholder
											lucide="MonitorIcon"
											tabler="IconDeviceDesktop"
											hugeicons="ComputerIcon"
											phosphor="MonitorIcon"
											remixicon="RiComputerLine"
										/>
										{previewCopy("System", "跟随系统")}
									</DropdownMenu.RadioItem>
								</DropdownMenu.RadioGroup>
							</DropdownMenu.Group>
						</DropdownMenu.SubContent>
					</DropdownMenu.Portal>
				</DropdownMenu.Sub>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Label>{previewCopy("Account", "账户")}</DropdownMenu.Label>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="UserIcon"
						tabler="IconUser"
						hugeicons="UserIcon"
						phosphor="UserIcon"
						remixicon="RiUserLine"
					/>
					{previewCopy("Profile", "个人资料")}
					<DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="CreditCardIcon"
						tabler="IconCreditCard"
						hugeicons="CreditCardIcon"
						phosphor="CreditCardIcon"
						remixicon="RiBankCardLine"
					/>
					{previewCopy("Billing", "账单")}
				</DropdownMenu.Item>
				<DropdownMenu.Sub>
					<DropdownMenu.SubTrigger>
						<IconPlaceholder
							lucide="SettingsIcon"
							tabler="IconSettings"
							hugeicons="SettingsIcon"
							phosphor="GearIcon"
							remixicon="RiSettingsLine"
						/>
						{previewCopy("Settings", "设置")}
					</DropdownMenu.SubTrigger>
					<DropdownMenu.Portal>
						<DropdownMenu.SubContent>
							<DropdownMenu.Group>
								<DropdownMenu.Label>{previewCopy("Preferences", "偏好设置")}</DropdownMenu.Label>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="KeyboardIcon"
										tabler="IconKeyboard"
										hugeicons="KeyboardIcon"
										phosphor="KeyboardIcon"
										remixicon="RiKeyboardLine"
									/>
									{previewCopy("Keyboard Shortcuts", "键盘快捷键")}
								</DropdownMenu.Item>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="LanguagesIcon"
										tabler="IconLanguage"
										hugeicons="LanguageCircleIcon"
										phosphor="TranslateIcon"
										remixicon="RiTranslate"
									/>
									{previewCopy("Language", "语言")}
								</DropdownMenu.Item>
								<DropdownMenu.Sub>
									<DropdownMenu.SubTrigger>
										<IconPlaceholder
											lucide="BellIcon"
											tabler="IconBell"
											hugeicons="NotificationIcon"
											phosphor="BellIcon"
											remixicon="RiNotificationLine"
										/>
										{previewCopy("Notifications", "通知")}
									</DropdownMenu.SubTrigger>
									<DropdownMenu.Portal>
										<DropdownMenu.SubContent>
											<DropdownMenu.Group>
												<DropdownMenu.Label
													>{previewCopy("Notification Types", "通知类型")}</DropdownMenu.Label
												>
												<DropdownMenu.CheckboxItem
													checked={notifications.push}
													onCheckedChange={(checked) =>
														(notifications = {
															...notifications,
															push: checked === true,
														})}
												>
													<IconPlaceholder
														lucide="BellIcon"
														tabler="IconBell"
														hugeicons="NotificationIcon"
														phosphor="BellIcon"
														remixicon="RiNotificationLine"
													/>
													{previewCopy("Push Notifications", "推送通知")}
												</DropdownMenu.CheckboxItem>
												<DropdownMenu.CheckboxItem
													checked={notifications.email}
													onCheckedChange={(checked) =>
														(notifications = {
															...notifications,
															email: checked === true,
														})}
												>
													<IconPlaceholder
														lucide="MailIcon"
														tabler="IconMail"
														hugeicons="MailIcon"
														phosphor="EnvelopeIcon"
														remixicon="RiMailLine"
													/>
													{previewCopy("Email Notifications", "邮件通知")}
												</DropdownMenu.CheckboxItem>
											</DropdownMenu.Group>
										</DropdownMenu.SubContent>
									</DropdownMenu.Portal>
								</DropdownMenu.Sub>
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Group>
								<DropdownMenu.Item>
									<IconPlaceholder
										lucide="ShieldIcon"
										tabler="IconShield"
										hugeicons="ShieldIcon"
										phosphor="ShieldIcon"
										remixicon="RiShieldLine"
									/>
									{previewCopy("Privacy & Security", "隐私与安全")}
								</DropdownMenu.Item>
							</DropdownMenu.Group>
						</DropdownMenu.SubContent>
					</DropdownMenu.Portal>
				</DropdownMenu.Sub>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="HelpCircleIcon"
						tabler="IconHelpCircle"
						hugeicons="HelpCircleIcon"
						phosphor="QuestionIcon"
						remixicon="RiQuestionLine"
					/>
					{previewCopy("Help & Support", "帮助与支持")}
				</DropdownMenu.Item>
				<DropdownMenu.Item>
					<IconPlaceholder
						lucide="FileTextIcon"
						tabler="IconFileText"
						hugeicons="File01Icon"
						phosphor="FileTextIcon"
						remixicon="RiFileTextLine"
					/>
					{previewCopy("Documentation", "文档")}
				</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item variant="destructive">
					<IconPlaceholder
						lucide="LogOutIcon"
						tabler="IconLogout"
						hugeicons="LogoutIcon"
						phosphor="SignOutIcon"
						remixicon="RiLogoutBoxLine"
					/>
					{previewCopy("Sign Out", "退出登录")}
					<DropdownMenu.Shortcut>⇧⌘Q</DropdownMenu.Shortcut>
				</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
