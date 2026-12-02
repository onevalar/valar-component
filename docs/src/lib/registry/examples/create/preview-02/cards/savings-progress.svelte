<script lang="ts">
	import { PieChart, Text } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";

	const chartData = [
		{ name: "saved", value: 24000, color: "var(--color-saved)" },
		{ name: "remaining", value: 6000, color: "var(--color-remaining)" },
	];

	const chartConfig = {
		saved: {
			get label() {
				return previewCopy("Saved", "已存入");
			},
			color: "var(--chart-2)",
		},
		remaining: {
			get label() {
				return previewCopy("Remaining", "剩余");
			},
			color: "var(--chart-1)",
		},
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Content>
		<Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-[220px]">
			<PieChart data={chartData} key="name" value="value" c="color" innerRadius={0.8} padding={28}>
				{#snippet aboveMarks()}
					<Text
						value="$24,000"
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-foreground text-2xl! font-bold"
						dy={-8}
					/>
					<Text
						value={previewCopy("80% of $30,000", "已存入目标 $30,000 的 80%")}
						textAnchor="middle"
						verticalAnchor="middle"
						class="fill-muted-foreground! text-muted-foreground"
						dy={14}
					/>
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel />
				{/snippet}
			</PieChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-0">
		<div class="flex w-full items-center justify-between py-3">
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Projected Finish", "预计完成时间")}</span
			>
			<span class="text-sm font-semibold">{previewCopy("October 2024", "2024 年 10 月")}</span>
		</div>
		<Separator />
		<div class="flex w-full items-center justify-between py-3">
			<span class="text-sm text-muted-foreground">{previewCopy("Monthly Average", "月平均额")}</span
			>
			<span class="text-sm font-semibold tabular-nums">$1,250</span>
		</div>
		<Separator />
		<div class="flex w-full items-center justify-between py-3">
			<span class="text-sm text-muted-foreground"
				>{previewCopy("Top Contributor", "主要资金来源")}</span
			>
			<span class="text-sm font-semibold">{previewCopy("Auto-Transfer", "自动转账")}</span>
		</div>
	</Card.Footer>
</Card.Root>
