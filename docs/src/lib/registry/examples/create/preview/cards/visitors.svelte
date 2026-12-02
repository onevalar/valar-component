<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";

	const areaChartData = [
		{ month: "January", desktop: 186 },
		{ month: "February", desktop: 305 },
		{ month: "March", desktop: 237 },
		{ month: "April", desktop: 73 },
		{ month: "May", desktop: 209 },
		{ month: "June", desktop: 214 },
	];

	const areaChartConfig = {
		desktop: {
			get label() {
				return previewCopy("Desktop", "桌面端");
			},
			color: "var(--chart-1)",
		},
	} satisfies Chart.ChartConfig;

	const latestVisitors = areaChartData[areaChartData.length - 1]?.desktop ?? 0;
	const previousVisitors = areaChartData[areaChartData.length - 2]?.desktop ?? latestVisitors;
	const trendPercent =
		previousVisitors === 0
			? 0
			: Math.round(((latestVisitors - previousVisitors) / previousVisitors) * 100);
	const trendPrefix = trendPercent > 0 ? "+" : "";
</script>

<Card.Root class="pb-0">
	<Card.Header>
		<Card.Title>{previewCopy("Visitors", "访客")}</Card.Title>
		<Card.Description>{previewCopy("Last 6 months", "过去 6 个月")}</Card.Description>
		<Card.Action>
			<Badge variant={trendPercent >= 0 ? "secondary" : "destructive"}>
				{trendPrefix}{trendPercent}{previewCopy("% vs last month", "%，与上月相比")}
			</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content class="px-0">
		<Chart.Container config={areaChartConfig} class="h-48 w-full">
			<AreaChart
				data={areaChartData}
				x="month"
				xScale={scaleBand()}
				axis="x"
				series={[
					{
						key: "desktop",
						label: previewCopy("Desktop", "桌面端"),
						color: areaChartConfig.desktop.color,
					},
				]}
				props={{
					area: {
						curve: curveNatural,
						fillOpacity: 0.15,
						motion: "tween",
					},
					xAxis: {
						format: (d: string) => monthTick(d),
						tickLength: 0,
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="line" hideLabel />
				{/snippet}
			</AreaChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
