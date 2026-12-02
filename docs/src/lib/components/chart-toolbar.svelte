<script lang="ts">
	import AreaChartIcon from "@lucide/svelte/icons/area-chart";
	import BarChartBigIcon from "@lucide/svelte/icons/bar-chart-big";
	import HexagonIcon from "@lucide/svelte/icons/hexagon";
	import LineChartIcon from "@lucide/svelte/icons/line-chart";
	import MousePointer2Icon from "@lucide/svelte/icons/mouse-pointer-2";
	import PieChartIcon from "@lucide/svelte/icons/pie-chart";
	import RadarIcon from "@lucide/svelte/icons/radar";
	import { useLocale } from "$lib/i18n/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";
	import { cn } from "$lib/utils.js";
	import ChartCodeViewer from "./chart-code-viewer.svelte";
	import ChartCopyButton from "./chart-copy-button.svelte";
	import type { HighlightedBlock } from "../../routes/api/block/[block]/+server.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		chart,
		class: className,
		children,
	}: HTMLAttributes<HTMLDivElement> & { chart: HighlightedBlock } = $props();

	let code = $state("");
	const locale = useLocale();

	$effect(() => {
		const file = chart?.files?.[0];
		if (!file) {
			code = "";
			return;
		}

		const highlighted = file?.highlightedContent ?? "";

		const pre = document.createElement("pre");
		pre.innerHTML = highlighted;
		code = pre.textContent ?? "";
	});
</script>

{#snippet ChartTitle(chart: HighlightedBlock)}
	{#if chart.name.includes("chart-line")}
		<LineChartIcon /> {locale.isChinese ? "折线图" : "Line Chart"}
	{:else if chart.name.includes("chart-bar")}
		<BarChartBigIcon /> {locale.isChinese ? "条形图" : "Bar Chart"}
	{:else if chart.name.includes("chart-pie")}
		<PieChartIcon /> {locale.isChinese ? "饼图" : "Pie Chart"}
	{:else if chart.name.includes("chart-area")}
		<AreaChartIcon /> {locale.isChinese ? "面积图" : "Area Chart"}
	{:else if chart.name.includes("chart-radar")}
		<HexagonIcon /> {locale.isChinese ? "雷达图" : "Radar Chart"}
	{:else if chart.name.includes("chart-radial")}
		<RadarIcon /> {locale.isChinese ? "径向图" : "Radial Chart"}
	{:else if chart.name.includes("chart-tooltip")}
		<MousePointer2Icon /> {locale.isChinese ? "工具提示" : "Tooltip"}
	{:else}
		{chart.name}
	{/if}
{/snippet}

<div class={cn("flex items-center gap-2", className)}>
	<div
		class="flex items-center gap-1.5 ps-1 text-[13px] text-muted-foreground [&>svg]:h-[0.9rem] [&>svg]:w-[0.9rem]"
	>
		{@render ChartTitle(chart)}
	</div>
	<div class="ms-auto flex items-center gap-2 [&>form]:flex">
		<ChartCopyButton
			{code}
			class="h-6 w-6 rounded-[6px] bg-transparent text-foreground shadow-none hover:bg-muted dark:text-foreground [&_svg]:h-3 [&_svg]:w-3"
		/>
		<Separator
			orientation="vertical"
			class="mx-0 hidden md:flex data-vertical:h-4 data-vertical:self-auto"
		/>
		<ChartCodeViewer {chart} {code}>{@render children?.()}</ChartCodeViewer>
	</div>
</div>
