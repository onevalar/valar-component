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
</script>

<Example title="Date Picker Simple">
	<Field.Field class="mx-auto w-72">
		<Field.Label for="date-picker-simple">{previewCopy("Date", "日期")}</Field.Label>
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="outline"
						id="date-picker-simple"
						class="justify-start font-normal"
					>
						<IconPlaceholder
							lucide="CalendarIcon"
							tabler="IconCalendar"
							hugeicons="CalendarIcon"
							phosphor="CalendarBlankIcon"
							remixicon="RiCalendarLine"
							data-icon="inline-start"
						/>
						{date
							? df.format(date.toDate(getLocalTimeZone()))
							: previewCopy("Pick a date", "选择日期")}
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-auto p-0" align="start">
				<Calendar locale={previewCopy("en-US", "zh-CN")} type="single" bind:value={date} />
			</Popover.Content>
		</Popover.Root>
	</Field.Field>
</Example>
