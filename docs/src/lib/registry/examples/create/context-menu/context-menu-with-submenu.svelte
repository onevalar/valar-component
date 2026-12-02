<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Submenu">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.Item>
					{previewCopy("Copy", "复制")}
					<ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
				</ContextMenu.Item>
				<ContextMenu.Item>
					{previewCopy("Cut", "剪切")}
					<ContextMenu.Shortcut>⌘X</ContextMenu.Shortcut>
				</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger>{previewCopy("More Tools", "更多工具")}</ContextMenu.SubTrigger>
				<ContextMenu.SubContent>
					<ContextMenu.Group>
						<ContextMenu.Item>{previewCopy("Save Page...", "保存网页…")}</ContextMenu.Item>
						<ContextMenu.Item>{previewCopy("Create Shortcut...", "创建快捷方式…")}</ContextMenu.Item
						>
						<ContextMenu.Item>{previewCopy("Name Window...", "为窗口命名…")}</ContextMenu.Item>
					</ContextMenu.Group>
					<ContextMenu.Separator />
					<ContextMenu.Group>
						<ContextMenu.Item>{previewCopy("Developer Tools", "开发者工具")}</ContextMenu.Item>
					</ContextMenu.Group>
					<ContextMenu.Separator />
					<ContextMenu.Group>
						<ContextMenu.Item variant="destructive"
							>{previewCopy("Delete", "删除")}</ContextMenu.Item
						>
					</ContextMenu.Group>
				</ContextMenu.SubContent>
			</ContextMenu.Sub>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
