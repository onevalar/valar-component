<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Icon Right">
	<div class="flex flex-wrap items-center gap-2">
		<Button size="xs">
			{previewCopy("Default", "默认")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="xs" variant="secondary">
			{previewCopy("Secondary", "次要")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="xs" variant="outline">
			{previewCopy("Outline", "描边")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="xs" variant="ghost">
			{previewCopy("Ghost", "无底色")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="xs" variant="destructive">
			{previewCopy("Destructive", "危险操作")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="xs" variant="link">
			{previewCopy("Link", "链接")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="sm">
			{previewCopy("Default", "默认")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="sm" variant="secondary">
			{previewCopy("Secondary", "次要")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="sm" variant="outline">
			{previewCopy("Outline", "描边")}
			<IconPlaceholder
				data-icon="inline-end"
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
			/>
		</Button>
		<Button size="sm" variant="ghost">
			{previewCopy("Ghost", "无底色")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="sm" variant="destructive">
			{previewCopy("Destructive", "危险操作")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="sm" variant="link">
			{previewCopy("Link", "链接")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button>
			{previewCopy("Default", "默认")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button variant="secondary">
			{previewCopy("Secondary", "次要")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button variant="outline">
			{previewCopy("Outline", "描边")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button variant="ghost">
			{previewCopy("Ghost", "无底色")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button variant="destructive">
			{previewCopy("Destructive", "危险操作")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button variant="link">
			{previewCopy("Link", "链接")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="lg">
			{previewCopy("Default", "默认")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="lg" variant="secondary">
			{previewCopy("Secondary", "次要")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="lg" variant="outline">
			{previewCopy("Outline", "描边")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="lg" variant="ghost">
			{previewCopy("Ghost", "无底色")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="lg" variant="destructive">
			{previewCopy("Destructive", "危险操作")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
		<Button size="lg" variant="link">
			{previewCopy("Link", "链接")}
			<IconPlaceholder
				lucide="ArrowRightIcon"
				tabler="IconArrowRight"
				hugeicons="ArrowRight02Icon"
				phosphor="ArrowRightIcon"
				remixicon="RiArrowRightLine"
				data-icon="inline-end"
			/>
		</Button>
	</div>
</Example>
