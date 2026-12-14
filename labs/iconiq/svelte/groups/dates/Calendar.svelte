<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import { Calendar as ValarCalendar, Day as ValarCalendarDay } from "@valar/svelte-ui/calendar";
	import {
		RangeCalendar as ValarRangeCalendar,
		Day as ValarRangeCalendarDay,
	} from "@valar/svelte-ui/range-calendar";
	import { tick, untrack } from "svelte";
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

	let {
		selected = undefined,
		defaultSelected = null,
		onSelect,
		range = undefined,
		defaultRange,
		onRangeSelect,
		mode = "single",
		month = undefined,
		defaultMonth,
		onMonthChange,
		disabled,
		locale = "en-US",
		labels: labelsProp,
		size = "sm",
		weekStartsOn = 0,
		minYear,
		maxYear,
		minDate,
		maxDate,
		showOutsideDays = true,
		fixedWeeks = false,
		modifiers,
		modifierLabels,
		id,
		name,
	}: {
		selected?: Date | null;
		defaultSelected?: Date | null;
		onSelect?: (date: Date | null) => void;
		range?: CalendarRange;
		defaultRange?: CalendarRange;
		onRangeSelect?: (range: CalendarRange) => void;
		mode?: CalendarMode;
		month?: Date;
		defaultMonth?: Date;
		onMonthChange?: (month: Date) => void;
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
	} = $props();

	function toCalendarDate(date: Date): CalendarDate {
		return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
	}

	function fromDateValue(dv: DateValue): Date {
		return new Date(dv.year, dv.month - 1, dv.day);
	}

	const autoId = $props.id();
	const rootId = $derived(id ?? autoId);
	const monthPickerId = $derived(`${rootId}-month-picker`);
	const yearPickerId = $derived(`${rootId}-year-picker`);

	const labels = $derived({ ...DEFAULT_CALENDAR_LABELS, ...labelsProp });
	const today = startOfDay(new Date());
	const isDateDisabled = $derived(createIsDateDisabled({ disabled, minDate, maxDate }));

	const initMonthDate = untrack(() =>
		startOfMonth(month ?? defaultMonth ?? selected ?? defaultSelected ?? today),
	);

	let calPlaceholder = $state<DateValue>(toCalendarDate(initMonthDate));
	let singleValue = $state<DateValue | undefined>(
		untrack(() => {
			const initial = selected !== undefined ? selected : defaultSelected;
			return initial ? toCalendarDate(initial) : undefined;
		}),
	);
	let rangeValue = $state<{ start: DateValue | undefined; end: DateValue | undefined }>(
		untrack(() => {
			const r = range !== undefined ? normalizeRange(range) : defaultRange ? normalizeRange(defaultRange) : {};
			return {
				start: r.from ? toCalendarDate(r.from) : undefined,
				end: r.to ? toCalendarDate(r.to) : undefined,
			};
		}),
	);

	let picker = $state<"none" | "month" | "year">("none");
	let pickerFocusIndex = $state(0);
	let yearPageStart = $state(Math.floor(initMonthDate.getFullYear() / YEAR_GRID_SIZE) * YEAR_GRID_SIZE);

	let rootEl: HTMLDivElement | null = $state(null);
	let monthBtnEl: HTMLButtonElement | null = $state(null);
	let yearBtnEl: HTMLButtonElement | null = $state(null);
	let overlayEl: HTMLDivElement | null = $state(null);

	// Sync controlled props
	$effect(() => {
		if (month !== undefined) {
			const next = toCalendarDate(startOfMonth(month));
			if (calPlaceholder.year !== next.year || calPlaceholder.month !== next.month) {
				calPlaceholder = next;
			}
		}
	});

	$effect(() => {
		if (selected !== undefined) {
			singleValue = selected ? toCalendarDate(selected) : undefined;
		}
	});

	$effect(() => {
		if (range !== undefined) {
			const norm = normalizeRange(range);
			rangeValue = {
				start: norm.from ? toCalendarDate(norm.from) : undefined,
				end: norm.to ? toCalendarDate(norm.to) : undefined,
			};
		}
	});

	const displayMonth = $derived(new Date(calPlaceholder.year, calPlaceholder.month - 1, 1));
	const monthLabels = $derived(
		getMonthLabels(displayMonth.getFullYear(), locale, minDate, maxDate),
	);
	const yearGrid = $derived(getYearPage(yearPageStart, minYear, maxYear));

	const hiddenValue = $derived.by(() => {
		if (mode === "range") {
			const from = rangeValue.start ? getDateKey(fromDateValue(rangeValue.start)) : "";
			const to = rangeValue.end ? getDateKey(fromDateValue(rangeValue.end)) : "";
			return from && to ? `${from}/${to}` : from;
		}
		return singleValue ? getDateKey(fromDateValue(singleValue)) : "";
	});

	function isValarDateDisabled(dv: DateValue): boolean {
		return isDateDisabled(fromDateValue(dv));
	}

	function hasEventDot(dv: DateValue): boolean {
		if (!modifiers) return false;
		const date = fromDateValue(dv);
		return Object.values(modifiers).some((fn) => fn(date));
	}

	function getModifierTitle(dv: DateValue): string | undefined {
		if (!modifiers || !modifierLabels) return undefined;
		const date = fromDateValue(dv);
		const matched = Object.entries(modifiers)
			.filter(([, fn]) => fn(date))
			.map(([key]) => modifierLabels[key])
			.filter(Boolean);
		return matched.length ? matched.join(", ") : undefined;
	}

	function handlePlaceholderChange(next: DateValue | undefined) {
		if (!next) return;
		const prevYear = calPlaceholder.year;
		const prevMonth = calPlaceholder.month;
		calPlaceholder = next;
		if (next.year !== prevYear || next.month !== prevMonth) {
			onMonthChange?.(new Date(next.year, next.month - 1, 1));
		}
	}

	function handleSingleValueChange(next: DateValue | undefined) {
		if (selected === undefined) singleValue = next;
		onSelect?.(next ? fromDateValue(next) : null);
	}

	function handleRangeValueChange(next: { start: DateValue | undefined; end: DateValue | undefined } | undefined) {
		const norm: CalendarRange = {
			from: next?.start ? fromDateValue(next.start) : undefined,
			to: next?.end ? fromDateValue(next.end) : undefined,
		};
		if (range === undefined) {
			rangeValue = { start: next?.start, end: next?.end };
		}
		onRangeSelect?.(normalizeRange(norm));
	}

	function navigateMonth(target: Date) {
		const normalized = startOfMonth(target);
		if (!canNavigateToMonth(normalized, minDate, maxDate)) return;
		const next = toCalendarDate(normalized);
		calPlaceholder = next;
		onMonthChange?.(normalized);
	}

	function openPicker(kind: "month" | "year") {
		if (picker === kind) {
			picker = "none";
			return;
		}
		picker = kind;
		if (kind === "month") {
			pickerFocusIndex = displayMonth.getMonth();
		} else {
			const y = displayMonth.getFullYear();
			yearPageStart = Math.floor(y / YEAR_GRID_SIZE) * YEAR_GRID_SIZE;
			pickerFocusIndex = y - yearPageStart;
		}
		tick().then(() => {
			overlayEl?.querySelector<HTMLButtonElement>(`[data-picker-idx="${pickerFocusIndex}"]`)?.focus();
		});
	}

	function closePicker(restoreFocus = false) {
		const prev = picker;
		picker = "none";
		if (restoreFocus) {
			tick().then(() => {
				if (prev === "month") monthBtnEl?.focus();
				else if (prev === "year") yearBtnEl?.focus();
			});
		}
	}

	function handlePickerKeyDown(e: KeyboardEvent, count: number, onChoose: (idx: number) => void) {
		let next = pickerFocusIndex;
		if (e.key === "ArrowRight") next = (pickerFocusIndex + 1) % count;
		else if (e.key === "ArrowLeft") next = (pickerFocusIndex - 1 + count) % count;
		else if (e.key === "ArrowDown") next = (pickerFocusIndex + MONTH_GRID_COLS) % count;
		else if (e.key === "ArrowUp") next = (pickerFocusIndex - MONTH_GRID_COLS + count) % count;
		else if (e.key === "Home") next = 0;
		else if (e.key === "End") next = count - 1;
		else if (e.key === "Escape") {
			e.preventDefault();
			e.stopPropagation();
			closePicker(true);
			return;
		} else if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onChoose(pickerFocusIndex);
			return;
		} else return;

		e.preventDefault();
		pickerFocusIndex = next;
		tick().then(() => {
			overlayEl?.querySelector<HTMLButtonElement>(`[data-picker-idx="${next}"]`)?.focus();
		});
	}

	$effect(() => {
		if (picker === "none") return;
		const onPointerDown = (e: PointerEvent) => {
			if (rootEl && !rootEl.contains(e.target as Node)) closePicker(false);
		};
		document.addEventListener("pointerdown", onPointerDown, true);
		return () => document.removeEventListener("pointerdown", onPointerDown, true);
	});

	function handleRootKeyDown(e: KeyboardEvent) {
		if (e.key === "Escape" && picker !== "none") {
			e.preventDefault();
			e.stopPropagation();
			closePicker(true);
		}
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
	bind:this={rootEl}
	id={rootId}
	class="dates-cal dates-cal-valar dates-cal-has-overlay"
	data-size={size}
	onkeydown={handleRootKeyDown}
	role="region"
	aria-label="Calendar"
>
	{#if name}
		<input type="hidden" {name} value={hiddenValue} />
	{/if}

	<div class="dates-cal-title-overlay">
		<div class="dates-cal-title">
			<button
				bind:this={monthBtnEl}
				type="button"
				class="dates-cal-picker-btn"
				aria-label={labels.chooseMonth}
				aria-expanded={picker === "month"}
				aria-controls={picker === "month" ? monthPickerId : undefined}
				onclick={() => openPicker("month")}
			>
				<span>{formatMonthShort(displayMonth, locale)}</span>
				<span class="dates-cal-chevron" aria-hidden="true">
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
						<path d="m6 9 6 6 6-6" />
					</svg>
				</span>
			</button>
			<button
				bind:this={yearBtnEl}
				type="button"
				class="dates-cal-picker-btn"
				data-muted="true"
				aria-label={labels.chooseYear}
				aria-expanded={picker === "year"}
				aria-controls={picker === "year" ? yearPickerId : undefined}
				onclick={() => openPicker("year")}
			>
				<span>{displayMonth.getFullYear()}</span>
				<span class="dates-cal-chevron" aria-hidden="true">
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
						<path d="m6 9 6 6 6-6" />
					</svg>
				</span>
			</button>
		</div>
	</div>

	{#if mode === "range"}
		<ValarRangeCalendar
			value={rangeValue}
			placeholder={calPlaceholder}
			{locale}
			{weekStartsOn}
			{fixedWeeks}
			disableDaysOutsideMonth={!showOutsideDays}
			isDateDisabled={isValarDateDisabled}
			onValueChange={handleRangeValueChange}
			onPlaceholderChange={handlePlaceholderChange}
		>
			{#snippet day({ day: d })}
				<ValarRangeCalendarDay class="dates-cal-day" title={getModifierTitle(d)}>
					{d.day}
					{#if hasEventDot(d)}
						<span class="dates-cal-dot" aria-hidden="true"></span>
					{/if}
				</ValarRangeCalendarDay>
			{/snippet}
		</ValarRangeCalendar>
	{:else}
		<ValarCalendar
			type="single"
			value={singleValue}
			placeholder={calPlaceholder}
			{locale}
			{weekStartsOn}
			{fixedWeeks}
			disableDaysOutsideMonth={!showOutsideDays}
			isDateDisabled={isValarDateDisabled}
			onValueChange={handleSingleValueChange}
			onPlaceholderChange={handlePlaceholderChange}
		>
			{#snippet day({ day: d })}
				<ValarCalendarDay class="dates-cal-day" title={getModifierTitle(d)}>
					{d.day}
					{#if hasEventDot(d)}
						<span class="dates-cal-dot" aria-hidden="true"></span>
					{/if}
				</ValarCalendarDay>
			{/snippet}
		</ValarCalendar>
	{/if}

	{#if picker === "month"}
		<div
			bind:this={overlayEl}
			id={monthPickerId}
			class="dates-cal-overlay"
			role="dialog"
			aria-label={labels.selectMonth}
			tabindex="-1"
			onkeydown={(e) =>
				handlePickerKeyDown(e, 12, (idx) => {
					navigateMonth(new Date(displayMonth.getFullYear(), idx, 1));
					closePicker(true);
				})}
		>
			<div class="dates-cal-overlay-grid">
				{#each monthLabels as item (item.index)}
					<button
						type="button"
						class="dates-cal-overlay-item"
						data-picker-idx={item.index}
						data-active={displayMonth.getMonth() === item.index}
						disabled={item.disabled}
						onclick={() => {
							navigateMonth(new Date(displayMonth.getFullYear(), item.index, 1));
							closePicker(true);
						}}
					>
						{item.short}
					</button>
				{/each}
			</div>
		</div>
	{/if}

	{#if picker === "year"}
		<div
			bind:this={overlayEl}
			id={yearPickerId}
			class="dates-cal-overlay"
			role="dialog"
			aria-label={labels.selectYear}
			tabindex="-1"
			onkeydown={(e) =>
				handlePickerKeyDown(e, yearGrid.length, (idx) => {
					const entry = yearGrid[idx];
					if (entry && !entry.disabled) {
						navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
						closePicker(true);
					}
				})}
		>
			<div class="dates-cal-overlay-head">
				<button
					type="button"
					class="dates-cal-nav"
					aria-label={labels.previousYears}
					onclick={() => (yearPageStart -= YEAR_GRID_SIZE)}
				>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m15 18-6-6 6-6" />
					</svg>
				</button>
				<span>{yearGrid[0]?.year} – {yearGrid[yearGrid.length - 1]?.year}</span>
				<button
					type="button"
					class="dates-cal-nav"
					aria-label={labels.nextYears}
					onclick={() => (yearPageStart += YEAR_GRID_SIZE)}
				>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="m9 18 6-6-6-6" />
					</svg>
				</button>
			</div>
			<div class="dates-cal-overlay-grid">
				{#each yearGrid as entry, idx (entry.year)}
					<button
						type="button"
						class="dates-cal-overlay-item"
						data-picker-idx={idx}
						data-active={displayMonth.getFullYear() === entry.year}
						disabled={entry.disabled}
						onclick={() => {
							navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
							closePicker(true);
						}}
					>
						{entry.year}
					</button>
				{/each}
			</div>
		</div>
	{/if}
</div>
