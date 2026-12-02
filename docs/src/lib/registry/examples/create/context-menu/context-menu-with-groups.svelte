<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Groups, Labels & Separators">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.Label>{previewCopy("File", "文件")}</ContextMenu.Label>
				<ContextMenu.Item>
					{previewCopy("New File", "新建文件")}
					<ContextMenu.Shortcut>⌘N</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Open File", "打开文件")}
					<ContextMenu.Shortcut>⌘O</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Save", "保存")}
					<ContextMenu.Shortcut>⌘S</ContextMenu.Shortcut>
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Label>{previewCopy("Edit", "编辑")}</ContextMenu.Label>
				<ContextMenu.Item>
					{previewCopy("Undo", "撤销")}
					<ContextMenu.Shortcut>⌘Z</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Redo", "重做")}
					<ContextMenu.Shortcut>⇧⌘Z</ContextMenu.Shortcut>
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Item>
					{previewCopy("Cut", "剪切")}
					<ContextMenu.Shortcut>⌘X</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Copy", "复制")}
					<ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Paste", "粘贴")}
					<ContextMenu.Shortcut>⌘V</ContextMenu.Shortcut>
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Item variant="destructive">
					{previewCopy("Delete", "删除")}
					<ContextMenu.Shortcut>⌫</ContextMenu.Shortcut>
				</ContextMenu.Item>
			</ContextMenu.Group>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
