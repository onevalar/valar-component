<script setup lang="ts">
import { computed, h, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import {
	buildContributionGrid,
	styles,
	graphLabels,
	revealJitter,
	type ContributionActivity,
} from "./model";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty";

const GraphStyles = () => h("style", { innerHTML: styles });

const props = withDefaults(
	defineProps<{
		data: ContributionActivity[];
		locale?: string;
		blockSize?: number;
		blockMargin?: number;
		hideMonthLabels?: boolean;
	}>(),
	{ blockSize: 12, blockMargin: 4, hideMonthLabels: false }
);

const emit = defineEmits<{ select: [activity: ContributionActivity] }>();

const scrollRef = ref<HTMLDivElement | null>(null);
const tooltip = ref<{ activity: ContributionActivity; x: number; y: number } | null>(null);
const focusedDate = ref<string | null>(null);

const text = computed(() => graphLabels(props.locale));
const grid = computed(() => buildContributionGrid(props.data, 0));
const labelHeight = computed(() => (props.hideMonthLabels ? 0 : 18));
const width = computed(() =>
	Math.max(1, grid.value.weeks.length * (props.blockSize + props.blockMargin) - props.blockMargin)
);
const height = computed(
	() => labelHeight.value + 7 * (props.blockSize + props.blockMargin) - props.blockMargin
);
const defaultFocusDate = computed(
	() => grid.value.weeks[grid.value.weeks.length - 1]?.find((a) => a !== undefined)?.date ?? null
);
const activeFocusDate = computed(() =>
	grid.value.weeks.some((w) => w.some((a) => a?.date === focusedDate.value))
		? focusedDate.value
		: defaultFocusDate.value
);

function scrollToEnd() {
	const el = scrollRef.value;
	if (el) el.scrollLeft = el.scrollWidth - el.clientWidth;
}

watch(
	() => grid.value.weeks.length,
	() => nextTick(scrollToEnd)
);

const dismiss = () => {
	tooltip.value = null;
};

onMounted(() => {
	scrollToEnd();
	window.addEventListener("scroll", dismiss, true);
	window.addEventListener("resize", dismiss);
});

onUnmounted(() => {
	window.removeEventListener("scroll", dismiss, true);
	window.removeEventListener("resize", dismiss);
});

function showTip(activity: ContributionActivity, target: SVGRectElement) {
	const rect = target.getBoundingClientRect();
	const clampedX = Math.max(112, Math.min(window.innerWidth - 112, rect.left + rect.width / 2));
	tooltip.value = { activity, x: clampedX, y: Math.max(42, rect.top) };
}

function moveFocus(nextW: number, nextD: number) {
	const el = scrollRef.value?.querySelector<SVGRectElement>(`rect[data-pos="${nextW}-${nextD}"]`);
	if (el) {
		const date = el.getAttribute("data-date");
		if (date) focusedDate.value = date;
		el.focus();
	}
}

function handleKeyDown(e: KeyboardEvent, activity: ContributionActivity, wi: number, di: number) {
	const week = grid.value.weeks[wi];
	if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		emit("select", activity);
	} else if (e.key === "Escape") {
		tooltip.value = null;
	} else if (e.key === "ArrowRight") {
		e.preventDefault();
		moveFocus(wi + 1, di);
	} else if (e.key === "ArrowLeft") {
		e.preventDefault();
		moveFocus(wi - 1, di);
	} else if (e.key === "ArrowDown") {
		e.preventDefault();
		moveFocus(wi, di + 1);
	} else if (e.key === "ArrowUp") {
		e.preventDefault();
		moveFocus(wi, di - 1);
	} else if (e.key === "Home") {
		e.preventDefault();
		moveFocus(wi, week.findIndex(Boolean));
	} else if (e.key === "End") {
		e.preventDefault();
		moveFocus(wi, week.length - 1);
	}
}
</script>

<template>
	<GraphStyles />
	<Empty v-if="grid.weeks.length === 0" class="valar-contribution-graph-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="valar-contribution-graph-empty-title">{{ text.empty }}</EmptyTitle>
			<EmptyDescription class="valar-contribution-graph-empty-desc">{{
				text.hint
			}}</EmptyDescription>
		</EmptyHeader>
	</Empty>
	<div v-else class="valar-contribution-graph-cg-shell">
		<div ref="scrollRef" class="valar-contribution-graph-cg-scroll" @scroll="tooltip = null">
			<svg
				class="valar-contribution-graph-cg-svg"
				:width="width"
				:height="height"
				:viewBox="`0 0 ${width} ${height}`"
				role="grid"
				:aria-label="text.name"
			>
				<g v-if="!hideMonthLabels" aria-hidden="true">
					<text
						v-for="m in grid.monthLabels"
						:key="m.weekIndex"
						class="valar-contribution-graph-cg-month"
						:x="m.weekIndex * (blockSize + blockMargin)"
						:y="11"
					>
						{{ text.month(m.label) }}
					</text>
				</g>

				<g v-for="di in grid.weekdays" :key="di" role="row">
					<template
						v-for="(activity, wi) in grid.weeks.map((week) => week[di])"
						:key="activity?.date ?? wi"
					>
						<rect
							v-if="activity"
							class="valar-contribution-graph-cg-cell"
							:data-pos="`${wi}-${di}`"
							:data-date="activity.date"
							:data-count="activity.count"
							:data-level="activity.level"
							:x="wi * (blockSize + blockMargin)"
							:y="labelHeight + di * (blockSize + blockMargin)"
							:width="blockSize"
							:height="blockSize"
							:rx="2"
							:ry="2"
							:tabindex="activity.date === activeFocusDate ? 0 : -1"
							role="gridcell"
							:aria-colindex="wi + 1"
							:aria-label="text.cell(activity)"
							:style="{
								animationDelay: `${
									activity.level === 0 ? 0 : 160 + (activity.level - 1) * 110 + revealJitter(wi, di)
								}ms`,
							}"
							@mouseenter="showTip(activity, $event.currentTarget as SVGRectElement)"
							@mouseleave="tooltip = null"
							@focus="
								focusedDate = activity.date;
								showTip(activity, $event.currentTarget as SVGRectElement);
							"
							@blur="tooltip = null"
							@click="
								focusedDate = activity.date;
								emit('select', activity);
							"
							@keydown="handleKeyDown($event, activity, wi, di)"
						/>
					</template>
				</g>
			</svg>
		</div>

		<div
			v-if="tooltip"
			class="valar-contribution-graph-cg-tooltip"
			role="tooltip"
			:style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }"
		>
			<strong>{{ text.count(tooltip.activity.count) }}</strong>
			<span class="valar-contribution-graph-muted"> {{ text.date(tooltip.activity.date) }}</span>
		</div>

		<div class="valar-contribution-graph-cg-footer">
			<span>{{ text.total(grid.totalCount, grid.year) }}</span>
			<div class="valar-contribution-graph-cg-legend" :aria-label="text.legend">
				<span>{{ text.less }}</span>
				<svg
					v-for="level in [0, 1, 2, 3, 4]"
					:key="level"
					:width="blockSize"
					:height="blockSize"
					aria-hidden="true"
				>
					<rect
						class="valar-contribution-graph-cg-cell"
						:data-level="level"
						:width="blockSize"
						:height="blockSize"
						:rx="2"
						:ry="2"
						style="animation: none; cursor: default"
					/>
				</svg>
				<span>{{ text.more }}</span>
			</div>
		</div>
	</div>
</template>
