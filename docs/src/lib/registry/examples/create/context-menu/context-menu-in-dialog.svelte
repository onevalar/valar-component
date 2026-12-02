<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let open = $state(false);
</script>

<Example title="In Dialog">
	<Dialog.Root bind:open>
		<Dialog.Trigger class={buttonVariants({ variant: "outline" })}
			>{previewCopy("Open Dialog", "打开对话框")}</Dialog.Trigger
		>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Context Menu Example", "右键菜单示例")}</Dialog.Title>
				<Dialog.Description>
					{previewCopy(
						"Right click on the area below to see the context menu.",
						"在下方区域点击右键，查看右键菜单。"
					)}
				</Dialog.Description>
			</Dialog.Header>
			<ContextMenu.Root>
				<ContextMenu.Trigger
					class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
				>
					{previewCopy("Right click here", "在此处点击右键")}
				</ContextMenu.Trigger>
				<ContextMenu.Content>
					<ContextMenu.Group>
						<ContextMenu.Item>
							<IconPlaceholder
								lucide="CopyIcon"
								tabler="IconCopy"
								hugeicons="CopyIcon"
								phosphor="CopyIcon"
								remixicon="RiFileCopyLine"
							/>
							{previewCopy("Copy", "复制")}
						</ContextMenu.Item>
						<ContextMenu.Item>
							<IconPlaceholder
								lucide="ScissorsIcon"
								tabler="IconCut"
								hugeicons="ScissorIcon"
								phosphor="ScissorsIcon"
								remixicon="RiScissorsLine"
							/>
							{previewCopy("Cut", "剪切")}
						</ContextMenu.Item>
						<ContextMenu.Item>
							<IconPlaceholder
								lucide="ClipboardPasteIcon"
								tabler="IconClipboard"
								hugeicons="ClipboardIcon"
								phosphor="ClipboardIcon"
								remixicon="RiClipboardLine"
							/>
							{previewCopy("Paste", "粘贴")}
						</ContextMenu.Item>
					</ContextMenu.Group>
					<ContextMenu.Separator />
					<ContextMenu.Sub>
						<ContextMenu.SubTrigger
							>{previewCopy("More Options", "更多选项")}</ContextMenu.SubTrigger
						>
						<ContextMenu.SubContent>
							<ContextMenu.Group>
								<ContextMenu.Item>{previewCopy("Save Page...", "保存网页…")}</ContextMenu.Item>
								<ContextMenu.Item
									>{previewCopy("Create Shortcut...", "创建快捷方式…")}</ContextMenu.Item
								>
								<ContextMenu.Item>{previewCopy("Name Window...", "为窗口命名…")}</ContextMenu.Item>
							</ContextMenu.Group>
							<ContextMenu.Separator />
							<ContextMenu.Group>
								<ContextMenu.Item>{previewCopy("Developer Tools", "开发者工具")}</ContextMenu.Item>
							</ContextMenu.Group>
						</ContextMenu.SubContent>
					</ContextMenu.Sub>
					<ContextMenu.Separator />
					<ContextMenu.Group>
						<ContextMenu.Item variant="destructive">
							<IconPlaceholder
								lucide="TrashIcon"
								tabler="IconTrash"
								hugeicons="DeleteIcon"
								phosphor="TrashIcon"
								remixicon="RiDeleteBinLine"
							/>
							{previewCopy("Delete", "删除")}
						</ContextMenu.Item>
					</ContextMenu.Group>
				</ContextMenu.Content>
			</ContextMenu.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
