<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Icon Left" class="max-w-fit">
	<div class="flex flex-wrap gap-2">
		<Badge>
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Default", "默认")}
		</Badge>
		<Badge variant="secondary">
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Secondary", "次要")}
		</Badge>
		<Badge variant="destructive">
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Destructive", "危险操作")}
		</Badge>
		<Badge variant="outline">
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Outline", "描边")}
		</Badge>
		<Badge variant="ghost">
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Ghost", "无底色")}
		</Badge>
		<Badge variant="link">
			<IconPlaceholder
				lucide="BadgeCheck"
				tabler="IconRosetteDiscountCheck"
				hugeicons="CheckmarkBadge02Icon"
				phosphor="CheckCircleIcon"
				remixicon="RiCheckboxCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Link", "链接")}
		</Badge>
	</div>
</Example>
