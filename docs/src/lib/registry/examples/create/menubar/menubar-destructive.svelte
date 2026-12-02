<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Destructive">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("File", "文件")}</Menubar.Trigger>
			<Menubar.Content class="w-40">
				<Menubar.Item>
					<IconPlaceholder
						lucide="FileIcon"
						tabler="IconFile"
						hugeicons="FileIcon"
						phosphor="FileIcon"
						remixicon="RiFileLine"
					/>
					{previewCopy("New File", "新建文件")}
					<Menubar.Shortcut>⌘N</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="FolderIcon"
						tabler="IconFolder"
						hugeicons="FolderIcon"
						phosphor="FolderIcon"
						remixicon="RiFolderLine"
					/>
					{previewCopy("Open Folder", "打开文件夹")}
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item variant="destructive">
					<IconPlaceholder
						lucide="TrashIcon"
						tabler="IconTrash"
						hugeicons="DeleteIcon"
						phosphor="TrashIcon"
						remixicon="RiDeleteBinLine"
					/>
					{previewCopy("Delete File", "删除文件")}
					<Menubar.Shortcut>⌘⌫</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Account", "账户")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item>
					<IconPlaceholder
						lucide="UserIcon"
						tabler="IconUser"
						hugeicons="UserIcon"
						phosphor="UserIcon"
						remixicon="RiUserLine"
					/>
					{previewCopy("Profile", "个人资料")}
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="SettingsIcon"
						tabler="IconSettings"
						hugeicons="SettingsIcon"
						phosphor="GearIcon"
						remixicon="RiSettingsLine"
					/>
					{previewCopy("Settings", "设置")}
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item variant="destructive">
					<IconPlaceholder
						lucide="LogOutIcon"
						tabler="IconLogout"
						hugeicons="LogoutIcon"
						phosphor="SignOutIcon"
						remixicon="RiLogoutBoxLine"
					/>
					{previewCopy("Sign out", "退出登录")}
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item variant="destructive">
					<IconPlaceholder
						lucide="TrashIcon"
						tabler="IconTrash"
						hugeicons="DeleteIcon"
						phosphor="TrashIcon"
						remixicon="RiDeleteBinLine"
					/>
					{previewCopy("Delete", "删除")}
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
