<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Submenu">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("File", "文件")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Sub>
					<Menubar.SubTrigger>{previewCopy("Share", "分享")}</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Item>{previewCopy("Email link", "通过邮件发送链接")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Messages", "信息")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Notes", "备忘录")}</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Sub>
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
				<Menubar.Sub>
					<Menubar.SubTrigger>{previewCopy("Find", "查找")}</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Item>{previewCopy("Find...", "查找…")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Find Next", "查找下一处")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Find Previous", "查找上一处")}</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Sub>
				<Menubar.Separator />
				<Menubar.Item>{previewCopy("Cut", "剪切")}</Menubar.Item>
				<Menubar.Item>{previewCopy("Copy", "复制")}</Menubar.Item>
				<Menubar.Item>{previewCopy("Paste", "粘贴")}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
