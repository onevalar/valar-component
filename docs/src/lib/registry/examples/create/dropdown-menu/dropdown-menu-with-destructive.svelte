<script lang="ts">
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Destructive Items">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>{previewCopy("Actions", "操作")}</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="PencilIcon"
					tabler="IconPencil"
					hugeicons="EditIcon"
					phosphor="PencilIcon"
					remixicon="RiPencilLine"
				/>
				{previewCopy("Edit", "编辑")}
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="ShareIcon"
					tabler="IconShare"
					hugeicons="ShareIcon"
					phosphor="ShareIcon"
					remixicon="RiShareLine"
				/>
				{previewCopy("Share", "分享")}
			</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="ArchiveIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
				{previewCopy("Archive", "归档")}
			</DropdownMenu.Item>
			<DropdownMenu.Item variant="destructive">
				<IconPlaceholder
					lucide="TrashIcon"
					tabler="IconTrash"
					hugeicons="DeleteIcon"
					phosphor="TrashIcon"
					remixicon="RiDeleteBinLine"
				/>
				{previewCopy("Delete", "删除")}
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
