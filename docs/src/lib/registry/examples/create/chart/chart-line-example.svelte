<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { curveMonotoneX } from "d3-shape";
	import { LineChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

	const lineChartData = [
		{ month: "January", desktop: 186, mobile: 80 },
		{ month: "February", desktop: 305, mobile: 200 },
		{ month: "March", desktop: 237, mobile: 120 },
		{ month: "April", desktop: 73, mobile: 190 },
		{ month: "May", desktop: 209, mobile: 130 },
		{ month: "June", desktop: 214, mobile: 140 },
	];

	const lineChartConfig = {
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

<Example title="Line Chart">
	<Card.Root class="w-full">
		<Card.Header>
			<Card.Title>{previewCopy("Line Chart - Multiple", "多系列折线图")}</Card.Title>
			<Card.Description
				>{previewCopy("January - June 2024", "2024 年 1 月至 6 月")}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<Chart.Container config={lineChartConfig}>
				<LineChart
					data={lineChartData}
					x="month"
					xScale={scaleBand()}
					axis="x"
					series={[
						{
							key: "desktop",
							label: lineChartConfig.desktop.label,
							color: lineChartConfig.desktop.color,
						},
						{
							key: "mobile",
							label: lineChartConfig.mobile.label,
							color: lineChartConfig.mobile.color,
						},
					]}
					props={{
						spline: {
							curve: curveMonotoneX,
							strokeWidth: 2,
							motion: "tween",
						},
						xAxis: {
							format: (d) => monthTick(d),
							tickLength: 0,
						},
						highlight: { points: false },
					}}
				>
					{#snippet tooltip()}
						<Chart.Tooltip labelFormatter={(month) => previewCopy(month, monthTick(month))} />
					{/snippet}
				</LineChart>
			</Chart.Container>
		</Card.Content>
		<Card.Footer>
			<div class="flex w-full items-start gap-2">
				<div class="grid gap-2">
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
						{previewCopy(
							"Showing total visitors for the last 6 months",
							"显示过去六个月的访客总数"
						)}
					</div>
				</div>
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
