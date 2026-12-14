<script setup lang="ts">
import { CalendarDate, type DateValue } from "@internationalized/date";
import { Button } from "@valar/vue-ui/button";
import { Calendar as ValarCalendar } from "@valar/vue-ui/calendar";
import { computed, ref } from "vue";
import {
	addDays,
	addMonths,
	formatDayAriaLabel,
	formatMonthYearLong,
	formatWeekRangeLabel,
	getDateKey,
	getMonthWeeks,
	getWeekdayHeaders,
	isSameDay,
	isSameMonth,
	prefersReducedMotion,
	startOfDay,
	startOfWeek,
	type WeekStartsOn,
} from "../../../groups/dates/calendar-core";

const props = withDefaults(
	defineProps<{
		selected?: Date | null;
		defaultSelected?: Date | null;
		expanded?: boolean;
		defaultExpanded?: boolean;
		weekStartsOn?: WeekStartsOn;
		locale?: string;
	}>(),
	{
		selected: undefined,
		defaultSelected: undefined,
		expanded: undefined,
		defaultExpanded: false,
		weekStartsOn: 0,
		locale: "en-US",
	},
);

const emit = defineEmits<{
	select: [date: Date];
	expandedChange: [expanded: boolean];
}>();

function toCalendarDate(date: Date): CalendarDate {
	return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

function fromDateValue(dv: DateValue): Date {
	return new Date(dv.year, dv.month - 1, dv.day);
}

const SWIPE_THRESHOLD = 45;
const HANDLE_DRAG_THRESHOLD = 8;
const today = startOfDay(new Date());

const selectedState = ref<Date | null>(
	props.defaultSelected !== undefined ? props.defaultSelected : today,
);
const selected = computed(() =>
	props.selected !== undefined ? props.selected : selectedState.value,
);

const expandedState = ref<boolean>(props.defaultExpanded);
const isExpanded = computed(() =>
	props.expanded !== undefined ? props.expanded : expandedState.value,
);

const anchor = ref<Date>(selected.value ? startOfDay(selected.value) : today);
const dragOffsetX = ref(0);
const dragging = ref(false);

let swipeStartX: number | null = null;
let handleStartY: number | null = null;
let handleTriggered = false;

const weeks = computed(() => getMonthWeeks(anchor.value, props.weekStartsOn, false));
const weekdayHeaders = computed(() => getWeekdayHeaders(props.weekStartsOn, props.locale, "narrow"));

const anchorWeekIndex = computed(() => {
	const weekStart = startOfWeek(anchor.value, props.weekStartsOn);
	return Math.max(
		weeks.value.findIndex((w) => isSameDay(w[0], weekStart)),
		0,
	);
});

const anchorWeek = computed(() => weeks.value[anchorWeekIndex.value] ?? [anchor.value]);

const rangeLabel = computed(() =>
	isExpanded.value
		? formatMonthYearLong(anchor.value, props.locale)
		: formatWeekRangeLabel(anchorWeek.value, props.locale),
);

const isViewingCurrentPeriod = computed(() =>
	isExpanded.value
		? isSameMonth(anchor.value, today)
		: Boolean(anchorWeek.value.some((d) => isSameDay(d, today))),
);

const calValue = computed<DateValue | undefined>(() =>
	selected.value ? toCalendarDate(selected.value) : undefined,
);
const calPlaceholder = computed<DateValue>(() => toCalendarDate(anchor.value));

function setExpanded(next: boolean) {
	if (props.expanded === undefined) expandedState.value = next;
	emit("expandedChange", next);
}

function selectDay(day: Date) {
	const normalized = startOfDay(day);
	if (props.selected === undefined) selectedState.value = normalized;
	anchor.value = normalized;
	emit("select", normalized);
}

function goPrev() {
	anchor.value = isExpanded.value ? addMonths(anchor.value, -1) : addDays(anchor.value, -7);
}

function goNext() {
	anchor.value = isExpanded.value ? addMonths(anchor.value, 1) : addDays(anchor.value, 7);
}

function finishSwipe(clientX: number | null) {
	if (swipeStartX !== null && clientX !== null && !isExpanded.value) {
		const dx = clientX - swipeStartX;
		if (dx <= -SWIPE_THRESHOLD) goNext();
		else if (dx >= SWIPE_THRESHOLD) goPrev();
	}
	swipeStartX = null;
	dragging.value = false;
	dragOffsetX.value = 0;
}

function onRowsPointerDown(e: PointerEvent) {
	if (isExpanded.value) return;
	swipeStartX = e.clientX;
	dragging.value = true;
}

function onRowsPointerMove(e: PointerEvent) {
	if (swipeStartX === null || isExpanded.value) return;
	const dx = e.clientX - swipeStartX;
	dragOffsetX.value = Math.max(-90, Math.min(90, dx * 0.55));
}

function onHandlePointerDown(e: PointerEvent) {
	handleStartY = e.clientY;
	handleTriggered = false;
	(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}

function onHandlePointerMove(e: PointerEvent) {
	if (handleStartY === null || handleTriggered) return;
	const dy = e.clientY - handleStartY;
	if (dy > HANDLE_DRAG_THRESHOLD && !isExpanded.value) {
		handleTriggered = true;
		setExpanded(true);
	} else if (dy < -HANDLE_DRAG_THRESHOLD && isExpanded.value) {
		handleTriggered = true;
		setExpanded(false);
	}
}

function onHandlePointerUp() {
	handleStartY = null;
}

function onHandleClick() {
	if (handleTriggered) {
		handleTriggered = false;
		return;
	}
	setExpanded(!isExpanded.value);
}

function onHandleKeyDown(e: KeyboardEvent) {
	if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		setExpanded(!isExpanded.value);
	}
}
</script>

<template>
	<div class="dates-wc" :data-expanded="isExpanded ? 'true' : 'false'">
		<div class="dates-wc-head">
			<div class="dates-wc-title-row">
				<h2 class="dates-wc-title">{{ rangeLabel }}</h2>
				<Button
					v-if="!isViewingCurrentPeriod"
					type="button"
					variant="secondary"
					size="xs"
					shape="pill"
					class="dates-wc-today"
					aria-label="Jump to today"
					@click="anchor = today"
				>
					Today
				</Button>
			</div>
			<div class="dates-wc-navs">
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					shape="pill"
					class="dates-wc-nav"
					:aria-label="isExpanded ? 'Previous month' : 'Previous week'"
					@click="goPrev"
				>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m15 18-6-6 6-6" />
					</svg>
				</Button>
				<Button
					type="button"
					variant="ghost"
					size="icon-sm"
					shape="pill"
					class="dates-wc-nav"
					:aria-label="isExpanded ? 'Next month' : 'Next week'"
					@click="goNext"
				>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m9 18 6-6-6-6" />
					</svg>
				</Button>
			</div>
		</div>

		<div v-if="isExpanded" class="dates-wc-month">
			<ValarCalendar
				:model-value="calValue"
				:placeholder="calPlaceholder"
				:locale="locale"
				:week-starts-on="weekStartsOn"
				@update:model-value="
					(next) => {
						const v = Array.isArray(next) ? next[0] : next;
						if (v) selectDay(fromDateValue(v));
					}
				"
				@update:placeholder="
					(next) => {
						if (next) anchor = fromDateValue(next);
					}
				"
			/>
		</div>

		<template v-else>
			<div class="dates-wc-weekdays" aria-hidden="true">
				<div v-for="dayLabel in weekdayHeaders" :key="dayLabel.key" class="dates-wc-weekday">
					{{ dayLabel.shortLabel }}
				</div>
			</div>

			<div
				class="dates-wc-rows"
				:data-dragging="dragging"
				:style="
					prefersReducedMotion() || dragOffsetX === 0
						? undefined
						: { transform: `translateX(${dragOffsetX}px)` }
				"
				@pointerdown="onRowsPointerDown"
				@pointermove="onRowsPointerMove"
				@pointerup="(e: PointerEvent) => finishSwipe(e.clientX)"
				@pointercancel="finishSwipe(null)"
			>
				<div class="dates-wc-week">
					<button
						v-for="day in anchorWeek"
						:key="getDateKey(day)"
						type="button"
						class="dates-wc-day"
						:data-selected="selected !== null && isSameDay(day, selected)"
						:data-today="isSameDay(day, today)"
						:data-outside="!isSameMonth(day, anchor)"
						:aria-pressed="selected !== null && isSameDay(day, selected)"
						:aria-current="isSameDay(day, today) ? 'date' : undefined"
						:aria-label="formatDayAriaLabel(day, locale)"
						@click="selectDay(day)"
					>
						<span class="dates-wc-pill">{{ day.getDate() }}</span>
					</button>
				</div>
			</div>
		</template>

		<div class="dates-wc-handle-wrap">
			<button
				type="button"
				class="dates-wc-handle"
				:aria-expanded="isExpanded"
				:aria-label="isExpanded ? 'Collapse to week view' : 'Expand to month view'"
				@pointerdown="onHandlePointerDown"
				@pointermove="onHandlePointerMove"
				@pointerup="onHandlePointerUp"
				@pointercancel="onHandlePointerUp"
				@click="onHandleClick"
				@keydown="onHandleKeyDown"
			/>
		</div>
	</div>
</template>
