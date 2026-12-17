import { useEffect, useMemo, useRef, useState } from "react";
import {
	buildContributionGrid,
	styles,
	graphLabels,
	revealJitter,
	type ContributionActivity,
} from "./contribution-graph-model.ts";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "./empty.tsx";

export type ContributionGraphProps = {
	data: ContributionActivity[];
	locale?: string;
	blockSize?: number;
	blockMargin?: number;
	hideMonthLabels?: boolean;
	onSelect?: (activity: ContributionActivity) => void;
};

type TooltipState = {
	activity: ContributionActivity;
	x: number;
	y: number;
};

export function ContributionGraph({
	data,
	locale,
	blockSize = 12,
	blockMargin = 4,
	hideMonthLabels = false,
	onSelect,
}: ContributionGraphProps) {
	const text = graphLabels(locale);
	const scrollRef = useRef<HTMLDivElement>(null);
	const [tooltip, setTooltip] = useState<TooltipState | null>(null);
	const [focusedDate, setFocusedDate] = useState<string | null>(null);

	const { weeks, weekdays, monthLabels, totalCount, year } = useMemo(
		() => buildContributionGrid(data, 0),
		[data]
	);

	const defaultFocusDate = useMemo(() => {
		const lastWeek = weeks[weeks.length - 1];
		return lastWeek?.find((a) => a !== undefined)?.date ?? null;
	}, [weeks]);

	const activeFocusDate = weeks.some((w) => w.some((a) => a?.date === focusedDate))
		? focusedDate
		: defaultFocusDate;

	useEffect(() => {
		const el = scrollRef.current;
		if (el) {
			el.scrollLeft = el.scrollWidth - el.clientWidth;
		}
	}, [weeks.length]);

	useEffect(() => {
		const dismiss = () => setTooltip(null);
		window.addEventListener("scroll", dismiss, true);
		window.addEventListener("resize", dismiss);
		return () => {
			window.removeEventListener("scroll", dismiss, true);
			window.removeEventListener("resize", dismiss);
		};
	}, []);

	if (weeks.length === 0) {
		return (
			<Empty className="valar-contribution-graph-empty" role="status">
				<style>{styles}</style>
				<EmptyHeader>
					<EmptyTitle className="valar-contribution-graph-empty-title">{text.empty}</EmptyTitle>
					<EmptyDescription className="valar-contribution-graph-empty-desc">
						{text.hint}
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	const labelHeight = hideMonthLabels ? 0 : 18;
	const width = weeks.length * (blockSize + blockMargin) - blockMargin;
	const height = labelHeight + 7 * (blockSize + blockMargin) - blockMargin;

	const showTip = (activity: ContributionActivity, target: SVGRectElement) => {
		const rect = target.getBoundingClientRect();
		const clampedX = Math.max(112, Math.min(window.innerWidth - 112, rect.left + rect.width / 2));
		setTooltip({ activity, x: clampedX, y: Math.max(42, rect.top) });
	};

	const moveFocus = (nextW: number, nextD: number) => {
		const el = scrollRef.current?.querySelector<SVGRectElement>(
			`rect[data-pos="${nextW}-${nextD}"]`
		);
		if (el) {
			const date = el.getAttribute("data-date");
			if (date) setFocusedDate(date);
			el.focus();
		}
	};

	return (
		<div className="valar-contribution-graph-cg-shell">
			<style>{styles}</style>
			<div
				className="valar-contribution-graph-cg-scroll"
				ref={scrollRef}
				onScroll={() => setTooltip(null)}
			>
				<svg
					className="valar-contribution-graph-cg-svg"
					width={width}
					height={height}
					viewBox={`0 0 ${width} ${height}`}
					role="grid"
					aria-label={text.name}
				>
					{!hideMonthLabels && (
						<g aria-hidden="true">
							{monthLabels.map((m) => (
								<text
									key={m.weekIndex}
									className="valar-contribution-graph-cg-month"
									x={m.weekIndex * (blockSize + blockMargin)}
									y={11}
								>
									{text.month(m.label)}
								</text>
							))}
						</g>
					)}
					{weekdays.map((di) => (
						<g key={di} role="row">
							{weeks.map((week, wi) => {
								const activity = week[di];
								if (!activity) return null;
								const delay =
									activity.level === 0
										? 0
										: 160 + (activity.level - 1) * 110 + revealJitter(wi, di);
								return (
									<rect
										key={activity.date}
										className="valar-contribution-graph-cg-cell"
										data-pos={`${wi}-${di}`}
										data-date={activity.date}
										data-count={activity.count}
										data-level={activity.level}
										x={wi * (blockSize + blockMargin)}
										y={labelHeight + di * (blockSize + blockMargin)}
										width={blockSize}
										height={blockSize}
										rx={2}
										ry={2}
										tabIndex={activity.date === activeFocusDate ? 0 : -1}
										role="gridcell"
										aria-colindex={wi + 1}
										aria-label={text.cell(activity)}
										style={{ animationDelay: `${delay}ms` }}
										onMouseEnter={(e) => showTip(activity, e.currentTarget)}
										onMouseLeave={() => setTooltip(null)}
										onFocus={(e) => {
											setFocusedDate(activity.date);
											showTip(activity, e.currentTarget);
										}}
										onBlur={() => setTooltip(null)}
										onClick={() => {
											setFocusedDate(activity.date);
											onSelect?.(activity);
										}}
										onKeyDown={(e) => {
											if (e.key === "Enter" || e.key === " ") {
												e.preventDefault();
												onSelect?.(activity);
											} else if (e.key === "Escape") {
												setTooltip(null);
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
										}}
									/>
								);
							})}
						</g>
					))}
				</svg>
			</div>

			{tooltip && (
				<div
					className="valar-contribution-graph-cg-tooltip"
					role="tooltip"
					style={{ left: tooltip.x, top: tooltip.y }}
				>
					<strong>{text.count(tooltip.activity.count)}</strong>{" "}
					<span className="valar-contribution-graph-muted">{text.date(tooltip.activity.date)}</span>
				</div>
			)}

			<div className="valar-contribution-graph-cg-footer">
				<span>{text.total(totalCount, year)}</span>
				<div className="valar-contribution-graph-cg-legend" aria-label={text.legend}>
					<span>{text.less}</span>
					{[0, 1, 2, 3, 4].map((level) => (
						<svg key={level} width={blockSize} height={blockSize} aria-hidden="true">
							<rect
								className="valar-contribution-graph-cg-cell"
								data-level={level}
								width={blockSize}
								height={blockSize}
								rx={2}
								ry={2}
								style={{ animation: "none", cursor: "default" }}
							/>
						</svg>
					))}
					<span>{text.more}</span>
				</div>
			</div>
		</div>
	);
}
export type { ContributionActivity } from "./contribution-graph-model.ts";
