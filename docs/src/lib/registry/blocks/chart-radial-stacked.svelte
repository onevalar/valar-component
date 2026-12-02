<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { PieChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	let { chinese = false }: { chinese?: boolean } = $props();
	const title = $derived(chinese ? "径向图 · 堆叠" : "Radial Chart - Stacked");

	const chartData = [{ month: "january", desktop: 1260, mobile: 570 }];

	const chartConfig = $derived({
		desktop: { label: chinese ? "桌面端" : "Desktop", color: "var(--chart-1)" },
		mobile: { label: chinese ? "移动端" : "Mobile", color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig);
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
				data={[
					{ platform: "mobile", visitors: 570, color: chartConfig.mobile.color },
					{ platform: "desktop", visitors: 1260, color: chartConfig.desktop.color },
				]}
				key="platform"
				value="visitors"
				c="color"
				innerRadius={76}
				padding={29}
				range={[-90, 90]}
				props={{ pie: { sort: null } }}
				cornerRadius={4}
			>
				{#snippet aboveMarks()}
					<Text
						value={String(chartData[0].desktop + chartData[0].mobile)}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-foreground text-2xl! font-bold"
						dy={-24}
					/>
					<Text
						value={chinese ? "访客数" : "Visitors"}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-muted-foreground! text-muted-foreground"
						dy={-4}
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
