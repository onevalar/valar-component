<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("All", "全部"), value: "all" },
		{ label: previewCopy("Active", "活跃"), value: "active" },
		{ label: previewCopy("Archived", "已归档"), value: "archived" },
	]);

	let selectedValue = $state("all");
	const selectedLabel = $derived(
		items.find((item) => item.value === selectedValue)?.label ?? previewCopy("All", "全部")
	);
	let toggleValue = $state("grid");
</script>

<Example title="With Input and Select">
	<div class="flex items-center gap-2">
		<Input type="search" placeholder={previewCopy("Search...", "搜索…")} class="flex-1" />
		<Select.Root type="single" bind:value={selectedValue}>
			<Select.Trigger class="w-32">
				{selectedLabel}
			</Select.Trigger>
			<Select.Content>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value} label={item.label}>
							{item.label}
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<ToggleGroup.Root type="single" bind:value={toggleValue} variant="outline">
			<ToggleGroup.Item value="grid" aria-label={previewCopy("Grid view", "网格视图")}
				>{previewCopy("Grid", "网格")}</ToggleGroup.Item
			>
			<ToggleGroup.Item value="list" aria-label={previewCopy("List view", "列表视图")}
				>{previewCopy("List", "列表")}</ToggleGroup.Item
			>
		</ToggleGroup.Root>
	</div>
</Example>
