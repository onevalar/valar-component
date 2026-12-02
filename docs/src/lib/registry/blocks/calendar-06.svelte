<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import RangeCalendar from "$lib/registry/ui/range-calendar/range-calendar.svelte";
	import type { DateRange } from "bits-ui";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<DateRange>({
		start: new CalendarDate(2025, 6, 12),
		end: new CalendarDate(2025, 6, 26),
	});
</script>

<div class="flex min-w-0 flex-col gap-2">
	<RangeCalendar
		locale={chinese ? "zh-CN" : "en-US"}
		bind:value
		minDays={5}
		class="rounded-lg border shadow-sm"
	/>
	<div class="text-center text-xs text-muted-foreground">
		{chinese ? "至少需要 5 天" : "A minimum of 5 days is required"}
	</div>
</div>
