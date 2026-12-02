<script lang="ts">
	import * as Input from "$lib/registry/ui/input/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const items = $derived([
		{ label: previewCopy("All", "全部"), value: "all" },
		{ label: previewCopy("Active", "活跃"), value: "active" },
		{ label: previewCopy("Inactive", "不活跃"), value: "inactive" },
	]);

	let selectedValue = $state<string | undefined>(undefined);
	const selectedLabel = $derived(
		items.find((item) => item.value === selectedValue)?.label ?? previewCopy("Filter", "筛选")
	);
</script>

<Example title="Inline with Input & NativeSelect">
	<div class="flex items-center gap-2">
		<Input.Root placeholder={previewCopy("Search...", "搜索…")} class="flex-1" />
		<Select.Root type="single" bind:value={selectedValue}>
			<Select.Trigger class="w-[140px]">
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
		<NativeSelect.Root class="w-[140px]">
			<NativeSelect.Option value="">{previewCopy("Sort by", "排序方式")}</NativeSelect.Option>
			<NativeSelect.Option value="name">{previewCopy("Name", "姓名")}</NativeSelect.Option>
			<NativeSelect.Option value="date">{previewCopy("Date", "日期")}</NativeSelect.Option>
			<NativeSelect.Option value="status">{previewCopy("Status", "状态")}</NativeSelect.Option>
		</NativeSelect.Root>
	</div>
</Example>
