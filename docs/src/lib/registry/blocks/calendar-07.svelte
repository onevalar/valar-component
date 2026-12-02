<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import RangeCalendar from "$lib/registry/ui/range-calendar/range-calendar.svelte";
	import type { DateRange } from "bits-ui";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<DateRange>({
		start: new CalendarDate(2025, 6, 18),
		end: new CalendarDate(2025, 7, 7),
	});
</script>

<div class="flex min-w-0 flex-col gap-2">
	<RangeCalendar
		locale={chinese ? "zh-CN" : "en-US"}
		bind:value
		minDays={2}
		maxDays={20}
		numberOfMonths={2}
		class="rounded-lg border shadow-sm"
	/>
	<div class="text-center text-xs text-muted-foreground">
		{chinese ? "住宿时长须为 2 至 20 晚" : "Your stay must be between 2 and 20 nights"}
	</div>
</div>
