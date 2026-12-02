<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import RangeCalendar from "$lib/registry/ui/range-calendar/range-calendar.svelte";
	import type { DateRange } from "bits-ui";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<DateRange>({
		start: new CalendarDate(2025, 6, 12),
		end: new CalendarDate(2025, 7, 15),
	});
</script>

<RangeCalendar
	locale={chinese ? "zh-CN" : "en-US"}
	bind:value
	class="rounded-lg border shadow-sm"
	numberOfMonths={2}
/>
