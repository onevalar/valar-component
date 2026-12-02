<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";

	const barChartData = [
		{ month: "January", desktop: 186, mobile: 80 },
		{ month: "February", desktop: 305, mobile: 200 },
		{ month: "March", desktop: 237, mobile: 120 },
		{ month: "April", desktop: 73, mobile: 190 },
		{ month: "May", desktop: 209, mobile: 130 },
		{ month: "June", desktop: 214, mobile: 140 },
	];

	const barChartConfig = {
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

	const desktopTotal = barChartData.reduce((sum, item) => sum + item.desktop, 0);
	const mobileTotal = barChartData.reduce((sum, item) => sum + item.mobile, 0);
	const desktopDelta = Math.round(((desktopTotal - mobileTotal) / mobileTotal) * 100);
	const desktopDeltaPrefix = desktopDelta > 0 ? "+" : "";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Traffic Channels", "流量渠道")}</Card.Title>
		<Card.Description
			>{previewCopy(
				"Desktop vs mobile over the last 6 months",
				"过去 6 个月桌面端与移动端对比"
			)}</Card.Description
		>
		<Card.Action>
			<ToggleGroup.Root
				aria-label={previewCopy("Time range", "时间范围")}
				type="single"
				value="6m"
				variant="outline"
				size="sm"
			>
				<ToggleGroup.Item value="6m">{previewCopy("6M", "6 个月")}</ToggleGroup.Item>
				<ToggleGroup.Item value="12m">{previewCopy("12M", "12 个月")}</ToggleGroup.Item>
			</ToggleGroup.Root>
		</Card.Action>
	</Card.Header>
	<Card.Content class="pt-0">
		<Chart.Container config={barChartConfig} class="max-h-[180px] w-full">
			<BarChart
				data={barChartData}
				xScale={scaleBand().padding(0.25)}
				x="month"
				axis="x"
				x1Scale={scaleBand().paddingInner(0.2)}
				seriesLayout="group"
				rule={false}
				props={{
					bars: {
						stroke: "none",
						rounded: "all",
					},
					xAxis: {
						format: (d: string) => monthTick(d),
						tickLength: 0,
					},
				}}
				series={[
					{
						key: "desktop",
						label: barChartConfig.desktop.label,
						color: barChartConfig.desktop.color,
					},
					{
						key: "mobile",
						label: barChartConfig.mobile.label,
						color: barChartConfig.mobile.color,
					},
				]}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="dashed" />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer>
		<div class="grid w-full grid-cols-3 divide-x divide-border/60">
			<div class="px-2 text-center">
				<div class="text-[0.65rem] text-muted-foreground uppercase">
					{previewCopy("Desktop", "桌面端")}
				</div>
				<div class="text-sm font-medium tabular-nums">
					{desktopTotal.toLocaleString()}
				</div>
			</div>
			<div class="px-2 text-center">
				<div class="text-[0.65rem] text-muted-foreground uppercase">
					{previewCopy("Mobile", "移动端")}
				</div>
				<div class="text-sm font-medium tabular-nums">
					{mobileTotal.toLocaleString()}
				</div>
			</div>
			<div class="px-2 text-center">
				<div class="text-[0.65rem] text-muted-foreground uppercase">
					{previewCopy("Mix Delta", "占比变化")}
				</div>
				<div class="text-sm font-medium tabular-nums">
					{desktopDeltaPrefix}{desktopDelta}%
				</div>
			</div>
		</div>
	</Card.Footer>
</Card.Root>
