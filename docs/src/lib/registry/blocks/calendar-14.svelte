<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<CalendarDate | undefined>(new CalendarDate(2025, 6, 12));

	const bookedDates = Array.from({ length: 12 }, (_, i) => new CalendarDate(2025, 6, 15 + i));
</script>

<Calendar
	locale={chinese ? "zh-CN" : "en-US"}
	type="single"
	bind:value
	class="rounded-lg border shadow-sm"
	isDateUnavailable={(date) => bookedDates.some((d) => d.compare(date) === 0)}
/>
