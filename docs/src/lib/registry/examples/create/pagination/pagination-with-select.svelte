<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Pagination from "$lib/registry/ui/pagination/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	let selectedValue = $state<string>("25");
	const selectedLabel = $derived(selectedValue);
</script>

<Example title="With Select">
	<div class="flex items-center justify-between gap-4">
		<Field.Field orientation="horizontal" class="w-fit">
			<Field.Label for="select-rows-per-page"
				>{previewCopy("Rows per page", "每页行数")}</Field.Label
			>
			<Select.Root type="single" bind:value={selectedValue}>
				<Select.Trigger class="w-20" id="select-rows-per-page">
					{selectedLabel}
				</Select.Trigger>
				<Select.Content align="start">
					<Select.Group>
						<Select.Item value="10">10</Select.Item>
						<Select.Item value="25">25</Select.Item>
						<Select.Item value="50">50</Select.Item>
						<Select.Item value="100">100</Select.Item>
					</Select.Group>
				</Select.Content>
			</Select.Root>
		</Field.Field>
		<Pagination.Root
			aria-label={previewCopy("Pagination", "分页")}
			page={2}
			count={100}
			class="mx-0 w-auto"
		>
			<Pagination.Content>
				<Pagination.Item>
					<Pagination.PrevButton
						label={previewCopy("Previous", "上一页")}
						aria-label={previewCopy("Previous page", "上一页")}
					/>
				</Pagination.Item>
				<Pagination.Item>
					<Pagination.NextButton
						label={previewCopy("Next", "下一页")}
						aria-label={previewCopy("Next page", "下一页")}
					/>
				</Pagination.Item>
			</Pagination.Content>
		</Pagination.Root>
	</div>
</Example>
