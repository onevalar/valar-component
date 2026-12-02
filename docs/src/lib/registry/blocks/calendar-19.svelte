<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let todayDate = today(getLocalTimeZone());
	let value = $state<CalendarDate | undefined>(new CalendarDate(2025, 6, 12));
</script>

<Card.Root class="max-w-[300px] py-4">
	<Card.Content class="px-4">
		<Calendar
			locale={chinese ? "zh-CN" : "en-US"}
			type="single"
			bind:value
			class="bg-transparent p-0 [--cell-size:--spacing(9.5)]"
		/>
	</Card.Content>
	<Card.Footer class="flex flex-wrap gap-2 border-t px-4 !pt-4">
		{#each [{ label: chinese ? "今天" : "Today", value: 0 }, { label: chinese ? "明天" : "Tomorrow", value: 1 }, { label: chinese ? "三天后" : "In 3 days", value: 3 }, { label: chinese ? "一周后" : "In a week", value: 7 }, { label: chinese ? "两周后" : "In 2 weeks", value: 14 }] as preset (preset.value)}
			<Button
				variant="outline"
				size="sm"
				class="flex-1"
				onclick={() => {
					value = todayDate?.add({ days: preset.value });
				}}
			>
				{preset.label}
			</Button>
		{/each}
	</Card.Footer>
</Card.Root>
