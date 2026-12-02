<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<CalendarDate[]>([
		new CalendarDate(2025, 6, 12),
		new CalendarDate(2025, 7, 24),
	]);
	// svelte-ignore state_referenced_locally
	let placeholder = $state<DateValue>(value[0]);
</script>

<Calendar
	locale={chinese ? "zh-CN" : "en-US"}
	type="multiple"
	bind:value
	bind:placeholder
	maxDays={5}
	class="rounded-lg border shadow-sm"
	numberOfMonths={2}
/>
