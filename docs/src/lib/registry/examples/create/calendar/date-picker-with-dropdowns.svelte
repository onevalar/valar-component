<script lang="ts">
	import { DateFormatter, type DateValue, getLocalTimeZone } from "@internationalized/date";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const df = $derived(
		new DateFormatter(previewCopy("en-US", "zh-CN"), {
			dateStyle: "long",
		})
	);

	let date = $state<DateValue | undefined>();
	let open = $state(false);
</script>

<Example title="Date Picker with Dropdowns">
	<Field.Field class="mx-auto w-72">
		<Popover.Root bind:open>
			<Field.Label for="date-picker-with-dropdowns-desktop"
				>{previewCopy("Date", "日期")}</Field.Label
			>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="outline"
						id="date-picker-with-dropdowns-desktop"
						class="justify-start font-normal"
					>
						{date
							? df.format(date.toDate(getLocalTimeZone()))
							: previewCopy("Pick a date", "选择日期")}
						<IconPlaceholder
							lucide="ChevronDownIcon"
							tabler="IconChevronDown"
							hugeicons="ArrowDownIcon"
							phosphor="CaretDownIcon"
							remixicon="RiArrowDownSLine"
							data-icon="inline-start"
							class="ml-auto"
						/>
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-auto p-0" align="start">
				<Calendar
					locale={previewCopy("en-US", "zh-CN")}
					type="single"
					bind:value={date}
					captionLayout="dropdown"
				/>
				<div class="flex gap-2 border-t p-2">
					<Button variant="outline" size="sm" class="w-full" onclick={() => (open = false)}>
						{previewCopy("Done", "完成")}
					</Button>
				</div>
			</Popover.Content>
		</Popover.Root>
	</Field.Field>
</Example>
