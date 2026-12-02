<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Format">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Format", "格式")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item>
					<IconPlaceholder
						lucide="BoldIcon"
						tabler="IconBold"
						hugeicons="TextBoldIcon"
						phosphor="TextBIcon"
						remixicon="RiBold"
					/>
					{previewCopy("Bold", "粗体")}
					<Menubar.Shortcut>⌘B</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="ItalicIcon"
						tabler="IconItalic"
						hugeicons="TextItalicIcon"
						phosphor="TextItalicIcon"
						remixicon="RiItalic"
					/>
					{previewCopy("Italic", "斜体")}
					<Menubar.Shortcut>⌘I</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="UnderlineIcon"
						tabler="IconUnderline"
						hugeicons="TextUnderlineIcon"
						phosphor="TextUnderlineIcon"
						remixicon="RiUnderline"
					/>
					{previewCopy("Underline", "下划线")}
					<Menubar.Shortcut>⌘U</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.CheckboxItem checked>{previewCopy("Strikethrough", "删除线")}</Menubar.CheckboxItem
				>
				<Menubar.CheckboxItem>{previewCopy("Code", "代码")}</Menubar.CheckboxItem>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("View", "视图")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.CheckboxItem>{previewCopy("Show Ruler", "显示标尺")}</Menubar.CheckboxItem>
				<Menubar.CheckboxItem checked>{previewCopy("Show Grid", "显示网格")}</Menubar.CheckboxItem>
				<Menubar.Separator />
				<Menubar.Item inset>{previewCopy("Zoom In", "放大")}</Menubar.Item>
				<Menubar.Item inset>{previewCopy("Zoom Out", "缩小")}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
