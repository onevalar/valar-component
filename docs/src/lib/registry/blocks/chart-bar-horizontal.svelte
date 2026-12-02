<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import { cubicInOut } from "svelte/easing";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "条形图 · 横向" : "Bar Chart - Horizontal");

	const chartData = $derived([
		{ month: chinese ? "1月" : "January", desktop: 186 },
		{ month: chinese ? "2月" : "February", desktop: 305 },
		{ month: chinese ? "3月" : "March", desktop: 237 },
		{ month: chinese ? "4月" : "April", desktop: 73 },
		{ month: chinese ? "5月" : "May", desktop: 209 },
		{ month: chinese ? "6月" : "June", desktop: 214 },
	]);

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)" },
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
				orientation="horizontal"
				yScale={scaleBand().padding(0.25)}
				y="month"
				series={[
					{ key: "desktop", label: chartConfig.desktop.label, color: chartConfig.desktop.color },
				]}
				padding={{ left: 20 }}
				grid={false}
				rule={false}
				axis="y"
				props={{
					bars: {
						stroke: "none",
						radius: 5,
						insets: {
							left: 24,
						},
						rounded: "all",
						motion: { type: "tween", duration: 500, easing: cubicInOut },
					},
					highlight: { area: { fill: "none" } },
					yAxis: { format: (d) => d.slice(0, 3) },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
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
