<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	// import * as Chart from "$lib/registry/ui/chart/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "饼图 · 无分隔线" : "Pie Chart - Separator None");
</script>

<Card.Root class="flex flex-col">
	<Card.Header class="items-center">
		<Card.Title>{title}</Card.Title>
		<Card.Description>{chinese ? "2024 年 1 月至 6 月" : "January - June 2024"}</Card.Description>
	</Card.Header>
	<Card.Content class="flex-1">
		<!-- <Chart.Container class="mx-auto aspect-square max-h-[250px]"></Chart.Container> -->
	</Card.Content>
	<Card.Footer class="flex-col gap-2 text-sm">
		<div class="flex items-center gap-2 leading-none font-medium">
			{chinese ? "本月增长 5.2%" : "Trending up by 5.2% this month"}
			<TrendingUpIcon class="size-4" />
		</div>
		<div class="leading-none text-muted-foreground">
			{chinese ? "最近 6 个月的访客总数" : "Showing total visitors for the last 6 months"}
		</div>
	</Card.Footer>
</Card.Root>
