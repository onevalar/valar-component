<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart, Highlight } from "layerchart";
	import { cubicInOut } from "svelte/easing";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "条形图 · 堆叠与图例" : "Bar Chart - Stacked + Legend");

	const chartData = $derived([
		{ month: chinese ? "1月" : "January", desktop: 186, mobile: 80 },
		{ month: chinese ? "2月" : "February", desktop: 305, mobile: 200 },
		{ month: chinese ? "3月" : "March", desktop: 237, mobile: 120 },
		{ month: chinese ? "4月" : "April", desktop: 73, mobile: 190 },
		{ month: chinese ? "5月" : "May", desktop: 209, mobile: 130 },
		{ month: chinese ? "6月" : "June", desktop: 214, mobile: 140 },
	]);

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)" },
		mobile: { label: chinese ? "移动端" : "Mobile", color: "var(--chart-2)" },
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
				data={chartData}
				xScale={scaleBand().padding(0.25)}
				x="month"
				axis="x"
				rule={false}
				series={[
					{
						key: "desktop",
						label: chartConfig.desktop.label,
						color: chartConfig.desktop.color,
						props: { rounded: "bottom" },
					},
					{
						key: "mobile",
						label: chartConfig.mobile.label,
						color: chartConfig.mobile.color,
					},
				]}
				seriesLayout="stack"
				props={{
					bars: {
						stroke: "none",
						motion: { type: "tween", duration: 500, easing: cubicInOut },
					},
					highlight: { area: false },
					xAxis: { format: (d) => d.slice(0, 3) },
				}}
				legend
			>
				{#snippet belowMarks()}
					<Highlight area={{ class: "fill-muted" }} />
				{/snippet}

				{#snippet tooltip()}
					<Chart.Tooltip />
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
