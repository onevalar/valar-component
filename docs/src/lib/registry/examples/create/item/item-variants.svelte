<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import type { ItemVariant, ItemSize } from "$lib/registry/ui/item/item.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	type VariantConfig = {
		title: string;
		variant?: ItemVariant;
		size?: ItemSize;
	};

	const variants: VariantConfig[] = [
		{ title: previewCopy("Default", "默认") },
		{ title: previewCopy("Outline", "描边"), variant: "outline" },
		{ title: previewCopy("Muted", "弱化"), variant: "muted" },
		{ title: previewCopy("Small", "小号"), size: "sm" },
		{ title: previewCopy("Outline - Small", "描边 · 小号"), variant: "outline", size: "sm" },
		{ title: previewCopy("Muted - Small", "弱化 · 小号"), variant: "muted", size: "sm" },
		{ title: previewCopy("Extra Small", "特小号"), size: "xs" },
		{
			title: previewCopy("Outline - Extra Small", "描边 · 特小号"),
			variant: "outline",
			size: "xs",
		},
		{ title: previewCopy("Muted - Extra Small", "弱化 · 特小号"), variant: "muted", size: "xs" },
	];
</script>

{#each variants as { title, variant, size } (`${title}-${variant}-${size}`)}
	<Example {title}>
		<Item.Root {variant} {size}>
			<Item.Content>
				<Item.Title>{previewCopy("Title Only", "仅标题")}</Item.Title>
			</Item.Content>
		</Item.Root>
		<Item.Root {variant} {size}>
			<Item.Content>
				<Item.Title>{previewCopy("Title + Button", "标题和按钮")}</Item.Title>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size={size === "xs" || size === "sm" ? "sm" : undefined}
					>{previewCopy("Action", "操作")}</Button
				>
			</Item.Actions>
		</Item.Root>
		<Item.Root {variant} {size}>
			<Item.Content>
				<Item.Title>{previewCopy("Title + Description", "标题和描述")}</Item.Title>
				<Item.Description
					>{previewCopy(
						"This is a description that provides additional context.",
						"这段描述提供了更多背景信息。"
					)}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root {variant} {size}>
			<Item.Content>
				<Item.Title>{previewCopy("Title + Description + Button", "标题、描述和按钮")}</Item.Title>
				<Item.Description>
					{previewCopy(
						"This item includes a title, description, and action button.",
						"此项包含标题、描述和操作按钮。"
					)}
				</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size={size === "xs" || size === "sm" ? "sm" : undefined}
					>{previewCopy("Action", "操作")}</Button
				>
			</Item.Actions>
		</Item.Root>
		<Item.Root {variant} {size}>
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
				<Item.Title>{previewCopy("Media + Title", "媒体和标题")}</Item.Title>
			</Item.Content>
		</Item.Root>
		<Item.Root {variant} {size}>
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
				<Item.Title>{previewCopy("Media + Title + Button", "媒体、标题和按钮")}</Item.Title>
			</Item.Content>
			<Item.Actions>
				<Button size="sm">{previewCopy("Action", "操作")}</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root {variant} {size}>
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
				<Item.Title>{previewCopy("Media + Title + Description", "媒体、标题和描述")}</Item.Title>
				<Item.Description
					>{previewCopy(
						"This item includes media, title, and description.",
						"此项包含媒体、标题和描述。"
					)}</Item.Description
				>
			</Item.Content>
		</Item.Root>
		<Item.Root {variant} {size}>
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
						"Media + Title + Description + Button",
						"媒体、标题、描述和按钮"
					)}</Item.Title
				>
				<Item.Description>
					{previewCopy(
						"Complete item with all components: media, title, description, and button.",
						"完整列表项包含媒体、标题、描述和按钮。"
					)}
				</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button size="sm">{previewCopy("Action", "操作")}</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root {variant} {size}>
			<Item.Content>
				<Item.Title>{previewCopy("Multiple Actions", "多个操作")}</Item.Title>
				<Item.Description
					>{previewCopy(
						"Item with multiple action buttons in the actions area.",
						"操作区包含多个按钮的列表项。"
					)}</Item.Description
				>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">{previewCopy("Cancel", "取消")}</Button>
				<Button size="sm">{previewCopy("Confirm", "确认")}</Button>
			</Item.Actions>
		</Item.Root>
	</Example>
{/each}
