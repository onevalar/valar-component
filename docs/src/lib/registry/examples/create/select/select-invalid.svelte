<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("Apple", "苹果"), value: "apple" },
		{ label: previewCopy("Banana", "香蕉"), value: "banana" },
		{ label: previewCopy("Blueberry", "蓝莓"), value: "blueberry" },
		{ label: previewCopy("Grapes", "葡萄"), value: "grapes" },
		{ label: previewCopy("Pineapple", "菠萝"), value: "pineapple" },
	]);

	let selectedValue = $state<string | undefined>(undefined);
	let selectedValueInvalid = $state<string | undefined>(undefined);
	const selectedLabel = $derived(
		items.find((item) => item.value === selectedValue)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
	const selectedLabelInvalid = $derived(
		items.find((item) => item.value === selectedValueInvalid)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
</script>

<Example title="Invalid">
	<div class="flex flex-col gap-4">
		<Select.Root type="single" bind:value={selectedValue}>
			<Select.Trigger aria-invalid="true">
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
		<Field.Field data-invalid>
			<Field.Label for="select-fruit-invalid"
				>{previewCopy("Favorite Fruit", "最喜欢的水果")}</Field.Label
			>
			<Select.Root type="single" bind:value={selectedValueInvalid}>
				<Select.Trigger id="select-fruit-invalid" aria-invalid>
					{selectedLabelInvalid}
				</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#each items as item (item.value)}
							<Select.Item value={item.value}>{item.label}</Select.Item>
						{/each}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<Field.Error
				errors={[
					{ message: previewCopy("Please select a valid fruit.", "请选择有效的水果选项。") },
				]}
			/>
		</Field.Field>
	</div>
</Example>
