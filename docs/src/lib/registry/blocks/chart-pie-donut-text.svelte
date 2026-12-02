<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { PieChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "饼图 · 带文字的环形" : "Pie Chart - Donut with Text");

	const chartData = [
		{ browser: "chrome", visitors: 275, color: "var(--color-chrome)" },
		{ browser: "safari", visitors: 200, color: "var(--color-safari)" },
		{ browser: "firefox", visitors: 287, color: "var(--color-firefox)" },
		{ browser: "edge", visitors: 173, color: "var(--color-edge)" },
		{ browser: "other", visitors: 190, color: "var(--color-other)" },
	];

	const chartConfig = $derived({
		visitors: { label: chinese ? "访客数" : "Visitors" },
		chrome: { label: "Chrome", color: "var(--chart-1)" },
		safari: { label: "Safari", color: "var(--chart-2)" },
		firefox: { label: "Firefox", color: "var(--chart-3)" },
		edge: { label: "Edge", color: "var(--chart-4)" },
		other: { label: chinese ? "其他" : "Other", color: "var(--chart-5)" },
	} satisfies Chart.ChartConfig);

	const totalVisitors = chartData.reduce((acc, curr) => acc + curr.visitors, 0);
</script>

<Card.Root class="flex flex-col">
	<Card.Header class="items-center">
		<Card.Title>{title}</Card.Title>
		<Card.Description>{chinese ? "2024 年 1 月至 6 月" : "January - June 2024"}</Card.Description>
	</Card.Header>
	<Card.Content class="flex-1">
		<Chart.Container
			role="group"
			aria-label={title}
			config={chartConfig}
			class="mx-auto aspect-square max-h-[250px]"
		>
			<PieChart
				data={chartData}
				key="browser"
				value="visitors"
				c="color"
				innerRadius={60}
				padding={28}
				props={{ pie: { motion: "tween" } }}
			>
				{#snippet aboveMarks()}
					<Text
						value={String(totalVisitors)}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-foreground text-3xl! font-bold"
						dy={3}
					/>
					<Text
						value={chinese ? "访客数" : "Visitors"}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-muted-foreground! text-muted-foreground"
						dy={22}
					/>
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
				{/snippet}
			</PieChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-2 text-sm">
		<div class="flex items-center gap-2 leading-none font-medium">
			{chinese ? "本月增长 5.2%" : "Trending up by 5.2% this month"}
			<TrendingUpIcon class="size-4" />
		</div>
		<div class="leading-none text-muted-foreground">
			{chinese ? "最近 6 个月的访客总数" : "Showing total visitors for the last 6 months"}
		</div>
	</Card.Footer>
</Card.Root>
