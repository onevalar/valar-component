<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { onMount } from "svelte";
	let { chinese: zh = false }: { chinese?: boolean } = $props();
	let hour12 = $state(false);
	let now = $state(0);
	const zones = ["Asia/Shanghai", "Europe/London", "America/New_York"];
	const tick = () => {
		now = Date.now();
	};
	onMount(() => {
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	});
	function time(date: number, timeZone: string, hour12: boolean) {
		return date
			? new Intl.DateTimeFormat(zh ? "zh-CN" : "en-US", {
					timeZone,
					hour12,
					timeStyle: "medium",
					dateStyle: "short",
				}).format(date)
			: "…";
	}
</script>

<section class="mx-auto grid w-full min-w-0 max-w-md gap-3 p-3 text-sm">
	{#each zones as item (item)}<div class="flex flex-wrap justify-between gap-2 border-b pb-2">
			<span>
				{zh ? ["上海", "伦敦", "纽约"][zones.indexOf(item)] : item.split("/")[1].replace("_", " ")}
			</span>
			<span class="tabular-nums">{time(now, item, hour12)}</span>
		</div>{/each}<Button
		variant="outline"
		aria-pressed={hour12}
		onclick={() => {
			hour12 = !hour12;
		}}
	>
		{zh ? "12 小时制" : "12-hour clock"}
	</Button>
</section>
