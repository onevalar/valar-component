<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Checkboxes">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("View", "视图")}</Menubar.Trigger>
			<Menubar.Content class="w-64">
				<Menubar.CheckboxItem
					>{previewCopy("Always Show Bookmarks Bar", "始终显示书签栏")}</Menubar.CheckboxItem
				>
				<Menubar.CheckboxItem checked
					>{previewCopy("Always Show Full URLs", "始终显示完整网址")}</Menubar.CheckboxItem
				>
				<Menubar.Separator />
				<Menubar.Item inset>
					{previewCopy("Reload", "重新加载")}
					<Menubar.Shortcut>⌘R</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item disabled inset>
					{previewCopy("Force Reload", "强制重新加载")}
					<Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Format", "格式")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.CheckboxItem checked>{previewCopy("Strikethrough", "删除线")}</Menubar.CheckboxItem
				>
				<Menubar.CheckboxItem>{previewCopy("Code", "代码")}</Menubar.CheckboxItem>
				<Menubar.CheckboxItem>{previewCopy("Superscript", "上标")}</Menubar.CheckboxItem>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
