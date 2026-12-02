<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let showBookmarks = $state(true);
	let showUrls = $state(false);
	let theme = $state("system");
</script>

<Example title="With Inset">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("View", "视图")}</Menubar.Trigger>
			<Menubar.Content class="w-44">
				<Menubar.Group>
					<Menubar.Label>{previewCopy("Actions", "操作")}</Menubar.Label>
					<Menubar.Item>
						<IconPlaceholder
							lucide="CopyIcon"
							tabler="IconCopy"
							hugeicons="CopyIcon"
							phosphor="CopyIcon"
							remixicon="RiFileCopyLine"
						/>
						{previewCopy("Copy", "复制")}
					</Menubar.Item>
					<Menubar.Item>
						<IconPlaceholder
							lucide="ScissorsIcon"
							tabler="IconCut"
							hugeicons="ScissorIcon"
							phosphor="ScissorsIcon"
							remixicon="RiScissorsLine"
						/>
						{previewCopy("Cut", "剪切")}
					</Menubar.Item>
					<Menubar.Item inset>{previewCopy("Paste", "粘贴")}</Menubar.Item>
				</Menubar.Group>
				<Menubar.Separator />
				<Menubar.Group>
					<Menubar.Label inset>{previewCopy("Appearance", "外观")}</Menubar.Label>
					<Menubar.CheckboxItem inset bind:checked={showBookmarks}
						>{previewCopy("Bookmarks", "书签")}</Menubar.CheckboxItem
					>
					<Menubar.CheckboxItem inset bind:checked={showUrls}
						>{previewCopy("Full URLs", "完整网址")}</Menubar.CheckboxItem
					>
				</Menubar.Group>
				<Menubar.Separator />
				<Menubar.Group>
					<Menubar.Label inset>{previewCopy("Theme", "主题")}</Menubar.Label>
					<Menubar.RadioGroup bind:value={theme}>
						<Menubar.RadioItem inset value="light">{previewCopy("Light", "浅色")}</Menubar.RadioItem
						>
						<Menubar.RadioItem inset value="dark">{previewCopy("Dark", "深色")}</Menubar.RadioItem>
						<Menubar.RadioItem inset value="system"
							>{previewCopy("System", "跟随系统")}</Menubar.RadioItem
						>
					</Menubar.RadioGroup>
				</Menubar.Group>
				<Menubar.Separator />
				<Menubar.Sub>
					<Menubar.SubTrigger inset>{previewCopy("More Options", "更多选项")}</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Group>
							<Menubar.Item>{previewCopy("Save Page...", "保存网页…")}</Menubar.Item>
							<Menubar.Item>{previewCopy("Create Shortcut...", "创建快捷方式…")}</Menubar.Item>
						</Menubar.Group>
					</Menubar.SubContent>
				</Menubar.Sub>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
