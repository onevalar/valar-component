<script lang="ts">
	import { TickMeter } from "$lib/registry/ui/tick-meter/index.js";

	let {
		quota = "Quota",
		count50Used = "50% used",
		overQuota = "Over quota",
		count125Used = "125% used",
	} = $props();
</script>

<div
	class="flex flex-wrap items-center gap-6 rounded-[10px] border-[0.5px] border-border bg-card px-5 py-4 shadow-[0_1px_2px_rgb(0_0_0_/_0.03)]"
>
	<TickMeter value={50} label={quota} valueText={count50Used} class="w-28" />
	<TickMeter value={125} label={overQuota} valueText={count125Used} tone="danger" class="w-28" />
</div>
