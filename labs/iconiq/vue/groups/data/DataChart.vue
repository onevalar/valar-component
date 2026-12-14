<script setup lang="ts">
import { CurveType } from "@unovis/ts";
import { VisAxis, VisGroupedBar, VisLine, VisScatter, VisXYContainer } from "@unovis/vue";
import {
	ChartContainer,
	ChartCrosshair,
	ChartTooltip,
	ChartTooltipContent,
	componentToString,
	type ChartConfig,
} from "@valar/vue-ui/chart";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/vue-ui/empty";
import { computed, ref } from "vue";
import {
	CHART_SERIES,
	computeChartNiceMax,
	prefersReducedMotion,
	type ChartDatum,
	type ChartSeriesKey,
} from "../../../groups/data/data";

type IndexedDatum = ChartDatum & { index: number };

const props = withDefaults(
	defineProps<{
		data: ChartDatum[];
		mode?: "bar" | "line";
	}>(),
	{ mode: "bar" },
);

const emit = defineEmits<{
	select: [datum: ChartDatum];
	toggleSeries: [key: ChartSeriesKey, visible: boolean];
}>();

const chartConfig: ChartConfig = {
	desktop: { label: "Desktop", color: "var(--chart-1)" },
	mobile: { label: "Mobile", color: "var(--chart-2)" },
};

const hidden = ref<Set<ChartSeriesKey>>(new Set());
const activeIndex = ref<number | null>(null);

const visibleSeries = computed(() => CHART_SERIES.filter((s) => !hidden.value.has(s.key)));
const indexedData = computed<IndexedDatum[]>(() =>
	props.data.map((d, index) => ({ ...d, index })),
);
const niceMax = computed(() =>
	computeChartNiceMax(
		props.data,
		visibleSeries.value.map((s) => s.key),
	),
);
const yTicks = computed(() =>
	[0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(niceMax.value * r)),
);
const xAccessor = (d: IndexedDatum) => d.index;
const yAccessors = computed(() =>
	visibleSeries.value.map((s) => (d: IndexedDatum) => d[s.key]),
);
const seriesColors = computed(() => visibleSeries.value.map((s) => `var(--color-${s.key})`));
const activeDatum = computed(() =>
	activeIndex.value !== null ? props.data[activeIndex.value] ?? null : null,
);
const reduced = computed(() => prefersReducedMotion());

const tooltipTemplate = computed(() =>
	componentToString(chartConfig, ChartTooltipContent, {
		indicator: props.mode === "line" ? "line" : "dot",
		labelFormatter: (_value: unknown, data?: Record<string, unknown>) =>
			typeof data?.month === "string" ? data.month : "",
	}),
);

function toggleSeries(key: ChartSeriesKey) {
	const next = new Set(hidden.value);
	const willBeVisible = next.has(key);
	if (willBeVisible) next.delete(key);
	else if (next.size < CHART_SERIES.length - 1) next.add(key);
	else return;
	hidden.value = next;
	emit("toggleSeries", key, willBeVisible);
}

function handleColKeyDown(e: KeyboardEvent, i: number) {
	const parent = (e.currentTarget as HTMLButtonElement).parentElement;
	if (e.key === "ArrowRight") {
		e.preventDefault();
		const next = Math.min(props.data.length - 1, i + 1);
		activeIndex.value = next;
		parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[next]?.focus();
	} else if (e.key === "ArrowLeft") {
		e.preventDefault();
		const prev = Math.max(0, i - 1);
		activeIndex.value = prev;
		parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[prev]?.focus();
	} else if (e.key === "Home") {
		e.preventDefault();
		activeIndex.value = 0;
		parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[0]?.focus();
	} else if (e.key === "End") {
		e.preventDefault();
		const last = props.data.length - 1;
		activeIndex.value = last;
		parent?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[last]?.focus();
	} else if (e.key === "Escape") {
		activeIndex.value = null;
	}
}
</script>

<template>
	<Empty v-if="data.length === 0" class="dg-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="dg-empty-title">No data available</EmptyTitle>
			<EmptyDescription class="dg-empty-desc">
				Try adjusting filters or adding data to render this chart.
			</EmptyDescription>
		</EmptyHeader>
	</Empty>
	<div v-else class="dg-chart-wrap" @mouseleave="activeIndex = null">
		<ChartContainer
			:config="chartConfig"
			class="dg-chart-canvas"
			role="img"
			aria-label="Monthly traffic chart"
		>
			<VisXYContainer
				:data="indexedData"
				:height="176"
				:y-domain="[0, niceMax]"
				:duration="reduced ? 0 : 300"
				:auto-margin="false"
				:margin="{ top: 10, right: 8, bottom: 4, left: 30 }"
			>
				<VisGroupedBar
					v-if="mode === 'bar'"
					:x="xAccessor"
					:y="yAccessors"
					:color="seriesColors"
					:rounded-corners="4"
				/>
				<template v-else>
					<VisLine
						:x="xAccessor"
						:y="yAccessors"
						:color="seriesColors"
						:curve-type="CurveType.Linear"
					/>
					<VisScatter :x="xAccessor" :y="yAccessors" :color="seriesColors" :size="6" />
				</template>
				<VisAxis
					type="y"
					:tick-values="yTicks"
					:grid-line="true"
					:domain-line="false"
					:tick-line="false"
					:tick-size="0"
					:tick-padding="4"
				/>
				<ChartTooltip />
				<ChartCrosshair :template="tooltipTemplate" :color="seriesColors" />
			</VisXYContainer>
		</ChartContainer>

		<div v-if="activeDatum" class="dg-chart-tooltip" role="tooltip">
			<div class="dg-chart-tooltip-title">{{ activeDatum.month }}</div>
			<div v-for="s in visibleSeries" :key="s.key" class="dg-chart-tooltip-row">
				<span class="dg-chart-tooltip-name">
					<span
						:class="mode === 'line' ? 'dg-chart-swatch dg-chart-swatch-line' : 'dg-chart-swatch'"
						:style="{ backgroundColor: s.colorVar }"
					/>
					{{ s.label }}
				</span>
				<span class="dg-chart-tooltip-val">{{ activeDatum[s.key].toLocaleString("en-US") }}</span>
			</div>
		</div>

		<div class="dg-chart-cols" role="group" aria-label="Chart months">
			<button
				v-for="(d, i) in data"
				:key="d.month"
				type="button"
				class="dg-chart-col"
				:data-active="activeIndex === i ? 'true' : 'false'"
				:aria-label="`${d.month}: Desktop ${d.desktop}, Mobile ${d.mobile}`"
				@mouseenter="activeIndex = i"
				@focus="activeIndex = i"
				@blur="activeIndex === i && (activeIndex = null)"
				@click="
					activeIndex = i;
					emit('select', d);
				"
				@keydown="handleColKeyDown($event, i)"
			>
				{{ d.month }}
			</button>
		</div>

		<div class="dg-chart-legend" role="group" aria-label="Chart series">
			<button
				v-for="s in CHART_SERIES"
				:key="s.key"
				type="button"
				class="dg-chart-legend-btn"
				:aria-pressed="!hidden.has(s.key)"
				@click="toggleSeries(s.key)"
			>
				<span class="dg-chart-swatch" :style="{ backgroundColor: s.colorVar }" />
				{{ s.label }}
			</button>
		</div>
	</div>
</template>
