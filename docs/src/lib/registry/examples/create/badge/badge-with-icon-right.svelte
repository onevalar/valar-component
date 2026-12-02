<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Icon Right" class="max-w-fit">
	<div class="flex flex-wrap gap-2">
		<Badge>
			{previewCopy("Default", "默认")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
		<Badge variant="secondary">
			{previewCopy("Secondary", "次要")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
		<Badge variant="destructive">
			{previewCopy("Destructive", "危险操作")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
		<Badge variant="outline">
			{previewCopy("Outline", "描边")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
		<Badge variant="ghost">
			{previewCopy("Ghost", "无底色")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
		<Badge variant="link">
			{previewCopy("Link", "链接")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Badge>
	</div>
</Example>
