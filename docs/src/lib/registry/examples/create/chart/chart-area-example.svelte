<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";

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
</script>

<Example title="Area Chart">
	<Card.Root class="w-full">
		<Card.Header>
			<Card.Title>{previewCopy("Area Chart", "面积图")}</Card.Title>
			<Card.Description
				>{previewCopy(
					"Showing total visitors for the last 6 months",
					"显示过去六个月的访客总数"
				)}</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<Chart.Container config={areaChartConfig}>
				<AreaChart
					data={areaChartData}
					x="month"
					xScale={scaleBand()}
					axis="x"
					series={[
						{
							key: "desktop",
							label: areaChartConfig.desktop.label,
							color: areaChartConfig.desktop.color,
						},
					]}
					props={{
						area: {
							curve: curveNatural,
							fillOpacity: 0.4,
							motion: "tween",
						},
						xAxis: {
							format: (d) => monthTick(d),
							tickLength: 0,
						},
					}}
				>
					{#snippet tooltip()}
						<Chart.Tooltip
							labelFormatter={(month) => previewCopy(month, monthTick(month))}
							indicator="line"
						/>
					{/snippet}
				</AreaChart>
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
						{previewCopy("January - June 2024", "2024 年 1 月至 6 月")}
					</div>
				</div>
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
