<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleUtc } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "面积图 · 百分比堆叠" : "Area Chart - Stacked Expanded");
	const locale = $derived(chinese ? "zh-CN" : "en-US");

	const chartData = [
		{ date: new Date("2024-01-01"), desktop: 186, mobile: 80, other: 45 },
		{ date: new Date("2024-02-01"), desktop: 305, mobile: 200, other: 100 },
		{ date: new Date("2024-03-01"), desktop: 237, mobile: 120, other: 150 },
		{ date: new Date("2024-04-01"), desktop: 73, mobile: 190, other: 50 },
		{ date: new Date("2024-05-01"), desktop: 209, mobile: 130, other: 100 },
		{ date: new Date("2024-06-01"), desktop: 214, mobile: 140, other: 160 },
	];

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)" },
		mobile: { label: chinese ? "移动端" : "Mobile", color: "var(--chart-2)" },
		other: { label: chinese ? "其他" : "Other", color: "var(--chart-3)" },
	} satisfies Chart.ChartConfig);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{title}</Card.Title>
		<Card.Description
			>{chinese
				? "最近 6 个月的访客总数"
				: "Showing total visitors for the last 6 months"}</Card.Description
		>
	</Card.Header>
	<Card.Content>
		<Chart.Container role="group" aria-label={title} config={chartConfig}>
			<AreaChart
				data={chartData}
				x="date"
				xScale={scaleUtc()}
				seriesLayout="stackExpand"
				axis="x"
				series={[
					{
						key: "other",
						label: chartConfig.other.label,
						color: chartConfig.other.color,
					},
					{
						key: "mobile",
						label: chartConfig.mobile.label,
						color: chartConfig.mobile.color,
					},
					{
						key: "desktop",
						label: chartConfig.desktop.label,
						color: chartConfig.desktop.color,
					},
				]}
				props={{
					area: {
						curve: curveNatural,
						fillOpacity: 0.4,
						line: { class: "stroke-1" },
						motion: "tween",
					},
					xAxis: {
						format: (v: Date) => v.toLocaleDateString(locale, { timeZone: "UTC", month: "short" }),
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip
						labelFormatter={(v: Date) => {
							return v.toLocaleDateString(locale, {
								timeZone: "UTC",
								month: "long",
							});
						}}
						indicator="line"
					/>
				{/snippet}
			</AreaChart>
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
					{chinese ? "2024 年 1 月至 6 月" : "January - June 2024"}
				</div>
			</div>
		</div>
	</Card.Footer>
</Card.Root>
