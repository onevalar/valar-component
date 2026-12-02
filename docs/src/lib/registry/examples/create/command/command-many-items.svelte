<script lang="ts">
	import * as Command from "$lib/registry/ui/command/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="Many Groups & Items">
	<div class="flex flex-col gap-4">
		<Button onclick={() => (open = true)} variant="outline" class="w-fit"
			>{previewCopy("Open Menu", "打开菜单")}</Button
		>
		<Command.Dialog
			title={previewCopy("Command palette", "命令面板")}
			description={previewCopy("Search for a command to run", "搜索要执行的命令")}
			label={previewCopy("Commands", "命令")}
			bind:open
		>
			<Command.Input placeholder={previewCopy("Type a command or search...", "输入命令或搜索…")} />
			<Command.List aria-label={previewCopy("Suggestions", "建议")}>
				<Command.Empty>{previewCopy("No results found.", "未找到结果。")}</Command.Empty>
				<Command.Group value="navigation" heading={previewCopy("Navigation", "导航")}>
					<Command.Item value="Home ⌘H" keywords={[previewCopy("Home", "首页")]}>
						<IconPlaceholder
							lucide="HomeIcon"
							tabler="IconHome"
							hugeicons="HomeIcon"
							phosphor="HouseIcon"
							remixicon="RiHomeLine"
						/>
						<span>{previewCopy("Home", "首页")}</span>
						<Command.Shortcut>⌘H</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Inbox ⌘I" keywords={[previewCopy("Inbox", "收件箱")]}>
						<IconPlaceholder
							lucide="InboxIcon"
							tabler="IconInbox"
							hugeicons="InboxIcon"
							phosphor="TrayIcon"
							remixicon="RiInboxLine"
						/>
						<span>{previewCopy("Inbox", "收件箱")}</span>
						<Command.Shortcut>⌘I</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Documents ⌘D" keywords={[previewCopy("Documents", "文档")]}>
						<IconPlaceholder
							lucide="FileTextIcon"
							tabler="IconFileText"
							hugeicons="File02Icon"
							phosphor="FileTextIcon"
							remixicon="RiFileTextLine"
						/>
						<span>{previewCopy("Documents", "文档")}</span>
						<Command.Shortcut>⌘D</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Folders ⌘F" keywords={[previewCopy("Folders", "文件夹")]}>
						<IconPlaceholder
							lucide="FolderIcon"
							tabler="IconFolder"
							hugeicons="FolderIcon"
							phosphor="FolderIcon"
							remixicon="RiFolderLine"
						/>
						<span>{previewCopy("Folders", "文件夹")}</span>
						<Command.Shortcut>⌘F</Command.Shortcut>
					</Command.Item>
				</Command.Group>
				<Command.Separator />
				<Command.Group value="actions" heading={previewCopy("Actions", "操作")}>
					<Command.Item value="New File ⌘N" keywords={[previewCopy("New File", "新建文件")]}>
						<IconPlaceholder
							lucide="PlusIcon"
							tabler="IconPlus"
							hugeicons="PlusSignIcon"
							phosphor="PlusIcon"
							remixicon="RiAddLine"
						/>
						<span>{previewCopy("New File", "新建文件")}</span>
						<Command.Shortcut>⌘N</Command.Shortcut>
					</Command.Item>
					<Command.Item value="New Folder ⇧⌘N" keywords={[previewCopy("New Folder", "新建文件夹")]}>
						<IconPlaceholder
							lucide="FolderPlusIcon"
							tabler="IconFolderPlus"
							hugeicons="FolderAddIcon"
							phosphor="FolderPlusIcon"
							remixicon="RiFolderAddLine"
						/>
						<span>{previewCopy("New Folder", "新建文件夹")}</span>
						<Command.Shortcut>⇧⌘N</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Copy ⌘C" keywords={[previewCopy("Copy", "复制")]}>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
						<span>{previewCopy("Copy", "复制")}</span>
						<Command.Shortcut>⌘C</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Cut ⌘X" keywords={[previewCopy("Cut", "剪切")]}>
						<IconPlaceholder
							lucide="ScissorsIcon"
							tabler="IconCut"
							hugeicons="ScissorIcon"
							phosphor="ScissorsIcon"
							remixicon="RiScissorsLine"
						/>
						<span>{previewCopy("Cut", "剪切")}</span>
						<Command.Shortcut>⌘X</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Paste ⌘V" keywords={[previewCopy("Paste", "粘贴")]}>
						<IconPlaceholder
							lucide="ClipboardPasteIcon"
							tabler="IconClipboard"
							hugeicons="ClipboardIcon"
							phosphor="ClipboardIcon"
							remixicon="RiClipboardLine"
						/>
						<span>{previewCopy("Paste", "粘贴")}</span>
						<Command.Shortcut>⌘V</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Delete ⌫" keywords={[previewCopy("Delete", "删除")]}>
						<IconPlaceholder
							lucide="TrashIcon"
							tabler="IconTrash"
							hugeicons="DeleteIcon"
							phosphor="TrashIcon"
							remixicon="RiDeleteBinLine"
						/>
						<span>{previewCopy("Delete", "删除")}</span>
						<Command.Shortcut>⌫</Command.Shortcut>
					</Command.Item>
				</Command.Group>
				<Command.Separator />
				<Command.Group value="view" heading={previewCopy("View", "视图")}>
					<Command.Item value="Grid View" keywords={[previewCopy("Grid View", "网格视图")]}>
						<IconPlaceholder
							lucide="LayoutGridIcon"
							tabler="IconLayoutGrid"
							hugeicons="GridIcon"
							phosphor="GridFourIcon"
							remixicon="RiGridLine"
						/>
						<span>{previewCopy("Grid View", "网格视图")}</span>
					</Command.Item>
					<Command.Item value="List View" keywords={[previewCopy("List View", "列表视图")]}>
						<IconPlaceholder
							lucide="ListIcon"
							tabler="IconList"
							hugeicons="Menu05Icon"
							phosphor="ListIcon"
							remixicon="RiListUnordered"
						/>
						<span>{previewCopy("List View", "列表视图")}</span>
					</Command.Item>
					<Command.Item value="Zoom In ⌘+" keywords={[previewCopy("Zoom In", "放大")]}>
						<IconPlaceholder
							lucide="ZoomInIcon"
							tabler="IconZoomIn"
							hugeicons="ZoomInAreaIcon"
							phosphor="MagnifyingGlassPlusIcon"
							remixicon="RiZoomInLine"
						/>
						<span>{previewCopy("Zoom In", "放大")}</span>
						<Command.Shortcut>⌘+</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Zoom Out ⌘-" keywords={[previewCopy("Zoom Out", "缩小")]}>
						<IconPlaceholder
							lucide="ZoomOutIcon"
							tabler="IconZoomOut"
							hugeicons="ZoomOutAreaIcon"
							phosphor="MagnifyingGlassMinusIcon"
							remixicon="RiSearchEyeLine"
						/>
						<span>{previewCopy("Zoom Out", "缩小")}</span>
						<Command.Shortcut>⌘-</Command.Shortcut>
					</Command.Item>
				</Command.Group>
				<Command.Separator />
				<Command.Group value="account" heading={previewCopy("Account", "账户")}>
					<Command.Item value="Profile ⌘P" keywords={[previewCopy("Profile", "个人资料")]}>
						<IconPlaceholder
							lucide="UserIcon"
							tabler="IconUser"
							hugeicons="UserIcon"
							phosphor="UserIcon"
							remixicon="RiUserLine"
						/>
						<span>{previewCopy("Profile", "个人资料")}</span>
						<Command.Shortcut>⌘P</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Billing ⌘B" keywords={[previewCopy("Billing", "账单")]}>
						<IconPlaceholder
							lucide="CreditCardIcon"
							tabler="IconCreditCard"
							hugeicons="CreditCardIcon"
							phosphor="CreditCardIcon"
							remixicon="RiBankCardLine"
						/>
						<span>{previewCopy("Billing", "账单")}</span>
						<Command.Shortcut>⌘B</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Settings ⌘S" keywords={[previewCopy("Settings", "设置")]}>
						<IconPlaceholder
							lucide="SettingsIcon"
							tabler="IconSettings"
							hugeicons="SettingsIcon"
							phosphor="GearIcon"
							remixicon="RiSettingsLine"
						/>
						<span>{previewCopy("Settings", "设置")}</span>
						<Command.Shortcut>⌘S</Command.Shortcut>
					</Command.Item>
					<Command.Item value="Notifications" keywords={[previewCopy("Notifications", "通知")]}>
						<IconPlaceholder
							lucide="BellIcon"
							tabler="IconBell"
							hugeicons="NotificationIcon"
							phosphor="BellIcon"
							remixicon="RiNotificationLine"
						/>
						<span>{previewCopy("Notifications", "通知")}</span>
					</Command.Item>
					<Command.Item
						value="Help & Support"
						keywords={[previewCopy("Help & Support", "帮助与支持")]}
					>
						<IconPlaceholder
							lucide="HelpCircleIcon"
							tabler="IconHelpCircle"
							hugeicons="HelpCircleIcon"
							phosphor="QuestionIcon"
							remixicon="RiQuestionLine"
						/>
						<span>{previewCopy("Help & Support", "帮助与支持")}</span>
					</Command.Item>
				</Command.Group>
				<Command.Separator />
				<Command.Group value="tools" heading={previewCopy("Tools", "工具")}>
					<Command.Item value="Calculator" keywords={[previewCopy("Calculator", "计算器")]}>
						<IconPlaceholder
							lucide="CalculatorIcon"
							tabler="IconCalculator"
							hugeicons="CalculatorIcon"
							phosphor="CalculatorIcon"
							remixicon="RiCalculatorLine"
						/>
						<span>{previewCopy("Calculator", "计算器")}</span>
					</Command.Item>
					<Command.Item value="Calendar" keywords={[previewCopy("Calendar", "日历")]}>
						<IconPlaceholder
							lucide="CalendarIcon"
							tabler="IconCalendar"
							hugeicons="CalendarIcon"
							phosphor="CalendarBlankIcon"
							remixicon="RiCalendarLine"
						/>
						<span>{previewCopy("Calendar", "日历")}</span>
					</Command.Item>
					<Command.Item value="Image Editor" keywords={[previewCopy("Image Editor", "图像编辑器")]}>
						<IconPlaceholder
							lucide="ImageIcon"
							tabler="IconPhoto"
							hugeicons="ImageIcon"
							phosphor="ImageIcon"
							remixicon="RiImageLine"
						/>
						<span>{previewCopy("Image Editor", "图像编辑器")}</span>
					</Command.Item>
					<Command.Item value="Code Editor" keywords={[previewCopy("Code Editor", "代码编辑器")]}>
						<IconPlaceholder
							lucide="CodeIcon"
							tabler="IconCode"
							hugeicons="CodeIcon"
							phosphor="CodeIcon"
							remixicon="RiCodeLine"
						/>
						<span>{previewCopy("Code Editor", "代码编辑器")}</span>
					</Command.Item>
				</Command.Group>
			</Command.List>
		</Command.Dialog>
	</div>
</Example>
