import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Calendar as ValarCalendar, CalendarDayButton } from "@valar/react-ui/calendar";
import { RangeCalendar as ValarRangeCalendar } from "@valar/react-ui/range-calendar";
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

export interface CalendarProps {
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
}

export function Calendar({
	selected,
	defaultSelected = null,
	onSelect,
	range,
	defaultRange,
	onRangeSelect,
	mode = "single",
	month,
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
}: CalendarProps) {
	const autoId = useId();
	const rootId = id ?? autoId;
	const monthPickerId = `${rootId}-month-picker`;
	const yearPickerId = `${rootId}-year-picker`;

	const labels = useMemo(() => ({ ...DEFAULT_CALENDAR_LABELS, ...labelsProp }), [labelsProp]);
	const today = useMemo(() => startOfDay(new Date()), []);
	const isDateDisabled = useMemo(
		() => createIsDateDisabled({ disabled, minDate, maxDate }),
		[disabled, minDate, maxDate],
	);

	const initMonthDate = useMemo(
		() => startOfMonth(month ?? defaultMonth ?? selected ?? defaultSelected ?? today),
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[],
	);

	const [internalMonth, setInternalMonth] = useState<Date>(initMonthDate);
	const [internalSelected, setInternalSelected] = useState<Date | null>(defaultSelected);
	const [internalRange, setInternalRange] = useState<CalendarRange>(() =>
		defaultRange ? normalizeRange(defaultRange) : {},
	);
	const [picker, setPicker] = useState<"none" | "month" | "year">("none");
	const [pickerFocusIndex, setPickerFocusIndex] = useState(0);
	const [yearPageStart, setYearPageStart] = useState(
		Math.floor(initMonthDate.getFullYear() / YEAR_GRID_SIZE) * YEAR_GRID_SIZE,
	);

	const rootRef = useRef<HTMLDivElement>(null);
	const monthBtnRef = useRef<HTMLButtonElement>(null);
	const yearBtnRef = useRef<HTMLButtonElement>(null);
	const overlayRef = useRef<HTMLDivElement>(null);

	const displayMonth = month ? startOfMonth(month) : internalMonth;
	const activeSelected = selected !== undefined ? selected : internalSelected;
	const activeRange = range !== undefined ? normalizeRange(range) : internalRange;

	const monthLabels = useMemo(
		() => getMonthLabels(displayMonth.getFullYear(), locale, minDate, maxDate),
		[displayMonth, locale, minDate, maxDate],
	);
	const yearGrid = useMemo(
		() => getYearPage(yearPageStart, minYear, maxYear),
		[yearPageStart, minYear, maxYear],
	);

	const hiddenValue = useMemo(() => {
		if (mode === "range") {
			const from = activeRange.from ? getDateKey(activeRange.from) : "";
			const to = activeRange.to ? getDateKey(activeRange.to) : "";
			return from && to ? `${from}/${to}` : from;
		}
		return activeSelected ? getDateKey(activeSelected) : "";
	}, [mode, activeRange, activeSelected]);

	const navigateMonth = useCallback(
		(target: Date) => {
			const normalized = startOfMonth(target);
			if (!canNavigateToMonth(normalized, minDate, maxDate)) return;
			if (month === undefined) setInternalMonth(normalized);
			onMonthChange?.(normalized);
		},
		[maxDate, minDate, month, onMonthChange],
	);

	const openPicker = useCallback(
		(kind: "month" | "year") => {
			if (picker === kind) {
				setPicker("none");
				return;
			}
			setPicker(kind);
			let nextIdx = 0;
			if (kind === "month") {
				nextIdx = displayMonth.getMonth();
			} else {
				const y = displayMonth.getFullYear();
				const start = Math.floor(y / YEAR_GRID_SIZE) * YEAR_GRID_SIZE;
				setYearPageStart(start);
				nextIdx = y - start;
			}
			setPickerFocusIndex(nextIdx);
			requestAnimationFrame(() => {
				overlayRef.current?.querySelector<HTMLButtonElement>(`[data-picker-idx="${nextIdx}"]`)?.focus();
			});
		},
		[displayMonth, picker],
	);

	const closePicker = useCallback(
		(restoreFocus = false) => {
			const prev = picker;
			setPicker("none");
			if (restoreFocus) {
				requestAnimationFrame(() => {
					if (prev === "month") monthBtnRef.current?.focus();
					else if (prev === "year") yearBtnRef.current?.focus();
				});
			}
		},
		[picker],
	);

	const handlePickerKeyDown = (
		e: KeyboardEvent<HTMLDivElement>,
		count: number,
		onChoose: (idx: number) => void,
	) => {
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
		setPickerFocusIndex(next);
		requestAnimationFrame(() => {
			overlayRef.current?.querySelector<HTMLButtonElement>(`[data-picker-idx="${next}"]`)?.focus();
		});
	};

	useEffect(() => {
		if (picker === "none") return;
		const onPointerDown = (e: PointerEvent) => {
			if (rootRef.current && !rootRef.current.contains(e.target as Node)) closePicker(false);
		};
		document.addEventListener("pointerdown", onPointerDown, true);
		return () => document.removeEventListener("pointerdown", onPointerDown, true);
	}, [closePicker, picker]);

	const rdpLocale = useMemo(() => ({ code: locale }), [locale]);

	const customComponents = useMemo(
		() => ({
			DayButton: ({
				className,
				children,
				day,
				modifiers: rdpMods,
				...dayProps
			}: React.ComponentProps<typeof CalendarDayButton>) => {
				const d = day.date;
				const hasDot = modifiers ? Object.values(modifiers).some((fn) => fn(d)) : false;
				const title =
					modifiers && modifierLabels
						? Object.entries(modifiers)
								.filter(([, fn]) => fn(d))
								.map(([k]) => modifierLabels[k])
								.filter(Boolean)
								.join(", ") || undefined
						: undefined;
				return (
					<CalendarDayButton
						day={day}
						modifiers={rdpMods}
						locale={rdpLocale}
						range={mode === "range"}
						data-today={rdpMods.today ? "" : undefined}
						data-selected={rdpMods.selected ? "true" : undefined}
						data-outside-month={rdpMods.outside ? "" : undefined}
						data-disabled={rdpMods.disabled ? "" : undefined}
						title={title}
						className={className ? `dates-cal-day ${className}` : "dates-cal-day"}
						{...dayProps}
					>
						{children}
						{hasDot ? <span className="dates-cal-dot" aria-hidden="true" /> : null}
					</CalendarDayButton>
				);
			},
		}),
		[mode, modifierLabels, modifiers, rdpLocale],
	);

	return (
		<div
			ref={rootRef}
			id={rootId}
			className="dates-cal dates-cal-valar dates-cal-has-overlay"
			data-size={size}
			role="region"
			aria-label="Calendar"
			onKeyDown={(e) => {
				if (e.key === "Escape" && picker !== "none") {
					e.preventDefault();
					e.stopPropagation();
					closePicker(true);
				}
			}}
		>
			{name ? <input type="hidden" name={name} value={hiddenValue} /> : null}

			<div className="dates-cal-title-overlay">
				<div className="dates-cal-title">
					<button
						ref={monthBtnRef}
						type="button"
						className="dates-cal-picker-btn"
						aria-label={labels.chooseMonth}
						aria-expanded={picker === "month"}
						aria-controls={picker === "month" ? monthPickerId : undefined}
						onClick={() => openPicker("month")}
					>
						<span>{formatMonthShort(displayMonth, locale)}</span>
						<span className="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
					<button
						ref={yearBtnRef}
						type="button"
						className="dates-cal-picker-btn"
						data-muted="true"
						aria-label={labels.chooseYear}
						aria-expanded={picker === "year"}
						aria-controls={picker === "year" ? yearPickerId : undefined}
						onClick={() => openPicker("year")}
					>
						<span>{displayMonth.getFullYear()}</span>
						<span className="dates-cal-chevron" aria-hidden="true">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
								<path d="m6 9 6 6 6-6" />
							</svg>
						</span>
					</button>
				</div>
			</div>

			{mode === "range" ? (
				<ValarRangeCalendar
					selected={activeRange.from ? { from: activeRange.from, to: activeRange.to } : undefined}
					onSelect={(next) => {
						const norm = next ? normalizeRange({ from: next.from, to: next.to }) : {};
						if (range === undefined) setInternalRange(norm);
						onRangeSelect?.(norm);
					}}
					month={displayMonth}
					onMonthChange={(m) => navigateMonth(m)}
					disabled={isDateDisabled}
					weekStartsOn={weekStartsOn}
					fixedWeeks={fixedWeeks}
					showOutsideDays={showOutsideDays}
					locale={rdpLocale}
					components={customComponents}
				/>
			) : (
				<ValarCalendar
					mode="single"
					selected={activeSelected ?? undefined}
					onSelect={(next) => {
						const value = next ?? null;
						if (selected === undefined) setInternalSelected(value);
						onSelect?.(value);
					}}
					month={displayMonth}
					onMonthChange={(m) => navigateMonth(m)}
					disabled={isDateDisabled}
					weekStartsOn={weekStartsOn}
					fixedWeeks={fixedWeeks}
					showOutsideDays={showOutsideDays}
					locale={rdpLocale}
					components={customComponents}
				/>
			)}

			{picker === "month" ? (
				<div
					ref={overlayRef}
					id={monthPickerId}
					className="dates-cal-overlay"
					role="dialog"
					aria-label={labels.selectMonth}
					tabIndex={-1}
					onKeyDown={(e) =>
						handlePickerKeyDown(e, 12, (idx) => {
							const item = monthLabels[idx];
							if (item && !item.disabled) {
								navigateMonth(new Date(displayMonth.getFullYear(), item.index, 1));
								closePicker(true);
							}
						})
					}
				>
					<div className="dates-cal-overlay-grid">
						{monthLabels.map((item) => (
							<button
								key={item.index}
								type="button"
								className="dates-cal-overlay-item"
								data-picker-idx={item.index}
								data-active={displayMonth.getMonth() === item.index}
								disabled={item.disabled}
								onClick={() => {
									navigateMonth(new Date(displayMonth.getFullYear(), item.index, 1));
									closePicker(true);
								}}
							>
								{item.short}
							</button>
						))}
					</div>
				</div>
			) : null}

			{picker === "year" ? (
				<div
					ref={overlayRef}
					id={yearPickerId}
					className="dates-cal-overlay"
					role="dialog"
					aria-label={labels.selectYear}
					tabIndex={-1}
					onKeyDown={(e) =>
						handlePickerKeyDown(e, yearGrid.length, (idx) => {
							const entry = yearGrid[idx];
							if (entry && !entry.disabled) {
								navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
								closePicker(true);
							}
						})
					}
				>
					<div className="dates-cal-overlay-head">
						<button
							type="button"
							className="dates-cal-nav"
							aria-label={labels.previousYears}
							onClick={() => setYearPageStart((s) => s - YEAR_GRID_SIZE)}
						>
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="m15 18-6-6 6-6" />
							</svg>
						</button>
						<span>
							{yearGrid[0]?.year} – {yearGrid[yearGrid.length - 1]?.year}
						</span>
						<button
							type="button"
							className="dates-cal-nav"
							aria-label={labels.nextYears}
							onClick={() => setYearPageStart((s) => s + YEAR_GRID_SIZE)}
						>
							<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
								<path d="m9 18 6-6-6-6" />
							</svg>
						</button>
					</div>
					<div className="dates-cal-overlay-grid">
						{yearGrid.map((entry, idx) => (
							<button
								key={entry.year}
								type="button"
								className="dates-cal-overlay-item"
								data-picker-idx={idx}
								data-active={displayMonth.getFullYear() === entry.year}
								disabled={entry.disabled}
								onClick={() => {
									navigateMonth(new Date(entry.year, displayMonth.getMonth(), 1));
									closePicker(true);
								}}
							>
								{entry.year}
							</button>
						))}
					</div>
				</div>
			) : null}
		</div>
	);
}
