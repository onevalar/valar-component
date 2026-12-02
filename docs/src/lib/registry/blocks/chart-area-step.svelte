<script lang="ts">
	import ActivityIcon from "@lucide/svelte/icons/activity";
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleUtc } from "d3-scale";
	import { curveStep } from "d3-shape";
	import { AreaChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "面积图 · 阶梯" : "Area Chart - Step");
	const locale = $derived(chinese ? "zh-CN" : "en-US");

	const chartData = [
		{ date: new Date("2024-01-01"), desktop: 186 },
		{ date: new Date("2024-02-01"), desktop: 305 },
		{ date: new Date("2024-03-01"), desktop: 237 },
		{ date: new Date("2024-04-01"), desktop: 73 },
		{ date: new Date("2024-05-01"), desktop: 209 },
		{ date: new Date("2024-06-01"), desktop: 214 },
	];

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)", icon: ActivityIcon },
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
				series={[
					{
						key: "desktop",
						label: chartConfig.desktop.label,
						color: chartConfig.desktop.color,
					},
				]}
				seriesLayout="stack"
				props={{
					area: {
						curve: curveStep,
						fillOpacity: 0.4,
						line: { class: "stroke-1" },
						motion: "tween",
					},
					xAxis: {
						format: (v: Date) => v.toLocaleDateString(locale, { timeZone: "UTC", month: "short" }),
					},
					yAxis: { format: () => "" },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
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
