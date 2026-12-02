<script lang="ts">
	import { DatePicker, type Timeframe } from "$lib/registry/ui/date-picker/index.js";

	const defaultCopy = {
		locale: "en-US",
		startDate: "Start date",
		targetDate: "Target date",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let start = $state<Timeframe>();
	let target = $state<Timeframe>();
</script>

<div class="flex flex-wrap gap-2">
	<DatePicker locale={copy.locale} label={copy.startDate} max={target} bind:value={start} />
	<DatePicker locale={copy.locale} label={copy.targetDate} min={start} bind:value={target} />
</div>
