<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const sleepChartData = [
		{ hour: "10pm", deep: 0, light: 30, rem: 0 },
		{ hour: "11pm", deep: 20, light: 10, rem: 0 },
		{ hour: "12am", deep: 40, light: 0, rem: 10 },
		{ hour: "1am", deep: 30, light: 5, rem: 15 },
		{ hour: "2am", deep: 10, light: 20, rem: 30 },
		{ hour: "3am", deep: 25, light: 10, rem: 20 },
		{ hour: "4am", deep: 15, light: 25, rem: 10 },
		{ hour: "5am", deep: 5, light: 35, rem: 15 },
		{ hour: "6am", deep: 0, light: 20, rem: 25 },
	];

	const sleepChartConfig = {
		deep: {
			get label() {
				return previewCopy("Deep", "深睡");
			},
			color: "var(--chart-1)",
		},
		light: {
			get label() {
				return previewCopy("Light", "浅睡");
			},
			color: "var(--chart-2)",
		},
		rem: {
			label: "REM",
			color: "var(--chart-3)",
		},
	} satisfies Chart.ChartConfig;

	const stats = [
		{
			get label() {
				return previewCopy("Deep", "深睡");
			},
			value: "2h 10m",
		},
		{
			get label() {
				return previewCopy("Light", "浅睡");
			},
			value: "3h 48m",
		},
		{ label: "REM", value: "1h 26m" },
		{
			get label() {
				return previewCopy("Score", "评分");
			},
			value: "84",
		},
	];
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>{previewCopy("Sleep Report", "睡眠报告")}</Card.Title>
		<Card.Description
			>{previewCopy("Last night · 7h 24m", "昨晚 · 7 小时 24 分钟")}</Card.Description
		>
	</Card.Header>
	<Card.Content class="flex flex-col gap-3">
		<Chart.Container config={sleepChartConfig} class="h-32 w-full">
			<BarChart
				data={sleepChartData}
				xScale={scaleBand().padding(0.4)}
				x="hour"
				rule={false}
				series={[
					{
						key: "deep",
						label: sleepChartConfig.deep.label,
						color: sleepChartConfig.deep.color,
						props: { rounded: "none" },
					},
					{
						key: "light",
						label: sleepChartConfig.light.label,
						color: sleepChartConfig.light.color,
						props: { rounded: "none" },
					},
					{
						key: "rem",
						label: "REM",
						color: sleepChartConfig.rem.color,
						props: { rounded: "top" },
					},
				]}
				seriesLayout="stack"
				props={{
					bars: { stroke: "none" },
				}}
				axis={false}
				tooltipContext={false}
			/>
		</Chart.Container>
		<div class="grid grid-cols-4 gap-2">
			{#each stats as { label, value } (label)}
				<div class="text-center">
					<div class="text-sm font-medium tabular-nums">
						{previewCopy(value, value.replace("h ", "时").replace("m", "分"))}
					</div>
					<div class="text-xs text-muted-foreground">{label}</div>
				</div>
			{/each}
		</div>
	</Card.Content>
	<Card.Footer>
		<Badge variant="outline">{previewCopy("Good", "良好")}</Badge>
		<Button variant="outline" size="sm" class="ml-auto">{previewCopy("Details", "详情")}</Button>
	</Card.Footer>
</Card.Root>
