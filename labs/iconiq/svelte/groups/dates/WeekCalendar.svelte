<script lang="ts">
	import { CalendarDate, type DateValue } from "@internationalized/date";
	import { Button } from "@valar/svelte-ui/button";
	import { Calendar as ValarCalendar } from "@valar/svelte-ui/calendar";
	import { untrack } from "svelte";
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

	let {
		selected: selectedProp = undefined,
		defaultSelected = undefined,
		onSelect,
		expanded: expandedProp = undefined,
		defaultExpanded = false,
		onExpandedChange,
		weekStartsOn = 0,
		locale = "en-US",
	}: {
		selected?: Date | null;
		defaultSelected?: Date | null;
		onSelect?: (date: Date) => void;
		expanded?: boolean;
		defaultExpanded?: boolean;
		onExpandedChange?: (expanded: boolean) => void;
		weekStartsOn?: WeekStartsOn;
		locale?: string;
	} = $props();

	function toCalendarDate(date: Date): CalendarDate {
		return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate());
	}

	function fromDateValue(dv: DateValue): Date {
		return new Date(dv.year, dv.month - 1, dv.day);
	}

	const SWIPE_THRESHOLD = 45;
	const HANDLE_DRAG_THRESHOLD = 8;
	const today = startOfDay(new Date());

	let selectedState = $state<Date | null>(
		untrack(() => (defaultSelected !== undefined ? defaultSelected : today)),
	);
	const selected = $derived(selectedProp !== undefined ? selectedProp : selectedState);

	let expandedState = $state(untrack(() => defaultExpanded));
	const isExpanded = $derived(expandedProp !== undefined ? expandedProp : expandedState);

	let anchor = $state<Date>(untrack(() => (selected ? startOfDay(selected) : today)));
	let dragOffsetX = $state(0);
	let dragging = $state(false);

	let swipeStartX: number | null = null;
	let handleStartY: number | null = null;
	let handleTriggered = false;

	const weeks = $derived(getMonthWeeks(anchor, weekStartsOn, false));
	const weekdayHeaders = $derived(getWeekdayHeaders(weekStartsOn, locale, "narrow"));

	const anchorWeekIndex = $derived.by(() => {
		const weekStart = startOfWeek(anchor, weekStartsOn);
		return Math.max(
			weeks.findIndex((w) => isSameDay(w[0], weekStart)),
			0,
		);
	});

	const anchorWeek = $derived(weeks[anchorWeekIndex] ?? [anchor]);

	const rangeLabel = $derived(
		isExpanded
			? formatMonthYearLong(anchor, locale)
			: formatWeekRangeLabel(anchorWeek, locale),
	);

	const isViewingCurrentPeriod = $derived(
		isExpanded
			? isSameMonth(anchor, today)
			: Boolean(anchorWeek.some((d) => isSameDay(d, today))),
	);

	const calValue = $derived<DateValue | undefined>(selected ? toCalendarDate(selected) : undefined);
	const calPlaceholder = $derived<DateValue>(toCalendarDate(anchor));

	function setExpanded(next: boolean) {
		if (expandedProp === undefined) expandedState = next;
		onExpandedChange?.(next);
	}

	function selectDay(day: Date) {
		const normalized = startOfDay(day);
		if (selectedProp === undefined) selectedState = normalized;
		anchor = normalized;
		onSelect?.(normalized);
	}

	function goPrev() {
		anchor = isExpanded ? addMonths(anchor, -1) : addDays(anchor, -7);
	}

	function goNext() {
		anchor = isExpanded ? addMonths(anchor, 1) : addDays(anchor, 7);
	}

	function jumpToToday() {
		anchor = today;
	}

	function onRowsPointerDown(e: PointerEvent) {
		if (isExpanded) return;
		swipeStartX = e.clientX;
		dragging = true;
	}

	function onRowsPointerMove(e: PointerEvent) {
		if (swipeStartX === null || isExpanded) return;
		const dx = e.clientX - swipeStartX;
		dragOffsetX = Math.max(-90, Math.min(90, dx * 0.55));
	}

	function finishSwipe(clientX: number | null) {
		if (swipeStartX !== null && clientX !== null && !isExpanded) {
			const dx = clientX - swipeStartX;
			if (dx <= -SWIPE_THRESHOLD) goNext();
			else if (dx >= SWIPE_THRESHOLD) goPrev();
		}
		swipeStartX = null;
		dragging = false;
		dragOffsetX = 0;
	}

	function onHandlePointerDown(e: PointerEvent) {
		handleStartY = e.clientY;
		handleTriggered = false;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onHandlePointerMove(e: PointerEvent) {
		if (handleStartY === null || handleTriggered) return;
		const dy = e.clientY - handleStartY;
		if (dy > HANDLE_DRAG_THRESHOLD && !isExpanded) {
			handleTriggered = true;
			setExpanded(true);
		} else if (dy < -HANDLE_DRAG_THRESHOLD && isExpanded) {
			handleTriggered = true;
			setExpanded(false);
		}
	}

	function onHandlePointerUp() {
		handleStartY = null;
	}
</script>

<div class="dates-wc" data-expanded={isExpanded ? "true" : "false"}>
	<div class="dates-wc-head">
		<div class="dates-wc-title-row">
			<h2 class="dates-wc-title">{rangeLabel}</h2>
			{#if !isViewingCurrentPeriod}
				<Button
					type="button"
					variant="secondary"
					size="xs"
					shape="pill"
					class="dates-wc-today"
					aria-label="Jump to today"
					onclick={jumpToToday}
				>
					Today
				</Button>
			{/if}
		</div>
		<div class="dates-wc-navs">
			<Button
				type="button"
				variant="ghost"
				size="icon-sm"
				shape="pill"
				class="dates-wc-nav"
				aria-label={isExpanded ? "Previous month" : "Previous week"}
				onclick={goPrev}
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
				aria-label={isExpanded ? "Next month" : "Next week"}
				onclick={goNext}
			>
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="m9 18 6-6-6-6" />
				</svg>
			</Button>
		</div>
	</div>

	{#if isExpanded}
		<div class="dates-wc-month">
			<ValarCalendar
				type="single"
				value={calValue}
				placeholder={calPlaceholder}
				{locale}
				{weekStartsOn}
				onValueChange={(next) => {
					if (next) selectDay(fromDateValue(next));
				}}
				onPlaceholderChange={(next) => {
					if (next) anchor = fromDateValue(next);
				}}
			/>
		</div>
	{:else}
		<div class="dates-wc-weekdays" aria-hidden="true">
			{#each weekdayHeaders as dayLabel (dayLabel.key)}
				<div class="dates-wc-weekday">{dayLabel.shortLabel}</div>
			{/each}
		</div>

		<div
			class="dates-wc-rows"
			role="presentation"
			data-dragging={dragging}
			style={prefersReducedMotion() || dragOffsetX === 0
				? undefined
				: `transform: translateX(${dragOffsetX}px)`}
			onpointerdown={onRowsPointerDown}
			onpointermove={onRowsPointerMove}
			onpointerup={(e) => finishSwipe(e.clientX)}
			onpointercancel={() => finishSwipe(null)}
		>
			<div class="dates-wc-week">
				{#each anchorWeek as day (getDateKey(day))}
					{@const isSel = selected !== null && isSameDay(day, selected)}
					{@const isTod = isSameDay(day, today)}
					{@const isOut = !isSameMonth(day, anchor)}
					<button
						type="button"
						class="dates-wc-day"
						data-selected={isSel}
						data-today={isTod}
						data-outside={isOut}
						aria-pressed={isSel}
						aria-current={isTod ? "date" : undefined}
						aria-label={formatDayAriaLabel(day, locale)}
						onclick={() => selectDay(day)}
					>
						<span class="dates-wc-pill">{day.getDate()}</span>
					</button>
				{/each}
			</div>
		</div>
	{/if}

	<div class="dates-wc-handle-wrap">
		<button
			type="button"
			class="dates-wc-handle"
			aria-expanded={isExpanded}
			aria-label={isExpanded ? "Collapse to week view" : "Expand to month view"}
			onpointerdown={onHandlePointerDown}
			onpointermove={onHandlePointerMove}
			onpointerup={onHandlePointerUp}
			onpointercancel={onHandlePointerUp}
			onclick={() => {
				if (handleTriggered) {
					handleTriggered = false;
					return;
				}
				setExpanded(!isExpanded);
			}}
			onkeydown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					setExpanded(!isExpanded);
				}
			}}
		></button>
	</div>
</div>
