<script lang="ts">
	import { PieChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";

	const pieChartData = [
		{ browser: "Chrome", visitors: 275, color: "var(--color-Chrome)" },
		{ browser: "Safari", visitors: 200, color: "var(--color-Safari)" },
		{ browser: "Firefox", visitors: 287, color: "var(--color-Firefox)" },
		{ browser: "Edge", visitors: 173, color: "var(--color-Edge)" },
	];

	const pieChartConfig = {
		Visitors: {
			get label() {
				return previewCopy("Visitors", "访客");
			},
		},
		Chrome: { label: "Chrome", color: "var(--chart-1)" },
		Safari: { label: "Safari", color: "var(--chart-2)" },
		Firefox: { label: "Firefox", color: "var(--chart-3)" },
		Edge: { label: "Edge", color: "var(--chart-4)" },
	} satisfies Chart.ChartConfig;

	const totalVisitors = $derived(pieChartData.reduce((sum, item) => sum + item.visitors, 0));
	const topBrowser = $derived(
		pieChartData.reduce((max, item) => (item.visitors > max.visitors ? item : max))
	);
	const topBrowserShare = $derived(Math.round((topBrowser.visitors / totalVisitors) * 100));
	const topBrowserLabel = $derived(
		pieChartConfig[topBrowser.browser as keyof typeof pieChartConfig]?.label ?? "Top"
	);
</script>

<Card.Root>
	<Card.Header class="pb-0">
		<Card.Title>{previewCopy("Browser Share", "浏览器占比")}</Card.Title>
		<Card.Description>{previewCopy("January - June 2026", "2026 年 1 月至 6 月")}</Card.Description>
		<Card.Action>
			<Badge variant="outline">{topBrowserLabel}</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content class="pt-0">
		<Chart.Container config={pieChartConfig} class="mx-auto aspect-square max-h-[190px]">
			<PieChart
				data={pieChartData}
				key="browser"
				value="visitors"
				c="color"
				innerRadius={0.8}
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
						value={previewCopy("Visitors", "访客")}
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
	<Card.Footer class="flex-col items-stretch gap-2">
		<div class="flex items-center text-xs">
			<span class="font-medium">{topBrowserLabel}</span>
			<span class="ml-auto text-muted-foreground tabular-nums">
				{topBrowserShare}%
			</span>
		</div>
		<Progress value={topBrowserShare} class="**:data-[slot=progress-indicator]:bg-chart-3" />
	</Card.Footer>
</Card.Root>
