<script lang="ts">
	import * as Menubar from "$lib/registry/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icons">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("File", "文件")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item>
					<IconPlaceholder
						lucide="FileIcon"
						tabler="IconFile"
						hugeicons="FileIcon"
						phosphor="FileIcon"
						remixicon="RiFileLine"
					/>
					{previewCopy("New File", "新建文件")}
					<Menubar.Shortcut>⌘N</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="FolderIcon"
						tabler="IconFolder"
						hugeicons="FolderIcon"
						phosphor="FolderIcon"
						remixicon="RiFolderLine"
					/>
					{previewCopy("Open Folder", "打开文件夹")}
				</Menubar.Item>
				<Menubar.Separator />
				<Menubar.Item>
					<IconPlaceholder
						lucide="SaveIcon"
						tabler="IconDeviceFloppy"
						hugeicons="FloppyDiskIcon"
						phosphor="FloppyDiskIcon"
						remixicon="RiSaveLine"
					/>
					{previewCopy("Save", "保存")}
					<Menubar.Shortcut>⌘S</Menubar.Shortcut>
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{previewCopy("More", "更多")}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Group>
					<Menubar.Item>
						<IconPlaceholder
							lucide="CircleDashedIcon"
							tabler="IconCircleDashed"
							hugeicons="DashedLineCircleIcon"
							phosphor="CircleDashedIcon"
							remixicon="RiLoaderLine"
						/>
						{previewCopy("Settings", "设置")}
					</Menubar.Item>
					<Menubar.Item>
						<IconPlaceholder
							lucide="CircleDashedIcon"
							tabler="IconCircleDashed"
							hugeicons="DashedLineCircleIcon"
							phosphor="CircleDashedIcon"
							remixicon="RiLoaderLine"
						/>
						{previewCopy("Help", "帮助")}
					</Menubar.Item>
					<Menubar.Separator />
					<Menubar.Item variant="destructive">
						<IconPlaceholder
							lucide="CircleDashedIcon"
							tabler="IconCircleDashed"
							hugeicons="DashedLineCircleIcon"
							phosphor="CircleDashedIcon"
							remixicon="RiLoaderLine"
						/>
						{previewCopy("Delete", "删除")}
					</Menubar.Item>
				</Menubar.Group>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
