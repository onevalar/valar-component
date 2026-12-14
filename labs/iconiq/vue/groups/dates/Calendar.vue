<script setup lang="ts">
import { CalendarDate, type DateValue } from "@internationalized/date";
import { Calendar as ValarCalendar } from "@valar/vue-ui/calendar";
import { RangeCalendar as ValarRangeCalendar } from "@valar/vue-ui/range-calendar";
import { computed, nextTick, onBeforeUnmount, ref, shallowRef, useId, watch, watchEffect } from "vue";
import {
	canNavigateToMonth,
	createIsDateDisabled,
	DEFAULT_CALENDAR_LABELS,
	formatMonthShort,
	getDateKey,
	getMonthLabels,
	getYearPage,
	MONTH_GRID_COLS,
	normalizeRange,
	startOfDay,
	startOfMonth,
	YEAR_GRID_SIZE,
	type CalendarLabels,
	type CalendarMode,
	type CalendarRange,
	type CalendarSize,
	type WeekStartsOn,
} from "../../../groups/dates/calendar-core";

const props = withDefaults(
	defineProps<{
		selected?: Date | null;
		defaultSelected?: Date | null;
		range?: CalendarRange;
		defaultRange?: CalendarRange;
		mode?: CalendarMode;
		month?: Date;
		defaultMonth?: Date;
		disabled?: (date: Date) => boolean;
		locale?: string;
		labels?: Partial<CalendarLabels>;
		size?: CalendarSize;
		weekStartsOn?: WeekStartsOn;
		minYear?: number;
		maxYear?: number;
		minDate?: Date;
		maxDate?: Date;
		showOutsideDays?: boolean;
		fixedWeeks?: boolean;
		modifiers?: Record<string, (date: Date) => boolean>;
		modifierLabels?: Record<string, string>;
		id?: string;
		name?: string;
	}>(),
	{
		selected: undefined,
		defaultSelected: null,
		range: undefined,
		defaultRange: undefined,
		mode: "single",
		month: undefined,
		defaultMonth: undefined,
		disabled: undefined,
		locale: "en-US",
		labels: undefined,
		size: "sm",
		weekStartsOn: 0,
		minYear: undefined,
		maxYear: undefined,
		minDate: undefined,
		maxDate: undefined,
		showOutsideDays: true,
		fixedWeeks: false,
		modifiers: undefined,
		modifierLabels: undefined,
		id: undefined,
		name: undefined,
	},
);

const emit = defineEmits<{
	select: [date: Date | null];
	rangeSelect: [range: CalendarRange];
	monthChange: [month: Date];
}>();

function toCalendarDate(date: Date): CalendarDate {
	return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

function fromDateValue(dv: DateValue): Date {
	return new Date(dv.year, dv.month - 1, dv.day);
}

const autoId = useId();
const rootId = computed(() => props.id ?? autoId);
const monthPickerId = computed(() => `${rootId.value}-month-picker`);
const yearPickerId = computed(() => `${rootId.value}-year-picker`);

const labels = computed(() => ({ ...DEFAULT_CALENDAR_LABELS, ...props.labels }));
const today = startOfDay(new Date());
const isDateDisabled = computed(() =>
	createIsDateDisabled({
		disabled: props.disabled,
		minDate: props.minDate,
		maxDate: props.maxDate,
	}),
);

const initMonthDate = startOfMonth(
	props.month ?? props.defaultMonth ?? props.selected ?? props.defaultSelected ?? today,
);

const calPlaceholder = shallowRef<DateValue>(toCalendarDate(initMonthDate));
const singleValue = shallowRef<DateValue | undefined>(
	(props.selected !== undefined ? props.selected : props.defaultSelected)
		? toCalendarDate((props.selected !== undefined ? props.selected : props.defaultSelected)!)
		: undefined,
);
const rangeValue = shallowRef<{ start: DateValue | undefined; end: DateValue | undefined }>(
	(() => {
		const r =
			props.range !== undefined
				? normalizeRange(props.range)
				: props.defaultRange
					? normalizeRange(props.defaultRange)
					: {};
		return {
			start: r.from ? toCalendarDate(r.from) : undefined,
			end: r.to ? toCalendarDate(r.to) : undefined,
		};
	})(),
);

const picker = ref<"none" | "month" | "year">("none");
const pickerFocusIndex = ref(0);
const yearPageStart = ref(Math.floor(initMonthDate.getFullYear() / YEAR_GRID_SIZE) * YEAR_GRID_SIZE);

const rootEl = ref<HTMLDivElement | null>(null);
const monthBtnEl = ref<HTMLButtonElement | null>(null);
const yearBtnEl = ref<HTMLButtonElement | null>(null);
const overlayEl = ref<HTMLDivElement | null>(null);

watch(
	() => props.month,
	(m) => {
		if (!m) return;
		const next = toCalendarDate(startOfMonth(m));
		if (calPlaceholder.value.year !== next.year || calPlaceholder.value.month !== next.month) {
			calPlaceholder.value = next;
		}
	},
);

watch(
	() => props.selected,
	(s) => {
		if (s !== undefined) singleValue.value = s ? toCalendarDate(s) : undefined;
	},
);

watch(
	() => props.range,
	(r) => {
		if (r !== undefined) {
			const norm = normalizeRange(r);
			rangeValue.value = {
				start: norm.from ? toCalendarDate(norm.from) : undefined,
				end: norm.to ? toCalendarDate(norm.to) : undefined,
			};
		}
	},
);

const displayMonth = computed(
	() => new Date(calPlaceholder.value.year, calPlaceholder.value.month - 1, 1),
);
const monthLabels = computed(() =>
	getMonthLabels(displayMonth.value.getFullYear(), props.locale, props.minDate, props.maxDate),
);
const yearGrid = computed(() => getYearPage(yearPageStart.value, props.minYear, props.maxYear));

const hiddenValue = computed(() => {
	if (props.mode === "range") {
		const from = rangeValue.value.start ? getDateKey(fromDateValue(rangeValue.value.start)) : "";
		const to = rangeValue.value.end ? getDateKey(fromDateValue(rangeValue.value.end)) : "";
		return from && to ? `${from}/${to}` : from;
	}
	return singleValue.value ? getDateKey(fromDateValue(singleValue.value)) : "";
});

function isValarDateDisabled(dv: DateValue): boolean {
	return isDateDisabled.value(fromDateValue(dv));
}

function handlePlaceholderUpdate(next: DateValue | undefined) {
	if (!next) return;
	const prevYear = calPlaceholder.value.year;
	const prevMonth = calPlaceholder.value.month;
	calPlaceholder.value = next;
	if (next.year !== prevYear || next.month !== prevMonth) {
		emit("monthChange", new Date(next.year, next.month - 1, 1));
	}
}

function handleSingleUpdate(next: DateValue | DateValue[] | undefined) {
	const val = Array.isArray(next) ? next[0] : next;
	if (props.selected === undefined) singleValue.value = val;
	emit("select", val ? fromDateValue(val) : null);
}

function handleRangeUpdate(next: { start: DateValue | undefined; end: DateValue | undefined } | undefined) {
	const norm: CalendarRange = {
		from: next?.start ? fromDateValue(next.start) : undefined,
		to: next?.end ? fromDateValue(next.end) : undefined,
	};
	if (props.range === undefined) {
		rangeValue.value = { start: next?.start, end: next?.end };
	}
	emit("rangeSelect", normalizeRange(norm));
}

function navigateMonth(target: Date) {
	const normalized = startOfMonth(target);
	if (!canNavigateToMonth(normalized, props.minDate, props.maxDate)) return;
	calPlaceholder.value = toCalendarDate(normalized);
	emit("monthChange", normalized);
}

function openPicker(kind: "month" | "year") {
	if (picker.value === kind) {
		picker.value = "none";
		return;
	}
	picker.value = kind;
	if (kind === "month") {
		pickerFocusIndex.value = displayMonth.value.getMonth();
	} else {
		const y = displayMonth.value.getFullYear();
		yearPageStart.value = Math.floor(y / YEAR_GRID_SIZE) * YEAR_GRID_SIZE;
		pickerFocusIndex.value = y - yearPageStart.value;
	}
	nextTick(() => {
		overlayEl.value
			?.querySelector<HTMLButtonElement>(`[data-picker-idx="${pickerFocusIndex.value}"]`)
			?.focus();
	});
}

function closePicker(restoreFocus = false) {
	const prev = picker.value;
	picker.value = "none";
	if (restoreFocus) {
		nextTick(() => {
			if (prev === "month") monthBtnEl.value?.focus();
			else if (prev === "year") yearBtnEl.value?.focus();
		});
	}
}

function handlePickerKeyDown(e: KeyboardEvent, count: number, onChoose: (idx: number) => void) {
	let next = pickerFocusIndex.value;
	if (e.key === "ArrowRight") next = (pickerFocusIndex.value + 1) % count;
	else if (e.key === "ArrowLeft") next = (pickerFocusIndex.value - 1 + count) % count;
	else if (e.key === "ArrowDown") next = (pickerFocusIndex.value + MONTH_GRID_COLS) % count;
	else if (e.key === "ArrowUp") next = (pickerFocusIndex.value - MONTH_GRID_COLS + count) % count;
	else if (e.key === "Home") next = 0;
	else if (e.key === "End") next = count - 1;
	else if (e.key === "Escape") {
		e.preventDefault();
		e.stopPropagation();
		closePicker(true);
		return;
	} else if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		onChoose(pickerFocusIndex.value);
		return;
	} else return;

	e.preventDefault();
	pickerFocusIndex.value = next;
	nextTick(() => {
		overlayEl.value?.querySelector<HTMLButtonElement>(`[data-picker-idx="${next}"]`)?.focus();
	});
}

function onDocPointerDown(e: PointerEvent) {
	if (picker.value !== "none" && rootEl.value && !rootEl.value.contains(e.target as Node)) {
		closePicker(false);
	}
}

watch(picker, (val) => {
	if (val !== "none") document.addEventListener("pointerdown", onDocPointerDown, true);
	else document.removeEventListener("pointerdown", onDocPointerDown, true);
});

onBeforeUnmount(() => {
	document.removeEventListener("pointerdown", onDocPointerDown, true);
});

// Sync modifier event dots onto ValarCalendar / ValarRangeCalendar's rendered cell triggers
watchEffect(() => {
	const _ph = calPlaceholder.value;
	const _val = singleValue.value;
	const _rv = rangeValue.value;
	const mods = props.modifiers;
	const modLabels = props.modifierLabels;
	void _ph;
	void _val;
	void _rv;
	nextTick(() => {
		if (!rootEl.value) return;
		const cells = rootEl.value.querySelectorAll<HTMLElement>(
			'[data-slot="calendar-cell-trigger"], [data-slot="range-calendar-trigger"]',
		);
		for (const el of cells) {
			const raw = el.getAttribute("data-value");
			if (!raw || !mods) {
				el.removeAttribute("data-event");
				continue;
			}
			const [y, m, d] = raw.split("-").map(Number);
			if (!y || !m || !d) continue;
			const date = new Date(y, m - 1, d);
			const matched = Object.entries(mods).filter(([, fn]) => fn(date));
			if (matched.length > 0) {
				el.setAttribute("data-event", "true");
				if (modLabels) {
					const title = matched.map(([k]) => modLabels[k]).filter(Boolean).join(", ");
					if (title) el.setAttribute("title", title);
				}
			} else {
				el.removeAttribute("data-event");
			}
		}
	});
});
</script>

<template>
	<div
		ref="rootEl"
		:id="rootId"
		class="dates-cal dates-cal-valar"
		:data-size="size"
		role="region"
		aria-label="Calendar"
		@keydown="
			(e: KeyboardEvent) => {
				if (e.key === 'Escape' && picker !== 'none') {
					e.preventDefault();
					e.stopPropagation();
					closePicker(true);
				}
			}
		"
	>
		<input v-if="name" type="hidden" :name="name" :value="hiddenValue" />

		<ValarRangeCalendar
			v-if="mode === 'range'"
			:model-value="rangeValue"
			:placeholder="calPlaceholder"
			:locale="locale"
			:week-starts-on="weekStartsOn"
			:fixed-weeks="fixedWeeks"
			:is-date-disabled="isValarDateDisabled"
			@update:model-value="handleRangeUpdate"
			@update:placeholder="handlePlaceholderUpdate"
		>
			<template #calendar-heading>
				<div class="dates-cal-title">
					<button
						ref="monthBtnEl"
						type="button"
						class="dates-cal-picker-btn"
						:aria-label="labels.chooseMonth"
						:aria-expanded="picker === 'month'"
						:aria-controls="picker === 'month' ? monthPickerId : undefined"
						@click="openPicker('month')"
					>
						<span>{{ formatMonthShort(displayMonth, locale) }}</span>
						<span class="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
					<button
						ref="yearBtnEl"
						type="button"
						class="dates-cal-picker-btn"
						data-muted="true"
						:aria-label="labels.chooseYear"
						:aria-expanded="picker === 'year'"
						:aria-controls="picker === 'year' ? yearPickerId : undefined"
						@click="openPicker('year')"
					>
						<span>{{ displayMonth.getFullYear() }}</span>
						<span class="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
				</div>
			</template>
		</ValarRangeCalendar>

		<ValarCalendar
			v-else
			:model-value="singleValue"
			:placeholder="calPlaceholder"
			:locale="locale"
			:week-starts-on="weekStartsOn"
			:fixed-weeks="fixedWeeks"
			:is-date-disabled="isValarDateDisabled"
			@update:model-value="handleSingleUpdate"
			@update:placeholder="handlePlaceholderUpdate"
		>
			<template #calendar-heading>
				<div class="dates-cal-title">
					<button
						ref="monthBtnEl"
						type="button"
						class="dates-cal-picker-btn"
						:aria-label="labels.chooseMonth"
						:aria-expanded="picker === 'month'"
						:aria-controls="picker === 'month' ? monthPickerId : undefined"
						@click="openPicker('month')"
					>
						<span>{{ formatMonthShort(displayMonth, locale) }}</span>
						<span class="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
					<button
						ref="yearBtnEl"
						type="button"
						class="dates-cal-picker-btn"
						data-muted="true"
						:aria-label="labels.chooseYear"
						:aria-expanded="picker === 'year'"
						:aria-controls="picker === 'year' ? yearPickerId : undefined"
						@click="openPicker('year')"
					>
						<span>{{ displayMonth.getFullYear() }}</span>
						<span class="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
				</div>
			</template>
		</ValarCalendar>

		<div
			v-if="picker === 'month'"
			ref="overlayEl"
			:id="monthPickerId"
			class="dates-cal-overlay"
			role="dialog"
			:aria-label="labels.selectMonth"
			tabindex="-1"
			@keydown="
				(e: KeyboardEvent) =>
					handlePickerKeyDown(e, 12, (idx) => {
						const item = monthLabels[idx];
						if (item && !item.disabled) {
							navigateMonth(new Date(displayMonth.getFullYear(), item.index, 1));
							closePicker(true);
						}
					})
			"
		>
			<div class="dates-cal-overlay-grid">
				<button
					v-for="item in monthLabels"
					:key="item.index"
					type="button"
					class="dates-cal-overlay-item"
					:data-picker-idx="item.index"
					:data-active="displayMonth.getMonth() === item.index"
					:disabled="item.disabled"
					@click="
						navigateMonth(new Date(displayMonth.getFullYear(), item.index, 1));
						closePicker(true);
					"
				>
					{{ item.short }}
				</button>
			</div>
		</div>

		<div
			v-if="picker === 'year'"
			ref="overlayEl"
			:id="yearPickerId"
			class="dates-cal-overlay"
			role="dialog"
			:aria-label="labels.selectYear"
			tabindex="-1"
			@keydown="
				(e: KeyboardEvent) =>
					handlePickerKeyDown(e, yearGrid.length, (idx) => {
						const entry = yearGrid[idx];
						if (entry && !entry.disabled) {
							navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
							closePicker(true);
						}
					})
			"
		>
			<div class="dates-cal-overlay-head">
				<button
					type="button"
					class="dates-cal-nav"
					:aria-label="labels.previousYears"
					@click="yearPageStart -= YEAR_GRID_SIZE"
				>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m15 18-6-6 6-6" />
					</svg>
				</button>
				<span>{{ yearGrid[0]?.year }} – {{ yearGrid[yearGrid.length - 1]?.year }}</span>
				<button
					type="button"
					class="dates-cal-nav"
					:aria-label="labels.nextYears"
					@click="yearPageStart += YEAR_GRID_SIZE"
				>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>
			</div>
			<div class="dates-cal-overlay-grid">
				<button
					v-for="(entry, idx) in yearGrid"
					:key="entry.year"
					type="button"
					class="dates-cal-overlay-item"
					:data-picker-idx="idx"
					:data-active="displayMonth.getFullYear() === entry.year"
					:disabled="entry.disabled"
					@click="
						navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
						closePicker(true);
					"
				>
					{{ entry.year }}
				</button>
			</div>
		</div>
	</div>
</template>
