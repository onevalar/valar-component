<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleUtc } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { Area, AreaChart, LinearGradient } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "面积图 · 渐变" : "Area Chart - Gradient");
	const locale = $derived(chinese ? "zh-CN" : "en-US");

	const chartData = [
		{ date: new Date("2024-01-01"), desktop: 186, mobile: 80 },
		{ date: new Date("2024-02-01"), desktop: 305, mobile: 200 },
		{ date: new Date("2024-03-01"), desktop: 237, mobile: 120 },
		{ date: new Date("2024-04-01"), desktop: 73, mobile: 190 },
		{ date: new Date("2024-05-01"), desktop: 209, mobile: 130 },
		{ date: new Date("2024-06-01"), desktop: 214, mobile: 140 },
	];

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)" },
		mobile: { label: chinese ? "移动端" : "Mobile", color: "var(--chart-2)" },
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
				yPadding={[0, 25]}
				series={[
					{
						key: "mobile",
						label: chartConfig.mobile.label,
						color: "var(--color-mobile)",
					},
					{
						key: "desktop",
						label: chartConfig.desktop.label,
						color: "var(--color-desktop)",
					},
				]}
				seriesLayout="stack"
				props={{
					xAxis: {
						format: (v: Date) => v.toLocaleDateString(locale, { timeZone: "UTC", month: "short" }),
					},
					yAxis: { format: () => "" },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip
						indicator="dot"
						labelFormatter={(v: Date) => {
							return v.toLocaleDateString(locale, {
								timeZone: "UTC",
								month: "long",
							});
						}}
					/>
				{/snippet}
				{#snippet marks({ context })}
					{#each context.series.visibleSeries as s (s.key)}
						<LinearGradient
							stops={[s.color ?? "", "color-mix(in lch, " + s.color + " 10%, transparent)"]}
							vertical
						>
							{#snippet children({ gradient })}
								<Area
									seriesKey={s.key}
									curve={curveNatural}
									fillOpacity={0.4}
									line={{ class: "stroke-1" }}
									motion="tween"
									{...s.props}
									fill={gradient}
								/>
							{/snippet}
						</LinearGradient>
					{/each}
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
