<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/ui/card/index.js";
	import Calendar from "$lib/registry/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();

	let value = $state<CalendarDate | undefined>(new CalendarDate(2025, 6, 12));
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{chinese ? "预约" : "Appointment"}</Card.Title>
		<Card.Description>{chinese ? "查找日期。" : "Find a date."}</Card.Description>
		<Card.Action>
			<Button size="sm" variant="outline" onclick={() => (value = today(getLocalTimeZone()))}>
				{chinese ? "今天" : "Today"}
			</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Calendar
			locale={chinese ? "zh-CN" : "en-US"}
			type="single"
			bind:value
			class="bg-transparent p-0"
		/>
	</Card.Content>
</Card.Root>
