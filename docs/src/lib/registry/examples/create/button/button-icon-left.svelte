<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Icon Left">
	<div class="flex flex-wrap items-center gap-2">
		<Button size="xs">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Default", "默认")}
		</Button>
		<Button size="xs" variant="secondary">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Secondary", "次要")}
		</Button>
		<Button size="xs" variant="outline">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Outline", "描边")}
		</Button>
		<Button size="xs" variant="ghost">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Ghost", "无底色")}
		</Button>
		<Button size="xs" variant="destructive">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Destructive", "危险操作")}
		</Button>
		<Button size="xs" variant="link">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Link", "链接")}
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="sm">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Default", "默认")}
		</Button>
		<Button size="sm" variant="secondary">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Secondary", "次要")}
		</Button>
		<Button size="sm" variant="outline">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Outline", "描边")}
		</Button>
		<Button size="sm" variant="ghost">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Ghost", "无底色")}
		</Button>
		<Button size="sm" variant="destructive">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Destructive", "危险操作")}
		</Button>
		<Button size="sm" variant="link">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Link", "链接")}
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button>
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Default", "默认")}
		</Button>
		<Button variant="secondary">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Secondary", "次要")}
		</Button>
		<Button variant="outline">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Outline", "描边")}
		</Button>
		<Button variant="ghost">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Ghost", "无底色")}
		</Button>
		<Button variant="destructive">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Destructive", "危险操作")}
		</Button>
		<Button variant="link">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Link", "链接")}
		</Button>
	</div>
	<div class="flex flex-wrap items-center gap-2">
		<Button size="lg">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Default", "默认")}
		</Button>
		<Button size="lg" variant="secondary">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Secondary", "次要")}
		</Button>
		<Button size="lg" variant="outline">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Outline", "描边")}
		</Button>
		<Button size="lg" variant="ghost">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Ghost", "无底色")}
		</Button>
		<Button size="lg" variant="destructive">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Destructive", "危险操作")}
		</Button>
		<Button size="lg" variant="link">
			<IconPlaceholder
				lucide="ArrowLeftCircleIcon"
				hugeicons="CircleArrowLeft02Icon"
				tabler="IconCircleArrowLeft"
				phosphor="ArrowCircleLeftIcon"
				remixicon="RiArrowLeftCircleLine"
				data-icon="inline-start"
			/>
			{previewCopy("Link", "链接")}
		</Button>
	</div>
</Example>
