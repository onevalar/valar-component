<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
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
				<Dialog.Title>{previewCopy("Dropdown Menu Example", "下拉菜单示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Click the button below to see the dropdown menu.",
						"点击下方按钮，查看下拉菜单。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="w-fit" {...props}
							>{previewCopy("Open Menu", "打开菜单")}</Button
						>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content>
					<DropdownMenu.Item>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
						{previewCopy("Copy", "复制")}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<IconPlaceholder
							lucide="ScissorsIcon"
							tabler="IconCut"
							hugeicons="ScissorIcon"
							phosphor="ScissorsIcon"
							remixicon="RiScissorsLine"
						/>
						{previewCopy("Cut", "剪切")}
					</DropdownMenu.Item>
					<DropdownMenu.Item>
						<IconPlaceholder
							lucide="ClipboardPasteIcon"
							tabler="IconClipboard"
							hugeicons="ClipboardIcon"
							phosphor="ClipboardIcon"
							remixicon="RiClipboardLine"
						/>
						{previewCopy("Paste", "粘贴")}
					</DropdownMenu.Item>
					<DropdownMenu.Separator />
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger
							>{previewCopy("More Options", "更多选项")}</DropdownMenu.SubTrigger
						>
						<DropdownMenu.Portal>
							<DropdownMenu.SubContent>
								<DropdownMenu.Item>{previewCopy("Save Page...", "保存网页…")}</DropdownMenu.Item>
								<DropdownMenu.Item
									>{previewCopy("Create Shortcut...", "创建快捷方式…")}</DropdownMenu.Item
								>
								<DropdownMenu.Item>{previewCopy("Name Window...", "为窗口命名…")}</DropdownMenu.Item
								>
								<DropdownMenu.Separator />
								<DropdownMenu.Item>{previewCopy("Developer Tools", "开发者工具")}</DropdownMenu.Item
								>
							</DropdownMenu.SubContent>
						</DropdownMenu.Portal>
					</DropdownMenu.Sub>
					<DropdownMenu.Separator />
					<DropdownMenu.Item variant="destructive">
						<IconPlaceholder
							lucide="TrashIcon"
							tabler="IconTrash"
							hugeicons="DeleteIcon"
							phosphor="TrashIcon"
							remixicon="RiDeleteBinLine"
						/>
						{previewCopy("Delete", "删除")}
					</DropdownMenu.Item>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
