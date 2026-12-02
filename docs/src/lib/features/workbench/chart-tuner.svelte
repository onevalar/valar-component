<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { scaleBand } from "d3-scale";
	import { BarChart, LineChart } from "layerchart";
	import * as Chart from "$lib/registry/ui/chart/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { CHART_SPEC } from "./chart-tuning.js";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	type Pane = "current" | "before";
	const id = $props.id();
	let states = $state({
		current: { kind: "bar" as "bar" | "line" },
		before: { kind: "bar" as "bar" | "line" },
	});
	const data = [
		{ month: 1, desktop: 186, mobile: 80 },
		{ month: 2, desktop: 305, mobile: 200 },
		{ month: 3, desktop: 237, mobile: 120 },
		{ month: 4, desktop: 73, mobile: 190 },
		{ month: 5, desktop: 209, mobile: 130 },
		{ month: 6, desktop: 214, mobile: 140 },
	];
	const config = {
		desktop: { label: wb("桌面访问", "Desktop visits"), color: "var(--chart-1)" },
		mobile: { label: wb("移动访问", "Mobile visits"), color: "var(--chart-2)" },
	} satisfies Chart.ChartConfig;
	const series = [
		{ key: "desktop", label: config.desktop.label, color: config.desktop.color },
		{ key: "mobile", label: config.mobile.label, color: config.mobile.color },
	];
	const monthLabel = (month: number) => (workbenchChinese() ? `${month}月` : `Month ${month}`);
</script>

{#snippet canvas(pane: Pane)}
	<section class="grid min-w-0 gap-4 p-4 md:p-6" aria-labelledby={`${id}-${pane}-heading`}>
		<h3 id={`${id}-${pane}-heading`} class="text-sm font-medium">
			{wb("一月至六月访问量", "Visits from January to June")}
		</h3>
		<p id={`${id}-${pane}-instructions`} class="text-xs text-muted-foreground">
			{wb(
				"悬停图表查看真实 LayerChart 提示框；只调外层留白和标题／系列区间距，内部系列行距保持不变。 数值以默认 4px 间距刻度计，跟随全局 --spacing 缩放。",
				"Hover to see the LayerChart tooltip. Adjust outer padding and the gap between the heading and series, not the spacing between series rows. Values use a 4px scale that follows --spacing.",
			)}
		</p>
		<div class="flex flex-wrap items-center gap-3">
			<label for={`${id}-${pane}-kind`} class="text-sm"
				>{wb("图表类型（仅预览）", "Chart type (preview only)")}</label
			>
			<NativeSelect id={`${id}-${pane}-kind`} size="sm" bind:value={states[pane].kind}>
				<NativeSelectOption value="bar">{wb("柱状图", "Bar chart")}</NativeSelectOption>
				<NativeSelectOption value="line">{wb("折线图", "Line chart")}</NativeSelectOption>
			</NativeSelect>
		</div>
		<!-- Keep the real portal and chart color variables inside this pane. Never add this
		     target to the ordinary page sample, or unrelated charts could use its fallback. -->
		{#key states[pane].kind}
			<Chart.Container
				{config}
				class="PortalTarget aspect-auto h-64 w-full"
				aria-labelledby={`${id}-${pane}-heading`}
				aria-describedby={`${id}-${pane}-instructions ${id}-${pane}-summary`}
			>
				{#if states[pane].kind === "bar"}
					<BarChart
						{data}
						x="month"
						xScale={scaleBand().padding(0.25)}
						{series}
						seriesLayout="group"
						legend
						axis="x"
						rule={false}
						grid={false}
						props={{ xAxis: { format: monthLabel } }}
					>
						{#snippet tooltip()}
							<Chart.Tooltip labelFormatter={monthLabel} />
						{/snippet}
					</BarChart>
				{:else}
					<LineChart
						{data}
						x="month"
						{series}
						legend
						axis="x"
						props={{ xAxis: { format: monthLabel, ticks: data.map((row) => row.month) } }}
					>
						{#snippet tooltip()}
							<Chart.Tooltip labelFormatter={monthLabel} />
						{/snippet}
					</LineChart>
				{/if}
			</Chart.Container>
		{/key}
		<p id={`${id}-${pane}-summary`} class="text-sm">
			{wb(
				"六月桌面访问 214 次、移动访问 140 次；桌面访问最高为二月的 305 次。",
				"June had 214 desktop visits and 140 mobile visits. Desktop visits peaked in February at 305.",
			)}
		</p>
		<p class="text-xs text-muted-foreground">
			{wb(
				"图例可用 Tab 聚焦、Enter 或空格选择系列；点位提示不提供键盘逐点导航，精确数据见下表。 切换类型会重置该图的图例选择，不影响另一侧。",
				"Tab to the legend and press Enter or Space to select a series. Use the table for exact values; individual points do not support keyboard navigation. Changing chart type resets only this pane’s legend selection.",
			)}
		</p>
		<div class="min-w-0 overflow-x-auto">
			<table class="w-full text-left text-sm">
				<caption class="mb-2 text-left text-xs text-muted-foreground">
					{wb(
						"一月至六月全部系列数据（访问次数，不随图例选择隐藏）",
						"Visits by month, January through June (all series, regardless of legend selection)",
					)}
				</caption>
				<thead>
					<tr class="border-b">
						<th scope="col" class="px-2 py-1">{wb("月份", "Month")}</th>
						<th scope="col" class="px-2 py-1">{config.desktop.label}</th>
						<th scope="col" class="px-2 py-1">{config.mobile.label}</th>
					</tr>
				</thead>
				<tbody>
					{#each data as row (row.month)}
						<tr class="border-b">
							<th scope="row" class="px-2 py-1 font-normal">{monthLabel(row.month)}</th>
							<td class="px-2 py-1 tabular-nums">{row.desktop}</td>
							<td class="px-2 py-1 tabular-nums">{row.mobile}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
{/snippet}

<ComponentTuner spec={CHART_SPEC} {canvas}>{@render children()}</ComponentTuner>
