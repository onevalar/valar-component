import { useMemo, useRef, useState } from "react";
import { Button } from "@valar/react-ui/button";
import { Calendar as ValarCalendar } from "@valar/react-ui/calendar";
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

export interface WeekCalendarProps {
	selected?: Date | null;
	defaultSelected?: Date | null;
	onSelect?: (date: Date) => void;
	expanded?: boolean;
	defaultExpanded?: boolean;
	onExpandedChange?: (expanded: boolean) => void;
	weekStartsOn?: WeekStartsOn;
	locale?: string;
}

const SWIPE_THRESHOLD = 45;
const HANDLE_DRAG_THRESHOLD = 8;

export function WeekCalendar({
	selected: selectedProp,
	defaultSelected,
	onSelect,
	expanded: expandedProp,
	defaultExpanded = false,
	onExpandedChange,
	weekStartsOn = 0,
	locale = "en-US",
}: WeekCalendarProps) {
	const today = useMemo(() => startOfDay(new Date()), []);
	const [selectedState, setSelectedState] = useState<Date | null>(
		defaultSelected !== undefined ? defaultSelected : today,
	);
	const selected = selectedProp !== undefined ? selectedProp : selectedState;

	const [expandedState, setExpandedState] = useState(defaultExpanded);
	const isExpanded = expandedProp !== undefined ? expandedProp : expandedState;

	const [anchor, setAnchor] = useState<Date>(() => (selected ? startOfDay(selected) : today));
	const [dragOffsetX, setDragOffsetX] = useState(0);
	const [dragging, setDragging] = useState(false);

	const swipeStartX = useRef<number | null>(null);
	const handleStartY = useRef<number | null>(null);
	const handleTriggered = useRef(false);

	const weeks = useMemo(() => getMonthWeeks(anchor, weekStartsOn, false), [anchor, weekStartsOn]);
	const weekdayHeaders = useMemo(
		() => getWeekdayHeaders(weekStartsOn, locale, "narrow"),
		[locale, weekStartsOn],
	);
	const anchorWeekIndex = useMemo(() => {
		const weekStart = startOfWeek(anchor, weekStartsOn);
		return Math.max(
			weeks.findIndex((w) => isSameDay(w[0], weekStart)),
			0,
		);
	}, [anchor, weekStartsOn, weeks]);

	const anchorWeek = weeks[anchorWeekIndex] ?? [anchor];
	const rangeLabel = isExpanded
		? formatMonthYearLong(anchor, locale)
		: formatWeekRangeLabel(anchorWeek, locale);
	const isViewingCurrentPeriod = isExpanded
		? isSameMonth(anchor, today)
		: Boolean(anchorWeek.some((d) => isSameDay(d, today)));

	const rdpLocale = useMemo(() => ({ code: locale }), [locale]);

	const setExpanded = (next: boolean) => {
		if (expandedProp === undefined) setExpandedState(next);
		onExpandedChange?.(next);
	};

	const selectDay = (day: Date) => {
		const normalized = startOfDay(day);
		if (selectedProp === undefined) setSelectedState(normalized);
		setAnchor(normalized);
		onSelect?.(normalized);
	};

	const goPrev = () => setAnchor((cur) => (isExpanded ? addMonths(cur, -1) : addDays(cur, -7)));
	const goNext = () => setAnchor((cur) => (isExpanded ? addMonths(cur, 1) : addDays(cur, 7)));

	const finishSwipe = (clientX: number | null) => {
		if (swipeStartX.current !== null && clientX !== null && !isExpanded) {
			const dx = clientX - swipeStartX.current;
			if (dx <= -SWIPE_THRESHOLD) goNext();
			else if (dx >= SWIPE_THRESHOLD) goPrev();
		}
		swipeStartX.current = null;
		setDragging(false);
		setDragOffsetX(0);
	};

	return (
		<div className="dates-wc" data-expanded={isExpanded ? "true" : "false"}>
			<div className="dates-wc-head">
				<div className="dates-wc-title-row">
					<h2 className="dates-wc-title">{rangeLabel}</h2>
					{!isViewingCurrentPeriod ? (
						<Button
							type="button"
							variant="secondary"
							size="xs"
							shape="pill"
							className="dates-wc-today"
							aria-label="Jump to today"
							onClick={() => setAnchor(today)}
						>
							Today
						</Button>
					) : null}
				</div>
				<div className="dates-wc-navs">
					<Button
						type="button"
						variant="ghost"
						size="icon-sm"
						shape="pill"
						className="dates-wc-nav"
						aria-label={isExpanded ? "Previous month" : "Previous week"}
						onClick={goPrev}
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="m15 18-6-6 6-6" />
						</svg>
					</Button>
					<Button
						type="button"
						variant="ghost"
						size="icon-sm"
						shape="pill"
						className="dates-wc-nav"
						aria-label={isExpanded ? "Next month" : "Next week"}
						onClick={goNext}
					>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="m9 18 6-6-6-6" />
						</svg>
					</Button>
				</div>
			</div>

			{isExpanded ? (
				<div className="dates-wc-month">
					<ValarCalendar
						mode="single"
						selected={selected ?? undefined}
						month={anchor}
						weekStartsOn={weekStartsOn}
						locale={rdpLocale}
						onSelect={(next) => {
							if (next) selectDay(next);
						}}
						onMonthChange={(next) => setAnchor(next)}
					/>
				</div>
			) : (
				<>
					<div className="dates-wc-weekdays" aria-hidden="true">
						{weekdayHeaders.map((dayLabel) => (
							<div key={dayLabel.key} className="dates-wc-weekday">
								{dayLabel.shortLabel}
							</div>
						))}
					</div>

					<div
						className="dates-wc-rows"
						data-dragging={dragging}
						style={
							prefersReducedMotion() || dragOffsetX === 0
								? undefined
								: { transform: `translateX(${dragOffsetX}px)` }
						}
						onPointerDown={(e) => {
							if (isExpanded) return;
							swipeStartX.current = e.clientX;
							setDragging(true);
						}}
						onPointerMove={(e) => {
							if (swipeStartX.current === null || isExpanded) return;
							const dx = e.clientX - swipeStartX.current;
							setDragOffsetX(Math.max(-90, Math.min(90, dx * 0.55)));
						}}
						onPointerUp={(e) => finishSwipe(e.clientX)}
						onPointerCancel={() => finishSwipe(null)}
					>
						<div className="dates-wc-week">
							{anchorWeek.map((day) => {
								const isSel = selected !== null && isSameDay(day, selected);
								const isTod = isSameDay(day, today);
								const isOut = !isSameMonth(day, anchor);
								return (
									<button
										key={getDateKey(day)}
										type="button"
										className="dates-wc-day"
										data-selected={isSel}
										data-today={isTod}
										data-outside={isOut}
										aria-pressed={isSel}
										aria-current={isTod ? "date" : undefined}
										aria-label={formatDayAriaLabel(day, locale)}
										onClick={() => selectDay(day)}
									>
										<span className="dates-wc-pill">{day.getDate()}</span>
									</button>
								);
							})}
						</div>
					</div>
				</>
			)}

			<div className="dates-wc-handle-wrap">
				<button
					type="button"
					className="dates-wc-handle"
					aria-expanded={isExpanded}
					aria-label={isExpanded ? "Collapse to week view" : "Expand to month view"}
					onPointerDown={(e) => {
						handleStartY.current = e.clientY;
						handleTriggered.current = false;
						e.currentTarget.setPointerCapture(e.pointerId);
					}}
					onPointerMove={(e) => {
						if (handleStartY.current === null || handleTriggered.current) return;
						const dy = e.clientY - handleStartY.current;
						if (dy > HANDLE_DRAG_THRESHOLD && !isExpanded) {
							handleTriggered.current = true;
							setExpanded(true);
						} else if (dy < -HANDLE_DRAG_THRESHOLD && isExpanded) {
							handleTriggered.current = true;
							setExpanded(false);
						}
					}}
					onPointerUp={() => {
						handleStartY.current = null;
					}}
					onPointerCancel={() => {
						handleStartY.current = null;
					}}
					onClick={() => {
						if (handleTriggered.current) {
							handleTriggered.current = false;
							return;
						}
						setExpanded(!isExpanded);
					}}
					onKeyDown={(e) => {
						if (e.key === "Enter" || e.key === " ") {
							e.preventDefault();
							setExpanded(!isExpanded);
						}
					}}
				/>
			</div>
		</div>
	);
}
