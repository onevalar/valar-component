<script lang="ts">
	import {
		ChartContainer,
		ChartTooltip,
		type ChartConfig,
	} from "@valar/svelte-ui/chart";
	import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/svelte-ui/empty";
	import { curveLinear } from "d3-shape";
	import { BarChart, LineChart } from "layerchart";
	import {
		CHART_SERIES,
		computeChartNiceMax,
		prefersReducedMotion,
		type ChartDatum,
		type ChartSeriesKey,
	} from "../../../groups/data/data";

	let {
		data,
		mode = "bar",
		onSelect,
		onToggleSeries,
	}: {
		data: ChartDatum[];
		mode?: "bar" | "line";
		onSelect?: (datum: ChartDatum) => void;
		onToggleSeries?: (key: ChartSeriesKey, visible: boolean) => void;
	} = $props();

	const chartConfig: ChartConfig = {
		desktop: { label: "Desktop", color: "var(--chart-1)" },
		mobile: { label: "Mobile", color: "var(--chart-2)" },
	};

	let hidden = $state<Set<ChartSeriesKey>>(new Set());
	let activeIndex = $state<number | null>(null);

	const visibleSeries = $derived(CHART_SERIES.filter((s) => !hidden.has(s.key)));
	const indexedData = $derived(data.map((d, index) => ({ ...d, index })));
	const niceMax = $derived(
		computeChartNiceMax(
			data,
			visibleSeries.map((s) => s.key),
		),
	);
	const chartSeries = $derived(
		visibleSeries.map((s) => ({
			key: s.key,
			label: s.label,
			color: `var(--color-${s.key})`,
		})),
	);
	const activeDatum = $derived(activeIndex !== null ? data[activeIndex] ?? null : null);
	const reduced = $derived(prefersReducedMotion());

	function toggleSeries(key: ChartSeriesKey) {
		const next = new Set(hidden);
		const willBeVisible = next.has(key);
		if (willBeVisible) next.delete(key);
		else if (next.size < CHART_SERIES.length - 1) next.add(key);
		else return;
		hidden = next;
		onToggleSeries?.(key, willBeVisible);
	}

	function handleColKeyDown(e: KeyboardEvent, i: number) {
		const parent = (e.currentTarget as HTMLButtonElement).parentElement;
		if (e.key === "ArrowRight") {
			e.preventDefault();
			const next = Math.min(data.length - 1, i + 1);
			activeIndex = next;
			parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[next]?.focus();
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			const prev = Math.max(0, i - 1);
			activeIndex = prev;
			parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[prev]?.focus();
		} else if (e.key === "Home") {
			e.preventDefault();
			activeIndex = 0;
			parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[0]?.focus();
		} else if (e.key === "End") {
			e.preventDefault();
			const last = data.length - 1;
			activeIndex = last;
			parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[last]?.focus();
		} else if (e.key === "Escape") {
			activeIndex = null;
		}
	}
</script>

{#if data.length === 0}
	<Empty class="dg-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="dg-empty-title">No data available</EmptyTitle>
			<EmptyDescription class="dg-empty-desc">
				Try adjusting filters or adding data to render this chart.
			</EmptyDescription>
		</EmptyHeader>
	</Empty>
{:else}
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="dg-chart-wrap" onmouseleave={() => (activeIndex = null)}>
		<ChartContainer config={chartConfig} class="dg-chart-canvas">
			{#if mode === "bar"}
				<BarChart
					data={indexedData}
					x="month"
					yDomain={[0, niceMax]}
					axis="y"
					seriesLayout="group"
					padding={{ top: 10, right: 8, bottom: 4, left: 28 }}
					series={chartSeries}
					props={{
						bars: {
							radius: 4,
							motion: reduced ? "none" : "tween",
						},
					}}
				>
					{#snippet tooltip()}
						<ChartTooltip indicator="dot" />
					{/snippet}
				</BarChart>
			{:else}
				<LineChart
					data={indexedData}
					x="index"
					yDomain={[0, niceMax]}
					axis="y"
					points={{ r: 3 }}
					padding={{ top: 10, right: 8, bottom: 4, left: 28 }}
					series={chartSeries}
					props={{
						spline: {
							curve: curveLinear,
							motion: reduced ? "none" : "tween",
							strokeWidth: 2,
						},
					}}
				>
					{#snippet tooltip()}
						<ChartTooltip indicator="line" />
					{/snippet}
				</LineChart>
			{/if}
		</ChartContainer>

		{#if activeDatum}
			<div class="dg-chart-tooltip" role="tooltip">
				<div class="dg-chart-tooltip-title">{activeDatum.month}</div>
				{#each visibleSeries as s (s.key)}
					<div class="dg-chart-tooltip-row">
						<span class="dg-chart-tooltip-name">
							<span
								class={mode === "line" ? "dg-chart-swatch dg-chart-swatch-line" : "dg-chart-swatch"}
								style="background-color: {s.colorVar}"
							></span>
							{s.label}
						</span>
						<span class="dg-chart-tooltip-val">{activeDatum[s.key].toLocaleString("en-US")}</span>
					</div>
				{/each}
			</div>
		{/if}

		<div class="dg-chart-cols" role="group" aria-label="Chart months">
			{#each data as d, i (d.month)}
				<button
					type="button"
					class="dg-chart-col"
					data-active={activeIndex === i ? "true" : "false"}
					aria-label="{d.month}: Desktop {d.desktop}, Mobile {d.mobile}"
					onmouseenter={() => (activeIndex = i)}
					onfocus={() => (activeIndex = i)}
					onblur={() => {
						if (activeIndex === i) activeIndex = null;
					}}
					onclick={() => {
						activeIndex = i;
						onSelect?.(d);
					}}
					onkeydown={(e) => handleColKeyDown(e, i)}
				>
					{d.month}
				</button>
			{/each}
		</div>

		<div class="dg-chart-legend" role="group" aria-label="Chart series">
			{#each CHART_SERIES as s (s.key)}
				{@const active = !hidden.has(s.key)}
				<button
					type="button"
					class="dg-chart-legend-btn"
					aria-pressed={active}
					onclick={() => toggleSeries(s.key)}
				>
					<span class="dg-chart-swatch" style="background-color: {s.colorVar}"></span>
					{s.label}
				</button>
			{/each}
		</div>
	</div>
{/if}
