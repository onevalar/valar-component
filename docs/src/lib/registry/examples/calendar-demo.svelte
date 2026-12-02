<script lang="ts">
	import { getLocalTimeZone, today, type CalendarDate } from "@internationalized/date";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	const defaultCopy = {
		locale: "en-US",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let value = $state<CalendarDate | undefined>(today(getLocalTimeZone()));
</script>

<Calendar
	locale={copy.locale}
	type="single"
	bind:value
	class="rounded-lg border"
	captionLayout="dropdown"
/>
