<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Blueberry", "蓝莓"), value: "blueberry" },
		{ label: previewCopy("Grapes", "葡萄"), value: "grapes", disabled: true },
		{ label: previewCopy("Pineapple", "菠萝"), value: "pineapple" },
	]);

	let selectedValue = $state<string | undefined>(undefined);
	const selectedLabel = $derived(
		items.find((item) => item.value === selectedValue)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
</script>

<Example title="Disabled">
	<Select.Root type="single" bind:value={selectedValue} disabled>
		<Select.Trigger>
			{selectedLabel}
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				{#each items as item (item.value)}
					<Select.Item value={item.value} disabled={item.disabled}>
						{item.label}
					</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
</Example>
