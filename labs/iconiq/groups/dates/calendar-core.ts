export type CalendarSize = "sm" | "md" | "lg";
export type WeekStartsOn = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type CalendarMode = "single" | "range";
export type DatePickerAlign = "start" | "end";
export type DatePickerSide = "top" | "bottom";

export interface CalendarRange {
	from?: Date;
	to?: Date;
}

export interface CalendarLabels {
	today: string;
	selected: string;
	outsideMonth: string;
	unavailable: string;
	noDateSelected: string;
	chooseMonth: string;
	chooseYear: string;
	previousMonth: string;
	nextMonth: string;
	previousYears: string;
	nextYears: string;
	selectMonth: string;
	selectYear: string;
	rangeStart: string;
	rangeEnd: string;
	rangeMiddle: string;
}

export const DEFAULT_CALENDAR_LABELS: CalendarLabels = {
	today: "Today",
	selected: "Selected",
	outsideMonth: "Outside current month",
	unavailable: "Unavailable",
	noDateSelected: "No date selected",
	chooseMonth: "Choose month",
	chooseYear: "Choose year",
	previousMonth: "Previous month",
	nextMonth: "Next month",
	previousYears: "Previous years",
	nextYears: "Next years",
	selectMonth: "Select month",
	selectYear: "Select year",
	rangeStart: "Range start",
	rangeEnd: "Range end",
	rangeMiddle: "In selected range",
};

export const DATE_PICKER_PANEL_WIDTH: Record<CalendarSize, number> = {
	sm: 212,
	md: 240,
	lg: 282,
};

export const WEEK_LENGTH = 7;
export const FIXED_WEEK_COUNT = 6;
export const YEAR_GRID_SIZE = 12;
export const MONTH_GRID_COLS = 3;
const MAX_DISABLED_SCAN = 366;
const PANEL_GAP_PX = 8;
const VIEWPORT_PADDING_PX = 8;

export function startOfDay(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function startOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function addDays(date: Date, days: number): Date {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function addMonths(date: Date, months: number): Date {
	const targetMonth = date.getMonth() + months;
	const first = new Date(date.getFullYear(), targetMonth, 1);
	const maxDay = endOfMonth(first).getDate();
	return new Date(first.getFullYear(), first.getMonth(), Math.min(date.getDate(), maxDay));
}

export function addYears(date: Date, years: number): Date {
	return addMonths(date, years * 12);
}

export function startOfWeek(date: Date, weekStartsOn: WeekStartsOn = 0): Date {
	const d = startOfDay(date);
	const diff = (d.getDay() - weekStartsOn + 7) % 7;
	return addDays(d, -diff);
}

export function endOfWeek(date: Date, weekStartsOn: WeekStartsOn = 0): Date {
	return addDays(startOfWeek(date, weekStartsOn), 6);
}

export function isSameDay(a: Date, b: Date): boolean {
	return (
		a.getFullYear() === b.getFullYear() &&
		a.getMonth() === b.getMonth() &&
		a.getDate() === b.getDate()
	);
}

export function isSameMonth(a: Date, b: Date): boolean {
	return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function isBeforeDay(a: Date, b: Date): boolean {
	return startOfDay(a).getTime() < startOfDay(b).getTime();
}

export function isAfterDay(a: Date, b: Date): boolean {
	return startOfDay(a).getTime() > startOfDay(b).getTime();
}

export function getDateKey(date: Date): string {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, "0");
	const d = String(date.getDate()).padStart(2, "0");
	return `${y}-${m}-${d}`;
}

export function getMonthWeeks(
	monthAnchor: Date,
	weekStartsOn: WeekStartsOn = 0,
	fixedWeeks = false,
): Date[][] {
	const first = startOfWeek(startOfMonth(monthAnchor), weekStartsOn);
	const last = endOfWeek(endOfMonth(monthAnchor), weekStartsOn);
	const days: Date[] = [];
	for (let cur = first; !isAfterDay(cur, last); cur = addDays(cur, 1)) {
		days.push(cur);
	}
	if (fixedWeeks) {
		const target = FIXED_WEEK_COUNT * WEEK_LENGTH;
		while (days.length < target) {
			days.push(addDays(days[days.length - 1], 1));
		}
	}
	const weeks: Date[][] = [];
	for (let i = 0; i < days.length; i += WEEK_LENGTH) {
		weeks.push(days.slice(i, i + WEEK_LENGTH));
	}
	return weeks;
}

export function getWeekdayHeaders(
	weekStartsOn: WeekStartsOn = 0,
	locale = "en-US",
	style: "short" | "narrow" = "short",
): { key: string; shortLabel: string; fullLabel: string }[] {
	// 2024-01-07 is a Sunday
	const baseSunday = new Date(2024, 0, 7 + weekStartsOn);
	const shortFmt = new Intl.DateTimeFormat(locale, {
		weekday: style === "narrow" ? "narrow" : "short",
	});
	const fullFmt = new Intl.DateTimeFormat(locale, { weekday: "long" });
	return Array.from({ length: WEEK_LENGTH }, (_, i) => {
		const d = addDays(baseSunday, i);
		const rawShort = shortFmt.format(d);
		return {
			key: `wd-${i}`,
			shortLabel: style === "short" ? rawShort.slice(0, 2) : rawShort,
			fullLabel: fullFmt.format(d),
		};
	});
}

export function getMonthLabels(
	year: number,
	locale = "en-US",
	minDate?: Date,
	maxDate?: Date,
): { index: number; short: string; full: string; disabled: boolean }[] {
	const shortFmt = new Intl.DateTimeFormat(locale, { month: "short" });
	const fullFmt = new Intl.DateTimeFormat(locale, { month: "long" });
	return Array.from({ length: 12 }, (_, index) => {
		const monthDate = new Date(year, index, 1);
		return {
			index,
			short: shortFmt.format(monthDate),
			full: fullFmt.format(monthDate),
			disabled: !canNavigateToMonth(monthDate, minDate, maxDate),
		};
	});
}

export function getYearPage(pageStart: number, minYear?: number, maxYear?: number) {
	return Array.from({ length: YEAR_GRID_SIZE }, (_, i) => {
		const year = pageStart + i;
		const disabled =
			(minYear !== undefined && year < minYear) || (maxYear !== undefined && year > maxYear);
		return { year, disabled };
	});
}

export function createIsDateDisabled(opts: {
	disabled?: (date: Date) => boolean;
	minDate?: Date;
	maxDate?: Date;
}) {
	return (date: Date): boolean => {
		if (opts.minDate && isBeforeDay(date, opts.minDate)) return true;
		if (opts.maxDate && isAfterDay(date, opts.maxDate)) return true;
		return opts.disabled ? opts.disabled(date) : false;
	};
}

export function canNavigateToMonth(month: Date, minDate?: Date, maxDate?: Date): boolean {
	if (minDate && isBeforeDay(endOfMonth(month), minDate)) return false;
	if (maxDate && isAfterDay(startOfMonth(month), maxDate)) return false;
	return true;
}

export function normalizeRange(range: CalendarRange): CalendarRange {
	if (!range.from) return {};
	const from = startOfDay(range.from);
	if (!range.to) return { from };
	const to = startOfDay(range.to);
	return isBeforeDay(to, from) ? { from: to, to: from } : { from, to };
}

export function applyRangeDaySelection(day: Date, current: CalendarRange): CalendarRange {
	const normalizedDay = startOfDay(day);
	if (!current.from || (current.from && current.to)) {
		return { from: normalizedDay };
	}
	return normalizeRange({ from: current.from, to: normalizedDay });
}

export function getRangeState(day: Date, range: CalendarRange) {
	const from = range.from ? startOfDay(range.from) : null;
	const to = range.to ? startOfDay(range.to) : null;
	if (!from) return { isStart: false, isEnd: false, isMiddle: false };
	if (!to) {
		const same = isSameDay(day, from);
		return { isStart: same, isEnd: same, isMiddle: false };
	}
	const isStart = isSameDay(day, from);
	const isEnd = isSameDay(day, to);
	const isMiddle = isAfterDay(day, from) && isBeforeDay(day, to);
	return { isStart, isEnd, isMiddle };
}

export function findNextEnabledDate(
	start: Date,
	stepDays: number,
	isDisabled: (date: Date) => boolean,
): Date {
	let candidate = startOfDay(start);
	const dir = stepDays >= 0 ? 1 : -1;
	for (let i = 0; i < MAX_DISABLED_SCAN; i++) {
		if (!isDisabled(candidate)) return candidate;
		candidate = addDays(candidate, dir);
	}
	return startOfDay(start);
}

export function resolveFocusableDate(
	currentMonth: Date,
	selected: Date | null,
	isDisabled: (date: Date) => boolean,
): Date {
	if (selected && isSameMonth(selected, currentMonth) && !isDisabled(selected)) {
		return startOfDay(selected);
	}
	const today = startOfDay(new Date());
	if (isSameMonth(today, currentMonth) && !isDisabled(today)) {
		return today;
	}
	const first = startOfMonth(currentMonth);
	const last = endOfMonth(currentMonth);
	for (let d = first; !isAfterDay(d, last); d = addDays(d, 1)) {
		if (!isDisabled(d)) return d;
	}
	return first;
}

export function formatMonthShort(date: Date, locale = "en-US"): string {
	return new Intl.DateTimeFormat(locale, { month: "short" }).format(date);
}

export function formatMonthYearLong(date: Date, locale = "en-US"): string {
	return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(date);
}

export function formatDayAriaLabel(date: Date, locale = "en-US"): string {
	return new Intl.DateTimeFormat(locale, {
		weekday: "long",
		month: "long",
		day: "numeric",
		year: "numeric",
	}).format(date);
}

export function formatDatePickerLabel(date: Date, locale = "en-US"): string {
	return new Intl.DateTimeFormat(locale, {
		weekday: "short",
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(date);
}

export function formatWeekRangeLabel(week: Date[], locale = "en-US"): string {
	const first = week[0];
	const last = week[week.length - 1];
	const fmt = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" });
	return `${fmt.format(first)} – ${fmt.format(last)}`;
}

export function getDatePickerPanelPosition({
	align,
	gap = PANEL_GAP_PX,
	panelHeight,
	panelWidth,
	side,
	triggerRect,
	viewportHeight = typeof window !== "undefined" ? window.innerHeight : 0,
	viewportWidth = typeof window !== "undefined" ? window.innerWidth : 0,
}: {
	align: DatePickerAlign;
	gap?: number;
	panelHeight: number;
	panelWidth: number;
	side: DatePickerSide;
	triggerRect: Pick<DOMRect, "bottom" | "left" | "right" | "top">;
	viewportHeight?: number;
	viewportWidth?: number;
}): { left: number; side: DatePickerSide; top: number } {
	const spaceBelow = viewportHeight - triggerRect.bottom;
	const spaceAbove = triggerRect.top;

	let resolvedSide = side;
	if (panelHeight > 0 && side === "bottom" && spaceBelow < panelHeight + gap && spaceAbove > spaceBelow) {
		resolvedSide = "top";
	} else if (panelHeight > 0 && side === "top" && spaceAbove < panelHeight + gap && spaceBelow > spaceAbove) {
		resolvedSide = "bottom";
	}

	let top =
		resolvedSide === "bottom"
			? triggerRect.bottom + gap
			: triggerRect.top - panelHeight - gap;
	top = Math.max(VIEWPORT_PADDING_PX, Math.min(top, Math.max(VIEWPORT_PADDING_PX, viewportHeight - panelHeight - VIEWPORT_PADDING_PX)));

	let left = align === "start" ? triggerRect.left : triggerRect.right - panelWidth;
	left = Math.max(
		VIEWPORT_PADDING_PX,
		Math.min(left, Math.max(VIEWPORT_PADDING_PX, viewportWidth - panelWidth - VIEWPORT_PADDING_PX)),
	);

	return { left, side: resolvedSide, top };
}

export function prefersReducedMotion(): boolean {
	if (typeof document !== "undefined" && document.documentElement.classList.contains("reduce")) {
		return true;
	}
	if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	return false;
}

export function subscribeReducedMotion(onChange: (reduced: boolean) => void): () => void {
	const notify = () => onChange(prefersReducedMotion());
	notify();
	const cleanups: Array<() => void> = [];
	if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
		const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
		mql.addEventListener("change", notify);
		cleanups.push(() => mql.removeEventListener("change", notify));
	}
	if (typeof document !== "undefined" && typeof MutationObserver !== "undefined") {
		const observer = new MutationObserver(notify);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
		cleanups.push(() => observer.disconnect());
	}
	return () => {
		for (const fn of cleanups) fn();
	};
}
