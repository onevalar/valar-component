<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Outline - ItemGroup">
	<Item.Group>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>{previewCopy("Item 1", "项目 1")}</Item.Title>
				<Item.Description
					>{previewCopy("First item with icon.", "带图标的第一项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>{previewCopy("Item 2", "项目 2")}</Item.Title>
				<Item.Description
					>{previewCopy("Second item with icon.", "带图标的第二项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>{previewCopy("Item 3", "项目 3")}</Item.Title>
				<Item.Description
					>{previewCopy("Third item with icon.", "带图标的第三项。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
	</Item.Group>
</Example>
