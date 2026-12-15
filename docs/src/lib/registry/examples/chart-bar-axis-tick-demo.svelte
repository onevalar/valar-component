<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const defaultCopy = {
		january: "January",
		february: "February",
		march: "March",
		april: "April",
		may: "May",
		june: "June",
		desktop: "Desktop",
		mobile: "Mobile",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const chartData = $derived([
		{ month: copy.january, desktop: 186, mobile: 80 },
		{ month: copy.february, desktop: 305, mobile: 200 },
		{ month: copy.march, desktop: 237, mobile: 120 },
		{ month: copy.april, desktop: 73, mobile: 190 },
		{ month: copy.may, desktop: 209, mobile: 130 },
		{ month: copy.june, desktop: 214, mobile: 140 },
	]);

	const chartConfig = $derived({
		desktop: {
			label: copy.desktop,
			color: "var(--chart-1)",
		},
		mobile: {
			label: copy.mobile,
			color: "var(--chart-2)",
		},
	} satisfies Chart.ChartConfig);
</script>

<Chart.Container config={chartConfig} class="min-h-[200px] w-full">
	<BarChart
		data={chartData}
		xScale={scaleBand().padding(0.25)}
		x="month"
		axis="x"
		tooltipContext={false}
		seriesLayout="group"
		series={[
			{
				key: "desktop",
				label: chartConfig.desktop.label,
				color: chartConfig.desktop.color,
			},
			{
				key: "mobile",
				label: chartConfig.mobile.label,
				color: chartConfig.mobile.color,
			},
		]}
		props={{
			bars: { stroke: "none", radius: 4, rounded: "top" },
			xAxis: {
				format: (d) => d.slice(0, 3),
			},
		}}
	/>
</Chart.Container>
