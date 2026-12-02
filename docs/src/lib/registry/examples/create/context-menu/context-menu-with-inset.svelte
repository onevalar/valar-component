<script lang="ts">
	import * as ContextMenu from "$lib/registry/ui/context-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let showBookmarks = $state(true);
	let showUrls = $state(false);
	let theme = $state("system");
</script>

<Example title="With Inset">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-[2/0.5] w-full items-center justify-center rounded-lg border text-sm"
		>
			{previewCopy("Right click here", "在此处点击右键")}
		</ContextMenu.Trigger>
		<ContextMenu.Content class="w-44">
			<ContextMenu.Group>
				<ContextMenu.Label>{previewCopy("Actions", "操作")}</ContextMenu.Label>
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
				<ContextMenu.Item inset>{previewCopy("Paste", "粘贴")}</ContextMenu.Item>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Label inset>{previewCopy("Appearance", "外观")}</ContextMenu.Label>
				<ContextMenu.CheckboxItem inset bind:checked={showBookmarks}>
					{previewCopy("Bookmarks", "书签")}
				</ContextMenu.CheckboxItem>
				<ContextMenu.CheckboxItem inset bind:checked={showUrls}
					>{previewCopy("Full URLs", "完整网址")}</ContextMenu.CheckboxItem
				>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Group>
				<ContextMenu.Label inset>{previewCopy("Theme", "主题")}</ContextMenu.Label>
				<ContextMenu.RadioGroup bind:value={theme}>
					<ContextMenu.RadioItem inset value="light"
						>{previewCopy("Light", "浅色")}</ContextMenu.RadioItem
					>
					<ContextMenu.RadioItem inset value="dark"
						>{previewCopy("Dark", "深色")}</ContextMenu.RadioItem
					>
					<ContextMenu.RadioItem inset value="system"
						>{previewCopy("System", "跟随系统")}</ContextMenu.RadioItem
					>
				</ContextMenu.RadioGroup>
			</ContextMenu.Group>
			<ContextMenu.Separator />
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger inset
					>{previewCopy("More Options", "更多选项")}</ContextMenu.SubTrigger
				>
				<ContextMenu.SubContent>
					<ContextMenu.Group>
						<ContextMenu.Item>{previewCopy("Save Page...", "保存网页…")}</ContextMenu.Item>
						<ContextMenu.Item>{previewCopy("Create Shortcut...", "创建快捷方式…")}</ContextMenu.Item
						>
					</ContextMenu.Group>
				</ContextMenu.SubContent>
			</ContextMenu.Sub>
		</ContextMenu.Content>
	</ContextMenu.Root>
</Example>
