<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<CalendarDate | undefined>(new CalendarDate(2025, 6, 12));
</script>

<Calendar
	locale={chinese ? "zh-CN" : "en-US"}
	type="single"
	bind:value
	class="rounded-lg border shadow-sm"
	minValue={new CalendarDate(2025, 6, 12)}
/>
