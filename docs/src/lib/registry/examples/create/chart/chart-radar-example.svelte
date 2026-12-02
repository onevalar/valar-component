<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { curveLinearClosed } from "d3-shape";
	import { LineChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const radarChartData = [
		{ month: "January", desktop: 186, mobile: 80 },
		{ month: "February", desktop: 305, mobile: 200 },
		{ month: "March", desktop: 237, mobile: 120 },
		{ month: "April", desktop: 73, mobile: 190 },
		{ month: "May", desktop: 209, mobile: 130 },
		{ month: "June", desktop: 214, mobile: 140 },
	];

	const radarChartConfig = {
		desktop: {
			get label() {
				return previewCopy("Desktop", "桌面端");
			},
			color: "var(--chart-1)",
		},
		mobile: {
			get label() {
				return previewCopy("Mobile", "移动端");
			},
			color: "var(--chart-2)",
		},
	} satisfies Chart.ChartConfig;
</script>

<Example title="Radar Chart">
	<Card.Root class="w-full">
		<Card.Header class="items-center pb-4">
			<Card.Title>{previewCopy("Radar Chart - Multiple", "多系列雷达图")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Showing total visitors for the last 6 months",
					"显示过去六个月的访客总数"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content class="pb-0">
			<Chart.Container config={radarChartConfig} class="mx-auto aspect-square max-h-[250px]">
				<LineChart
					data={radarChartData}
					series={[
						{
							key: "desktop",
							label: radarChartConfig.desktop.label,
							color: radarChartConfig.desktop.color,
							props: {
								fill: radarChartConfig.desktop.color,
								fillOpacity: 0.6,
							},
						},
						{
							key: "mobile",
							label: radarChartConfig.mobile.label,
							color: radarChartConfig.mobile.color,
							props: {
								fill: radarChartConfig.mobile.color,
							},
						},
					]}
					radial
					x="month"
					xScale={scaleBand()}
					padding={12}
					props={{
						spline: {
							curve: curveLinearClosed,
							stroke: "0",
							motion: "tween",
						},
						xAxis: {
							format: (d) => previewCopy(d, monthTick(d)),
							tickLength: 0,
						},
						yAxis: {
							format: () => "",
						},
						grid: {
							radialY: "linear",
						},
						tooltip: {
							context: {
								mode: "voronoi",
							},
						},
						highlight: {
							lines: false,
							points: { r: 4 },
						},
					}}
				>
					{#snippet tooltip()}
						<Chart.Tooltip
							labelFormatter={(month) => previewCopy(month, monthTick(month))}
							indicator="line"
						/>
					{/snippet}
				</LineChart>
			</Chart.Container>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<div class="flex items-center gap-2 leading-none font-medium">
				{previewCopy("Trending up by 5.2% this month", "本月增长 5.2%")}
				<IconPlaceholder
					lucide="TrendingUpIcon"
					tabler="IconTrendingUp"
					hugeicons="ChartUpIcon"
					phosphor="TrendUpIcon"
					remixicon="RiLineChartLine"
					class="size-4"
				/>
			</div>
			<div class="flex items-center gap-2 leading-none text-muted-foreground">
				{previewCopy("January - June 2024", "2024 年 1 月至 6 月")}
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
