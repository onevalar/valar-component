<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "条形图 · 正负值" : "Bar Chart - Negative");

	const chartData = $derived([
		{ month: chinese ? "1月" : "January", visitors: 186 },
		{ month: chinese ? "2月" : "February", visitors: 205 },
		{ month: chinese ? "3月" : "March", visitors: -207 },
		{ month: chinese ? "4月" : "April", visitors: 173 },
		{ month: chinese ? "5月" : "May", visitors: -209 },
		{ month: chinese ? "6月" : "June", visitors: 214 },
	]);

	const chartConfig = $derived({
		visitors: { label: chinese ? "访客数" : "Visitors" },
	} satisfies Chart.ChartConfig);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		<Card.Description>{chinese ? "2024 年 1 月至 6 月" : "January - June 2024"}</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container role="group" aria-label={title} config={chartConfig}>
			<BarChart
				labels={{
					offset: 5,
					value: (d) => d.month,
					fill: (d) => {
						if (d.visitors > 0) {
							return "var(--chart-1)";
						} else if (d.visitors < 0) {
							return "var(--chart-2)";
						}
					},
				}}
				data={chartData}
				xScale={scaleBand().padding(0.25)}
				x="month"
				y="visitors"
				yNice={4}
				yBaseline={0}
				cRange={["var(--chart-1)", "var(--chart-2)"]}
				c={(d) => (d.visitors > 0 ? "var(--chart-1)" : "var(--chart-2)")}
				axis={false}
				props={{
					bars: { stroke: "none", radius: 0 },
					highlight: { area: { fill: "none" } },
					xAxis: { format: (d) => d.slice(0, 3) },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel hideIndicator nameKey="visitors" />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer>
		<div class="flex w-full items-start gap-2 text-sm">
			<div class="grid gap-2">
				<div class="flex items-center gap-2 leading-none font-medium">
					{chinese ? "本月增长 5.2%" : "Trending up by 5.2% this month"}
					<TrendingUpIcon class="size-4" />
				</div>
				<div class="flex items-center gap-2 leading-none text-muted-foreground">
					{chinese ? "最近 6 个月的访客总数" : "Showing total visitors for the last 6 months"}
				</div>
			</div>
		</div>
	</Card.Footer>
</Card.Root>
