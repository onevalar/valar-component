<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const chartData = [
		{ month: "Dec", amount: 800 },
		{ month: "Jan", amount: 1100 },
		{ month: "Feb", amount: 900 },
		{ month: "Mar", amount: 1300 },
		{ month: "Apr", amount: 750 },
		{ month: "May", amount: 1400 },
	];

	const chartConfig = {
		amount: {
			get label() {
				return previewCopy("Contribution", "存入金额");
			},
			color: "var(--chart-2)",
		},
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Contribution History", "存入记录")}</Card.Title>
		<Card.Description
			>{previewCopy("Last 6 months of activity", "最近 6 个月的存入情况")}</Card.Description
		>
		<Card.Action>
			<Badge variant="secondary">{previewCopy("+12% vs last month", "较上月增长 12%")}</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig} class="h-[200px] w-full">
			<BarChart
				data={chartData}
				x="month"
				xScale={scaleBand().padding(0.25)}
				axis="x"
				rule={false}
				series={[
					{
						key: "amount",
						label: chartConfig.amount.label,
						color: chartConfig.amount.color,
					},
				]}
				props={{
					bars: { stroke: "none", rounded: "top" },
					xAxis: { tickLength: 0, format: (d: string) => monthTick(d) },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel class="min-w-40" />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-4">
		<div class="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
			<Item.Root variant="muted" class="flex-col items-stretch">
				<Item.Content class="gap-1">
					<Item.Description
						class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
					>
						{previewCopy("Upcoming", "下次存入")}
					</Item.Description>
					<span class="cn-font-heading text-lg font-semibold"
						>{previewCopy("May 25, 2024", "2024 年 5 月 25 日")}</span
					>
					<span class="text-sm text-muted-foreground"
						>{previewCopy("$1,000 scheduled", "计划存入 $1,000")}</span
					>
				</Item.Content>
			</Item.Root>
			<Item.Root variant="muted" class="flex-col items-stretch">
				<Item.Content class="gap-1">
					<Item.Description
						class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
					>
						{previewCopy("Auto-Save Plan", "自动储蓄计划")}
					</Item.Description>
					<span class="cn-font-heading text-lg font-semibold"
						>{previewCopy("Accelerated", "加速储蓄")}</span
					>
					<span class="text-sm text-muted-foreground"
						>{previewCopy("Recurring weekly", "每周存入")}</span
					>
				</Item.Content>
			</Item.Root>
		</div>
		<Button class="w-full">{previewCopy("View Full Report", "查看完整报告")}</Button>
	</Card.Footer>
</Card.Root>
