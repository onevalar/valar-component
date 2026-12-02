<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import { RangeCalendar } from "$lib/registry/ui/range-calendar/index.js";

	let { locale = "en-US" } = $props();

	const start = today(getLocalTimeZone());
	const end = start.add({ days: 7 });

	let value = $state({
		start,
		end,
	});
</script>

<RangeCalendar {locale} bind:value class="rounded-md border" />
