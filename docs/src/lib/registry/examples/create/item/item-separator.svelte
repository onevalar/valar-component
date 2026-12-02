<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemSeparator">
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
				<Item.Title>{previewCopy("Inbox", "收件箱")}</Item.Title>
				<Item.Description
					>{previewCopy("View all incoming messages.", "查看所有收到的消息。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Separator />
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
				<Item.Title>{previewCopy("Sent", "已发送")}</Item.Title>
				<Item.Description
					>{previewCopy("View all sent messages.", "查看所有已发送的消息。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Separator />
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
				<Item.Title>{previewCopy("Drafts", "草稿")}</Item.Title>
				<Item.Description
					>{previewCopy("View all draft messages.", "查看所有消息草稿。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Separator />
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
				<Item.Title>{previewCopy("Archive", "归档")}</Item.Title>
				<Item.Description
					>{previewCopy("View archived messages.", "查看已归档的消息。")}</Item.Description
				>
			</Item.Content>
		</Item.Root>
	</Item.Group>
</Example>
