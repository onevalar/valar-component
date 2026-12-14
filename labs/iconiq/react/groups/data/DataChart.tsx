import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@valar/react-ui/chart";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@valar/react-ui/empty";
import { useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
	CHART_SERIES,
	prefersReducedMotion,
	type ChartDatum,
	type ChartSeriesKey,
} from "../../../groups/data/data";

export type DataChartProps = {
	data: ChartDatum[];
	mode?: "bar" | "line";
	onSelect?: (datum: ChartDatum) => void;
	onToggleSeries?: (key: ChartSeriesKey, visible: boolean) => void;
};

const chartConfig: ChartConfig = {
	desktop: { label: "Desktop", color: "var(--chart-1)" },
	mobile: { label: "Mobile", color: "var(--chart-2)" },
};

export function DataChart({
	data,
	mode = "bar",
	onSelect,
	onToggleSeries,
}: DataChartProps) {
	const [hidden, setHidden] = useState<Set<ChartSeriesKey>>(() => new Set());
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	const visibleSeries = useMemo(
		() => CHART_SERIES.filter((s) => !hidden.has(s.key)),
		[hidden],
	);

	if (data.length === 0) {
		return (
			<Empty className="dg-empty" role="status">
				<EmptyHeader>
					<EmptyTitle className="dg-empty-title">No data available</EmptyTitle>
					<EmptyDescription className="dg-empty-desc">
						Try adjusting filters or adding data to render this chart.
					</EmptyDescription>
				</EmptyHeader>
			</Empty>
		);
	}

	const reduced = prefersReducedMotion();

	const toggleSeries = (key: ChartSeriesKey) => {
		setHidden((prev) => {
			const next = new Set(prev);
			const willBeVisible = next.has(key);
			if (willBeVisible) next.delete(key);
			else if (next.size < CHART_SERIES.length - 1) next.add(key);
			else return prev;
			onToggleSeries?.(key, willBeVisible);
			return next;
		});
	};

	const handleChartClick = (state: { activeLabel?: string | number }) => {
		if (!state?.activeLabel) return;
		const idx = data.findIndex((d) => d.month === String(state.activeLabel));
		if (idx !== -1) {
			setActiveIndex(idx);
			onSelect?.(data[idx]);
		}
	};

	const activeDatum = activeIndex !== null ? data[activeIndex] : null;

	return (
		<div className="dg-chart-wrap" onMouseLeave={() => setActiveIndex(null)}>
			<ChartContainer config={chartConfig} className="dg-chart-canvas">
				{mode === "bar" ? (
					<BarChart
						data={data}
						margin={{ top: 8, right: 8, left: -18, bottom: 2 }}
						onClick={handleChartClick}
					>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" hide />
						<YAxis tickLine={false} axisLine={false} />
						<ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
						{visibleSeries.map((s) => (
							<Bar
								key={s.key}
								dataKey={s.key}
								fill={`var(--color-${s.key})`}
								radius={4}
								isAnimationActive={!reduced}
							/>
						))}
					</BarChart>
				) : (
					<LineChart
						data={data}
						margin={{ top: 8, right: 8, left: -18, bottom: 2 }}
						onClick={handleChartClick}
					>
						<CartesianGrid vertical={false} />
						<XAxis dataKey="month" hide />
						<YAxis tickLine={false} axisLine={false} />
						<ChartTooltip content={<ChartTooltipContent indicator="line" />} />
						{visibleSeries.map((s) => (
							<Line
								key={s.key}
								dataKey={s.key}
								type="monotone"
								stroke={`var(--color-${s.key})`}
								strokeWidth={2}
								dot={{ r: 3 }}
								isAnimationActive={!reduced}
							/>
						))}
					</LineChart>
				)}
			</ChartContainer>

			{activeDatum && (
				<div className="dg-chart-tooltip" role="tooltip">
					<div className="dg-chart-tooltip-title">{activeDatum.month}</div>
					{visibleSeries.map((s) => (
						<div key={s.key} className="dg-chart-tooltip-row">
							<span className="dg-chart-tooltip-name">
								<span
									className={mode === "line" ? "dg-chart-swatch dg-chart-swatch-line" : "dg-chart-swatch"}
									style={{ backgroundColor: s.colorVar }}
								/>
								{s.label}
							</span>
							<span className="dg-chart-tooltip-val">{activeDatum[s.key].toLocaleString("en-US")}</span>
						</div>
					))}
				</div>
			)}

			<div className="dg-chart-cols" role="group" aria-label="Chart months">
				{data.map((d, i) => {
					const isActive = activeIndex === i;
					return (
						<button
							key={d.month}
							type="button"
							className="dg-chart-col"
							data-active={isActive ? "true" : "false"}
							aria-label={`${d.month}: Desktop ${d.desktop}, Mobile ${d.mobile}`}
							onMouseEnter={() => setActiveIndex(i)}
							onFocus={() => setActiveIndex(i)}
							onBlur={() => setActiveIndex((cur) => (cur === i ? null : cur))}
							onClick={() => {
								setActiveIndex(i);
								onSelect?.(d);
							}}
							onKeyDown={(e) => {
								if (e.key === "ArrowRight") {
									e.preventDefault();
									const next = Math.min(data.length - 1, i + 1);
									setActiveIndex(next);
									const el = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[next];
									el?.focus();
								} else if (e.key === "ArrowLeft") {
									e.preventDefault();
									const prev = Math.max(0, i - 1);
									setActiveIndex(prev);
									const el = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[prev];
									el?.focus();
								} else if (e.key === "Home") {
									e.preventDefault();
									setActiveIndex(0);
									e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[0]?.focus();
								} else if (e.key === "End") {
									e.preventDefault();
									const last = data.length - 1;
									setActiveIndex(last);
									e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".dg-chart-col")[last]?.focus();
								} else if (e.key === "Escape") {
									setActiveIndex(null);
								}
							}}
						>
							{d.month}
						</button>
					);
				})}
			</div>

			<div className="dg-chart-legend" role="group" aria-label="Chart series">
				{CHART_SERIES.map((s) => {
					const active = !hidden.has(s.key);
					return (
						<button
							key={s.key}
							type="button"
							className="dg-chart-legend-btn"
							aria-pressed={active}
							onClick={() => toggleSeries(s.key)}
						>
							<span className="dg-chart-swatch" style={{ backgroundColor: s.colorVar }} />
							{s.label}
						</button>
					);
				})}
			</div>
		</div>
	);
}
