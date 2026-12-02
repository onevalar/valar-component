<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Insert">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Insert", "插入")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Sub>
					<Menubar.SubTrigger>
						<IconPlaceholder
							lucide="ImageIcon"
							tabler="IconPhoto"
							hugeicons="ImageIcon"
							phosphor="ImageIcon"
							remixicon="RiImageLine"
						/>
						{previewCopy("Media", "媒体")}
					</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Item>{previewCopy("Image", "图像")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Video", "视频")}</Menubar.Item>
						<Menubar.Item>{previewCopy("Audio", "音频")}</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Sub>
				<Menubar.Separator />
				<Menubar.Item>
					<IconPlaceholder
						lucide="LinkIcon"
						tabler="IconLink"
						hugeicons="LinkIcon"
						phosphor="LinkIcon"
						remixicon="RiLinksLine"
					/>
					{previewCopy("Link", "链接")}
					<Menubar.Shortcut>⌘K</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="TableIcon"
						tabler="IconTable"
						hugeicons="TableIcon"
						phosphor="TableIcon"
						remixicon="RiTableLine"
					/>
					{previewCopy("Table", "表格")}
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("Tools", "工具")}</Menubar.Trigger>
			<Menubar.Content class="w-44">
				<Menubar.Item>
					<IconPlaceholder
						lucide="SearchIcon"
						tabler="IconSearch"
						hugeicons="SearchIcon"
						phosphor="MagnifyingGlassIcon"
						remixicon="RiSearchLine"
					/>
					{previewCopy("Find & Replace", "查找与替换")}
					<Menubar.Shortcut>⌘F</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="CheckIcon"
						tabler="IconCheck"
						hugeicons="Tick02Icon"
						phosphor="CheckIcon"
						remixicon="RiCheckLine"
					/>
					{previewCopy("Spell Check", "拼写检查")}
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
