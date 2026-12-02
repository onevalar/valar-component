<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Blueberry", "蓝莓"), value: "blueberry" },
	]);

	let selectedValueSm = $state<string | undefined>(undefined);
	let selectedValueDefault = $state<string | undefined>(undefined);
	const selectedLabelSm = $derived(
		items.find((item) => item.value === selectedValueSm)?.label ??
			previewCopy("Small size", "小尺寸")
	);
	const selectedLabelDefault = $derived(
		items.find((item) => item.value === selectedValueDefault)?.label ??
			previewCopy("Default size", "默认尺寸")
	);
</script>

<Example title="Sizes">
	<div class="flex flex-col gap-4">
		<Select.Root type="single" bind:value={selectedValueSm}>
			<Select.Trigger size="sm">
				{selectedLabelSm}
			</Select.Trigger>
			<Select.Content>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value}>{item.label}</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<Select.Root type="single" bind:value={selectedValueDefault}>
			<Select.Trigger size="default">
				{selectedLabelDefault}
			</Select.Trigger>
			<Select.Content>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value}>{item.label}</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
	</div>
</Example>
