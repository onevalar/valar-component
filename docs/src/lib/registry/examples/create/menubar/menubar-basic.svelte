<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("File", "文件")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item>
					{previewCopy("New Tab", "新建标签页")}
					<Menubar.Shortcut>⌘T</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					{previewCopy("New Window", "新建窗口")}
					<Menubar.Shortcut>⌘N</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item disabled>{previewCopy("New Incognito Window", "新建无痕窗口")}</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item>
					{previewCopy("Print...", "打印…")}
					<Menubar.Shortcut>⌘P</Menubar.Shortcut>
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
				<Menubar.Separator />
				<Menubar.Item>{previewCopy("Cut", "剪切")}</Menubar.Item>
				<Menubar.Item>{previewCopy("Copy", "复制")}</Menubar.Item>
				<Menubar.Item>{previewCopy("Paste", "粘贴")}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
