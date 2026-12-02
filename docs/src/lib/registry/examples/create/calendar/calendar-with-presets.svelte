<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const currentDate = today(getLocalTimeZone());
	let date = $state<CalendarDate | undefined>(new CalendarDate(currentDate.year, 1, 12));
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	let currentMonth = $state<CalendarDate>(new CalendarDate(currentDate.year, currentDate.month, 1));

	const presets = $derived([
		{ label: previewCopy("Today", "今天"), value: 0 },
		{ label: previewCopy("Tomorrow", "明天"), value: 1 },
		{ label: previewCopy("In 3 days", "3 天后"), value: 3 },
		{ label: previewCopy("In a week", "一周后"), value: 7 },
		{ label: previewCopy("In 2 weeks", "两周后"), value: 14 },
	]);
</script>

<Example title="With Presets">
	<Card.Root class="mx-auto w-fit max-w-[300px]" size="sm">
		<Card.Content>
			<Calendar
				locale={previewCopy("en-US", "zh-CN")}
				type="single"
				bind:value={date}
				fixedWeeks
				class="p-0 [--cell-size:--spacing(9.5)]"
			/>
		</Card.Content>
		<Card.Footer class="flex flex-wrap gap-2 border-t">
			{#each presets as preset (preset.value)}
				<Button
					variant="outline"
					size="sm"
					class="flex-1"
					onclick={() => {
						const newDate = currentDate.add({ days: preset.value });
						date = newDate;
						currentMonth = new CalendarDate(newDate.year, newDate.month, 1);
					}}
				>
					{preset.label}
				</Button>
			{/each}
		</Card.Footer>
	</Card.Root>
</Example>
