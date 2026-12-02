<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { Arc, ArcChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "径向图 · 标签" : "Radial Chart - Label");

	const chartData = [
		{ browser: "other", visitors: 90, color: "var(--color-other)" },
		{ browser: "edge", visitors: 173, color: "var(--color-edge)" },
		{ browser: "firefox", visitors: 187, color: "var(--color-firefox)" },
		{ browser: "safari", visitors: 200, color: "var(--color-safari)" },
		{ browser: "chrome", visitors: 275, color: "var(--color-chrome)" },
	];

	const chartConfig = $derived({
		visitors: { label: chinese ? "访客数" : "Visitors" },
		chrome: { label: "Chrome", color: "var(--chart-1)" },
		safari: { label: "Safari", color: "var(--chart-2)" },
		firefox: { label: "Firefox", color: "var(--chart-3)" },
		edge: { label: "Edge", color: "var(--chart-4)" },
		other: { label: chinese ? "其他" : "Other", color: "var(--chart-5)" },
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
			<ArcChart
				label="browser"
				value="visitors"
				outerRadius={-17}
				innerRadius={-12.5}
				padding={20}
				range={[180, -180]}
				maxValue={Math.max(...chartData.map((d) => d.visitors)) + 0}
				series={chartData.map((d) => ({
					key: d.browser,
					color: d.color,
					data: [d],
					label: chartConfig[d.browser as keyof typeof chartConfig].label,
				}))}
				props={{
					arc: { track: { fill: "var(--muted)" }, motion: "tween" },
					tooltip: { context: { hideDelay: 350 } },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel nameKey="browser" />
				{/snippet}
				{#snippet arc({ props, seriesIndex, context })}
					<Arc {...props}>
						{#snippet children({ getTrackTextProps })}
							<Text
								{...getTrackTextProps("middle", { startOffset: "1%" })}
								class="pointer-events-none capitalize select-none"
								value={context.series.visibleSeries[seriesIndex].label}
								fill="white"
							/>
						{/snippet}
					</Arc>
				{/snippet}
			</ArcChart>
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
