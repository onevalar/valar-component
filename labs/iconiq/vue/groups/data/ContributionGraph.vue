<script setup lang="ts">
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/vue-ui/empty";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import {
	buildContributionGrid,
	formatActivityDate,
	formatCommitLabel,
	revealJitter,
	type ContributionActivity,
} from "../../../groups/data/data";

const props = withDefaults(
	defineProps<{
		data: ContributionActivity[];
		blockSize?: number;
		blockMargin?: number;
		hideMonthLabels?: boolean;
	}>(),
	{ blockSize: 12, blockMargin: 4, hideMonthLabels: false },
);

const emit = defineEmits<{ select: [activity: ContributionActivity] }>();

const scrollRef = ref<HTMLDivElement | null>(null);
const tooltip = ref<{ activity: ContributionActivity; x: number; y: number } | null>(null);
const focusedDate = ref<string | null>(null);

const grid = computed(() => buildContributionGrid(props.data, 0));
const labelHeight = computed(() => (props.hideMonthLabels ? 0 : 18));
const width = computed(() =>
	Math.max(1, grid.value.weeks.length * (props.blockSize + props.blockMargin) - props.blockMargin),
);
const height = computed(
	() => labelHeight.value + 7 * (props.blockSize + props.blockMargin) - props.blockMargin,
);
const defaultFocusDate = computed(
	() => grid.value.weeks[grid.value.weeks.length - 1]?.find((a) => a !== undefined)?.date ?? null,
);
const activeFocusDate = computed(() => focusedDate.value ?? defaultFocusDate.value);

function scrollToEnd() {
	const el = scrollRef.value;
	if (el) el.scrollLeft = el.scrollWidth - el.clientWidth;
}

watch(
	() => grid.value.weeks.length,
	() => nextTick(scrollToEnd),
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
	const clampedX = Math.max(72, Math.min(window.innerWidth - 72, rect.left + rect.width / 2));
	tooltip.value = { activity, x: clampedX, y: Math.max(36, rect.top) };
}

function moveFocus(nextW: number, nextD: number) {
	const el = scrollRef.value?.querySelector<SVGRectElement>(
		`rect[data-pos="${nextW}-${nextD}"]`,
	);
	if (el) {
		const date = el.getAttribute("data-date");
		if (date) focusedDate.value = date;
		el.focus();
	}
}

function handleKeyDown(e: KeyboardEvent, activity: ContributionActivity, wi: number, di: number) {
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
		moveFocus(wi, 0);
	} else if (e.key === "End") {
		e.preventDefault();
		moveFocus(wi, 6);
	}
}
</script>

<template>
	<Empty v-if="data.length === 0" class="dg-empty" role="status">
		<EmptyHeader>
			<EmptyTitle class="dg-empty-title">No contributions</EmptyTitle>
			<EmptyDescription class="dg-empty-desc">No activity records in this range.</EmptyDescription>
		</EmptyHeader>
	</Empty>
	<div v-else class="dg-cg-shell">
		<div ref="scrollRef" class="dg-cg-scroll" @scroll="tooltip = null">
			<svg
				class="dg-cg-svg"
				:width="width"
				:height="height"
				:viewBox="`0 0 ${width} ${height}`"
				role="grid"
				aria-label="Contribution graph"
			>
				<g v-if="!hideMonthLabels">
					<text
						v-for="m in grid.monthLabels"
						:key="m.weekIndex"
						class="dg-cg-month"
						:x="m.weekIndex * (blockSize + blockMargin)"
						:y="11"
					>
						{{ m.label }}
					</text>
				</g>

				<template v-for="(week, wi) in grid.weeks" :key="wi">
					<template v-for="(activity, di) in week" :key="activity?.date ?? `${wi}-${di}`">
						<rect
							v-if="activity"
							class="dg-cg-cell"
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
							:aria-label="`${formatCommitLabel(activity.count)} on ${formatActivityDate(activity.date)}`"
							:style="{
								animationDelay: `${
									activity.level === 0
										? 0
										: 160 + (activity.level - 1) * 110 + revealJitter(wi, di)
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
				</template>
			</svg>
		</div>

		<div
			v-if="tooltip"
			class="dg-cg-tooltip"
			role="tooltip"
			:style="{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }"
		>
			<strong>{{ formatCommitLabel(tooltip.activity.count) }}</strong>
			<span class="dg-muted"> on {{ formatActivityDate(tooltip.activity.date) }}</span>
		</div>

		<div class="dg-cg-footer">
			<span>{{ grid.totalCount }} activities in {{ grid.year }}</span>
			<div class="dg-cg-legend" aria-label="Activity intensity legend">
				<span>Less</span>
				<svg
					v-for="level in [0, 1, 2, 3, 4]"
					:key="level"
					:width="blockSize"
					:height="blockSize"
					aria-hidden="true"
				>
					<rect
						class="dg-cg-cell"
						:data-level="level"
						:width="blockSize"
						:height="blockSize"
						:rx="2"
						:ry="2"
						style="animation: none; cursor: default"
					/>
				</svg>
				<span>More</span>
			</div>
		</div>
	</div>
</template>
