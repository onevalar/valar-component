<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("Line", "折线图"), value: "line", icon: chartLineIcon },
		{ label: previewCopy("Bar", "条形图"), value: "bar", icon: chartBarIcon },
		{ label: previewCopy("Pie", "饼图"), value: "pie", icon: chartPieIcon },
	]);

	let selectedValueSm = $state<string | undefined>(undefined);
	let selectedValueDefault = $state<string | undefined>(undefined);
	const selectedItemSm = $derived(items.find((item) => item.value === selectedValueSm));
	const selectedItemDefault = $derived(items.find((item) => item.value === selectedValueDefault));
</script>

<Example title="With Icons">
	<div class="flex flex-col gap-4">
		<Select.Root type="single" bind:value={selectedValueSm}>
			<Select.Trigger size="sm">
				{#if selectedItemSm}
					{@render selectedItemSm.icon()}
				{/if}
				{selectedItemSm?.label ?? previewCopy("Chart Type", "图表类型")}
			</Select.Trigger>
			<Select.Content>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value}>
							{@render item.icon()}
							{item.label}
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<Select.Root type="single" bind:value={selectedValueDefault}>
			<Select.Trigger size="default">
				{#if selectedItemDefault}
					{@render selectedItemDefault.icon()}
				{/if}
				{selectedItemDefault?.label ?? previewCopy("Chart Type", "图表类型")}
			</Select.Trigger>
			<Select.Content>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value}>
							{@render item.icon()}
							{item.label}
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
	</div>
</Example>

{#snippet chartLineIcon()}
	<IconPlaceholder
		lucide="ChartLineIcon"
		tabler="IconChartLine"
		hugeicons="Chart03Icon"
		phosphor="ChartLineIcon"
		remixicon="RiLineChartLine"
	/>
{/snippet}

{#snippet chartBarIcon()}
	<IconPlaceholder
		lucide="ChartBarIcon"
		tabler="IconChartBar"
		hugeicons="Chart03Icon"
		phosphor="ChartBarIcon"
		remixicon="RiBarChartLine"
	/>
{/snippet}

{#snippet chartPieIcon()}
	<IconPlaceholder
		lucide="ChartPieIcon"
		tabler="IconChartPie"
		hugeicons="Chart03Icon"
		phosphor="ChartPieIcon"
		remixicon="RiPieChartLine"
	/>
{/snippet}
