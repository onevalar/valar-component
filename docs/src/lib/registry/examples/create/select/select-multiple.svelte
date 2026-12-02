<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Blueberry", "蓝莓"), value: "blueberry" },
		{ label: previewCopy("Grapes", "葡萄"), value: "grapes" },
		{ label: previewCopy("Pineapple", "菠萝"), value: "pineapple" },
		{ label: previewCopy("Strawberry", "草莓"), value: "strawberry" },
		{ label: previewCopy("Watermelon", "西瓜"), value: "watermelon" },
	]);

	let selectedValues = $state<string[]>([]);
	const selectedLabel = $derived.by(() => {
		if (selectedValues.length === 0) {
			return previewCopy("Select fruits", "选择水果");
		}
		if (selectedValues.length === 1) {
			return items.find((item) => item.value === selectedValues[0])?.label;
		}
		return previewCopy(
			`${selectedValues.length} fruits selected`,
			`已选 ${selectedValues.length} 种水果`
		);
	});
</script>

<Example title="Multiple Selection">
	<Select.Root type="multiple" bind:value={selectedValues}>
		<Select.Trigger class="w-72">
			{selectedLabel}
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				{#each items as item (item.value)}
					<Select.Item value={item.value}>{item.label}</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
</Example>
