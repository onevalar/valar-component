<script lang="ts">
	import * as Button from "$lib/registry/ui/button/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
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
	const selectedLabel = $derived(
		items.find((item) => item.value === selectedValue)?.label ??
			previewCopy("Select a fruit", "选择水果")
	);
</script>

<Example title="In Dialog">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}
					>{previewCopy("Open Dialog", "打开对话框")}</Button.Root
				>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Dialog.Header>
				<Dialog.Title>{previewCopy("Select Example", "选择框示例")}</Dialog.Title>
				<Dialog.Description
					>{previewCopy(
						"Use the select below to choose a fruit.",
						"使用下方选择框选择一种水果。"
					)}</Dialog.Description
				>
			</Dialog.Header>
			<Select.Root type="single" bind:value={selectedValue}>
				<Select.Trigger>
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
		</Dialog.Content>
	</Dialog.Root>
</Example>
