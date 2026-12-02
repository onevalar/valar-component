<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Dialog">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open Dialog", "打开对话框")}</Button>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Menubar Example", "菜单栏示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Use the menubar below to see the menu options.",
						"使用下方菜单栏查看选项。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<Menubar.Root>
				<Menubar.Menu>
					<Menubar.Trigger>{previewCopy("File", "文件")}</Menubar.Trigger>
					<Menubar.Content>
						<Menubar.Item>
							<IconPlaceholder
								lucide="CopyIcon"
								tabler="IconCopy"
								hugeicons="CopyIcon"
								phosphor="CopyIcon"
								remixicon="RiFileCopyLine"
							/>
							{previewCopy("Copy", "复制")}
						</Menubar.Item>
						<Menubar.Item>
							<IconPlaceholder
								lucide="ScissorsIcon"
								tabler="IconCut"
								hugeicons="ScissorIcon"
								phosphor="ScissorsIcon"
								remixicon="RiScissorsLine"
							/>
							{previewCopy("Cut", "剪切")}
						</Menubar.Item>
						<Menubar.Item>
							<IconPlaceholder
								lucide="ClipboardPasteIcon"
								tabler="IconClipboard"
								hugeicons="ClipboardIcon"
								phosphor="ClipboardIcon"
								remixicon="RiClipboardLine"
							/>
							{previewCopy("Paste", "粘贴")}
						</Menubar.Item>
						<Menubar.Separator />
						<Menubar.Sub>
							<Menubar.SubTrigger>{previewCopy("More Options", "更多选项")}</Menubar.SubTrigger>
							<Menubar.SubContent>
								<Menubar.Item>{previewCopy("Save Page...", "保存网页…")}</Menubar.Item>
								<Menubar.Item>{previewCopy("Create Shortcut...", "创建快捷方式…")}</Menubar.Item>
								<Menubar.Item>{previewCopy("Name Window...", "为窗口命名…")}</Menubar.Item>
								<Menubar.Separator />
								<Menubar.Item>{previewCopy("Developer Tools", "开发者工具")}</Menubar.Item>
							</Menubar.SubContent>
						</Menubar.Sub>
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
				<Menubar.Menu>
					<Menubar.Trigger>{previewCopy("Edit", "编辑")}</Menubar.Trigger>
					<Menubar.Content>
						<Menubar.Item>
							{previewCopy("Undo", "撤销")}
							<Menubar.Shortcut>⌘Z</Menubar.Shortcut>
						</Menubar.Item>
						<Menubar.Item>
							{previewCopy("Redo", "重做")}
							<Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
						</Menubar.Item>
					</Menubar.Content>
				</Menubar.Menu>
			</Menubar.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
