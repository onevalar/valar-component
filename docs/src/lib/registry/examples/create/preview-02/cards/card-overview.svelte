<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { monthTick, previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const activityData = [
		{ month: "Jan", amount: 40 },
		{ month: "Feb", amount: 55 },
		{ month: "Mar", amount: 35 },
		{ month: "Apr", amount: 60 },
		{ month: "May", amount: 45 },
		{ month: "Jun", amount: 50 },
		{ month: "Jul", amount: 65 },
		{ month: "Aug", amount: 40 },
		{ month: "Sep", amount: 55 },
		{ month: "Oct", amount: 70 },
		{ month: "Nov", amount: 45 },
		{ month: "Dec", amount: 80 },
	];

	const chartConfig = {
		amount: {
			get label() {
				return previewCopy("Activity", "交易活动");
			},
			color: "var(--chart-2)",
		},
	} satisfies Chart.ChartConfig;
</script>

<div class="grid grid-cols-2 gap-3">
	<Card.Root>
		<Card.Content>
			<Card.Description>{previewCopy("Card Balance", "卡片余额")}</Card.Description>
			<Card.Title class="text-2xl tabular-nums">US$12.94</Card.Title>
			<Card.Description class="tabular-nums"
				>{previewCopy("US$11,337.06 Available", "可用余额 US$11,337.06")}</Card.Description
			>
		</Card.Content>
	</Card.Root>
	<Card.Root class="flex flex-col justify-between">
		<Card.Content class="flex flex-1 flex-col justify-between">
			<div class="flex flex-col gap-1">
				<Card.Description>{previewCopy("Payment Due", "还款日")}</Card.Description>
				<Card.Title class="text-2xl">{previewCopy("1 Apr", "4 月 1 日")}</Card.Title>
			</div>
			<Button variant="outline" size="sm" class="mt-3 w-full"
				>{previewCopy("Pay Early", "提前还款")}</Button
			>
		</Card.Content>
	</Card.Root>
	<Card.Root class="col-span-2">
		<Card.Content class="flex flex-col gap-2">
			<div class="flex items-center justify-between">
				<Card.Description>{previewCopy("Yearly Activity", "全年交易记录")}</Card.Description>
				<Badge variant="secondary">{previewCopy("+US$0.25 Daily Cash", "每日返现 +US$0.25")}</Badge>
			</div>
			<Chart.Container config={chartConfig} class="h-20 w-full">
				<BarChart
					data={activityData}
					x="month"
					xScale={scaleBand().padding(0.2)}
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
						bars: { rounded: "top" },
						xAxis: {
							format: (v: string) => monthTick(v, true),
							tickLength: 0,
							class: "text-[10px]",
						},
					}}
				>
					{#snippet tooltip()}
						<Chart.Tooltip hideLabel />
					{/snippet}
				</BarChart>
			</Chart.Container>
		</Card.Content>
	</Card.Root>
</div>
