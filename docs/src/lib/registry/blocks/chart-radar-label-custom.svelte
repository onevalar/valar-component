<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { curveLinearClosed } from "d3-shape";
	import { Axis, LineChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "雷达图 · 自定义标签" : "Radar Chart - Custom Label");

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
	<Card.Header class="items-center">
		<Card.Title>{title}</Card.Title>
		<Card.Description
			>{chinese
				? "最近 6 个月的访客总数"
				: "Showing total visitors for the last 6 months"}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex-1">
		<Chart.Container
			role="group"
			aria-label={title}
			config={chartConfig}
			class="mx-auto aspect-square max-h-[250px]"
		>
			<LineChart
				data={chartData}
				series={[
					{
						key: "desktop",
						label: chartConfig.desktop.label,
						color: chartConfig.desktop.color,
						props: {
							fill: chartConfig.desktop.color,
							fillOpacity: 0.6,
						},
					},
					{
						key: "mobile",
						label: chartConfig.mobile.label,
						color: chartConfig.mobile.color,
						props: {
							fill: chartConfig.mobile.color,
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
				{#snippet axis()}
					<Axis placement="angle" tickLength={0}>
						{#snippet tickLabel({ props, index })}
							{@const y = props.y
								? typeof props.y === "number"
									? props.y
									: typeof props.y === "string"
										? Number.parseInt(props.y)
										: 0
								: 0}
							{@const data = chartData[index]}
							<Text {...props} {y} value="{data.desktop} / {data.mobile}" class="fill-foreground" />
							<Text {...props} y={y + 14} />
						{/snippet}
					</Axis>
					<Axis placement="radius" format={() => ""} />
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip />
				{/snippet}
			</LineChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-2 text-sm">
		<div class="flex items-center gap-2 leading-none font-medium">
			{chinese ? "本月增长 5.2%" : "Trending up by 5.2% this month"}
			<TrendingUpIcon class="size-4" />
		</div>
		<div class="flex items-center gap-2 leading-none text-muted-foreground">
			{chinese ? "2024 年 1 月至 6 月" : "January - June 2024"}
		</div>
	</Card.Footer>
</Card.Root>
