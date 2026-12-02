<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const fruits = $derived([
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Blueberry", "蓝莓"), value: "blueberry" },
	]);
	const vegetables = $derived([
		{ label: previewCopy("Carrot", "胡萝卜"), value: "carrot" },
		{ label: previewCopy("Broccoli", "西兰花"), value: "broccoli" },
		{ label: previewCopy("Spinach", "菠菜"), value: "spinach" },
	]);
	let selectedValue = $state<string | undefined>(undefined);
	const selectedLabel = $derived(
		[...fruits, ...vegetables].find((item) => item.value === selectedValue)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
</script>

<Example title="With Groups & Labels">
	<Select.Root type="single" bind:value={selectedValue}>
		<Select.Trigger>
			{selectedLabel}
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				<Select.Label>{previewCopy("Fruits", "水果")}</Select.Label>
				{#each fruits as item (item.value)}
					<Select.Item value={item.value}>{item.label}</Select.Item>
				{/each}
			</Select.Group>
			<Select.Separator />
			<Select.Group>
				<Select.Label>{previewCopy("Vegetables", "蔬菜")}</Select.Label>
				{#each vegetables as item (item.value)}
					<Select.Item value={item.value}>{item.label}</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
</Example>
