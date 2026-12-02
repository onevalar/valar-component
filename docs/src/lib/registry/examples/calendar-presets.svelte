<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	const defaultCopy = {
		locale: "en-US",
		today: "Today",
		tomorrow: "Tomorrow",
		in3Days: "In 3 days",
		inAWeek: "In a week",
		in2Weeks: "In 2 weeks",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const presets = $derived([
		{ label: copy.today, value: 0 },
		{ label: copy.tomorrow, value: 1 },
		{ label: copy.in3Days, value: 3 },
		{ label: copy.inAWeek, value: 7 },
		{ label: copy.in2Weeks, value: 14 },
	]);

	let value = $state<CalendarDate | undefined>(
		new CalendarDate(today(getLocalTimeZone()).year, 2, 12)
	);
	let placeholder = $state<CalendarDate>(today(getLocalTimeZone()));
</script>

<Card.Root class="mx-auto w-fit max-w-[300px]" size="sm">
	<Card.Content>
		<Calendar
			locale={copy.locale}
			type="single"
			bind:value
			bind:placeholder
			fixedWeeks
			class="p-0 [--cell-size:--spacing(7)] min-[390px]:[--cell-size:--spacing(9.5)]"
		/>
	</Card.Content>
	<Card.Footer class="flex flex-wrap gap-2 border-t">
		{#each presets as preset (preset.value)}
			<Button
				variant="outline"
				size="sm"
				class="flex-1"
				onclick={() => {
					const newDate = today(getLocalTimeZone()).add({ days: preset.value });
					value = newDate;
					placeholder = newDate;
				}}
			>
				{preset.label}
			</Button>
		{/each}
	</Card.Footer>
</Card.Root>
