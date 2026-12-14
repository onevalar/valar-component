import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/react-ui/empty";
import { useEffect, useMemo, useRef, useState } from "react";
import {
	buildContributionGrid,
	formatActivityDate,
	formatCommitLabel,
	revealJitter,
	type ContributionActivity,
} from "../../../groups/data/data";

export type ContributionGraphProps = {
	data: ContributionActivity[];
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
	blockSize = 12,
	blockMargin = 4,
	hideMonthLabels = false,
	onSelect,
}: ContributionGraphProps) {
	const scrollRef = useRef<HTMLDivElement>(null);
	const [tooltip, setTooltip] = useState<TooltipState | null>(null);
	const [focusedDate, setFocusedDate] = useState<string | null>(null);

	const { weeks, monthLabels, totalCount, year } = useMemo(
		() => buildContributionGrid(data, 0),
		[data],
	);

	const defaultFocusDate = useMemo(() => {
		const lastWeek = weeks[weeks.length - 1];
		return lastWeek?.find((a) => a !== undefined)?.date ?? null;
	}, [weeks]);

	const activeFocusDate = focusedDate ?? defaultFocusDate;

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

	if (data.length === 0) {
		return (
			<Empty className="dg-empty" role="status">
				<EmptyHeader>
					<EmptyTitle className="dg-empty-title">No contributions</EmptyTitle>
					<EmptyDescription className="dg-empty-desc">
						No activity records in this range.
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
		const clampedX = Math.max(72, Math.min(window.innerWidth - 72, rect.left + rect.width / 2));
		setTooltip({ activity, x: clampedX, y: Math.max(36, rect.top) });
	};

	const moveFocus = (nextW: number, nextD: number) => {
		const el = scrollRef.current?.querySelector<SVGRectElement>(
			`rect[data-pos="${nextW}-${nextD}"]`,
		);
		if (el) {
			const date = el.getAttribute("data-date");
			if (date) setFocusedDate(date);
			el.focus();
		}
	};

	return (
		<div className="dg-cg-shell">
			<div className="dg-cg-scroll" ref={scrollRef} onScroll={() => setTooltip(null)}>
				<svg
					className="dg-cg-svg"
					width={width}
					height={height}
					viewBox={`0 0 ${width} ${height}`}
					role="grid"
					aria-label="Contribution graph"
				>
					{!hideMonthLabels && (
						<g>
							{monthLabels.map((m) => (
								<text
									key={m.weekIndex}
									className="dg-cg-month"
									x={m.weekIndex * (blockSize + blockMargin)}
									y={11}
								>
									{m.label}
								</text>
							))}
						</g>
					)}
					{weeks.map((week, wi) =>
						week.map((activity, di) => {
							if (!activity) return null;
							const delay =
								activity.level === 0
									? 0
									: 160 + (activity.level - 1) * 110 + revealJitter(wi, di);
							return (
								<rect
									key={activity.date}
									className="dg-cg-cell"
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
									aria-label={`${formatCommitLabel(activity.count)} on ${formatActivityDate(activity.date)}`}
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
											moveFocus(wi, 0);
										} else if (e.key === "End") {
											e.preventDefault();
											moveFocus(wi, 6);
										}
									}}
								/>
							);
						}),
					)}
				</svg>
			</div>

			{tooltip && (
				<div
					className="dg-cg-tooltip"
					role="tooltip"
					style={{ left: tooltip.x, top: tooltip.y }}
				>
					<strong>{formatCommitLabel(tooltip.activity.count)}</strong>{" "}
					<span className="dg-muted">on {formatActivityDate(tooltip.activity.date)}</span>
				</div>
			)}

			<div className="dg-cg-footer">
				<span>
					{totalCount} activities in {year}
				</span>
				<div className="dg-cg-legend" aria-label="Activity intensity legend">
					<span>Less</span>
					{[0, 1, 2, 3, 4].map((level) => (
						<svg key={level} width={blockSize} height={blockSize} aria-hidden="true">
							<rect
								className="dg-cg-cell"
								data-level={level}
								width={blockSize}
								height={blockSize}
								rx={2}
								ry={2}
								style={{ animation: "none", cursor: "default" }}
							/>
						</svg>
					))}
					<span>More</span>
				</div>
			</div>
		</div>
	);
}
