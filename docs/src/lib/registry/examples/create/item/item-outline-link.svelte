<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Outline - asChild">
	<Item.Group>
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a href="#/" {...props}>
					<Item.Content>
						<Item.Title>{previewCopy("Title Only (Link)", "仅标题（链接）")}</Item.Title>
					</Item.Content>
				</a>
			{/snippet}
		</Item.Root>
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a href="#/" {...props}>
					<Item.Content>
						<Item.Title
							>{previewCopy("Title + Description (Link)", "标题和描述（链接）")}</Item.Title
						>
						<Item.Description
							>{previewCopy(
								"Clickable item with title and description.",
								"可点击的列表项，包含标题和描述。"
							)}</Item.Description
						>
					</Item.Content>
				</a>
			{/snippet}
		</Item.Root>
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a href="#/" {...props}>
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
						<Item.Title>{previewCopy("Media + Title (Link)", "媒体和标题（链接）")}</Item.Title>
					</Item.Content>
				</a>
			{/snippet}
		</Item.Root>
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a href="#/" {...props}>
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
						<Item.Title
							>{previewCopy(
								"Media + Title + Description (Link)",
								"媒体、标题和描述（链接）"
							)}</Item.Title
						>
						<Item.Description>
							{previewCopy(
								"Complete link item with media, title, and description.",
								"完整的链接项，包含媒体、标题和描述。"
							)}
						</Item.Description>
					</Item.Content>
				</a>
			{/snippet}
		</Item.Root>
		<Item.Root variant="outline">
			{#snippet child({ props })}
				<a href="#/" {...props}>
					<Item.Content>
						<Item.Title>{previewCopy("With Actions (Link)", "带操作的链接")}</Item.Title>
						<Item.Description
							>{previewCopy(
								"Link item that also has action buttons.",
								"带有操作按钮的链接项。"
							)}</Item.Description
						>
					</Item.Content>
					<Item.Actions>
						<Button variant="outline" size="sm">{previewCopy("Share", "分享")}</Button>
					</Item.Actions>
				</a>
			{/snippet}
		</Item.Root>
	</Item.Group>
</Example>
