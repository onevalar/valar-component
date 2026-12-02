<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Checkboxes">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.CheckboxItem checked
					>{previewCopy("Show Bookmarks Bar", "显示书签栏")}</ContextMenu.CheckboxItem
				>
				<ContextMenu.CheckboxItem
					>{previewCopy("Show Full URLs", "显示完整网址")}</ContextMenu.CheckboxItem
				>
				<ContextMenu.CheckboxItem checked
					>{previewCopy("Show Developer Tools", "显示开发者工具")}</ContextMenu.CheckboxItem
				>
			</ContextMenu.Group>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
