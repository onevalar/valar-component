/*
MIT License

Copyright (c) 2024-2026 Edwin Vakayil

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
export type ContributionActivity = {
	date: string;
	count: number;
	level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionWeek = Array<ContributionActivity | undefined>;

export type ContributionMonthLabel = {
	weekIndex: number;
	label: string;
};

const MONTH_NAMES = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

function pad2(n: number): string {
	return n < 10 ? `0${n}` : String(n);
}

function formatDateUTC(d: Date): string {
	return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

function parseDateUTC(iso: string): Date {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

export function graphLabels(locale?: string) {
	const zh = locale?.toLowerCase().startsWith("zh");
	const count = (n: number) => (zh ? `${n} 次提交` : `${n} commit${n === 1 ? "" : "s"}`);
	const date = (iso: string) => {
		const d = parseDateUTC(iso);
		return zh
			? `· ${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日`
			: `on ${d.getUTCDate()} ${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
	};
	return {
		count,
		date,
		cell: (a: ContributionActivity) => `${count(a.count)} ${date(a.date)}`,
		month: (label: string) => (zh ? `${MONTH_NAMES.indexOf(label) + 1}月` : label),
		total: (n: number, year: string) =>
			zh ? `${year} 年共 ${n} 次贡献` : `${n} ${n === 1 ? "activity" : "activities"} in ${year}`,
		name: zh ? "贡献热力图" : "Contribution graph",
		empty: zh ? "暂无贡献" : "No contributions",
		hint: zh ? "这段时间内没有活动记录。" : "No activity records in this range.",
		legend: zh ? "贡献次数图例" : "Activity intensity legend",
		less: zh ? "少" : "Less",
		more: zh ? "多" : "More",
	};
}

export function revealJitter(weekIndex: number, dayIndex: number): number {
	return Math.round(((((weekIndex * 7 + dayIndex) * 137) % 97) / 97) * 110);
}

export function buildContributionGrid(
	data: ContributionActivity[],
	weekStart = 0
): {
	weeks: ContributionWeek[];
	weekdays: number[];
	monthLabels: ContributionMonthLabel[];
	totalCount: number;
	year: string;
} {
	data = data.filter(
		(a) =>
			/^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$/.test(a.date) &&
			Number.isFinite(Date.parse(a.date)) &&
			new Date(a.date).toISOString().slice(0, 10) === a.date
	);
	if (data.length === 0) {
		return { weeks: [], weekdays: [], monthLabels: [], totalCount: 0, year: "" };
	}

	const sorted = [...data].sort((a, b) => a.date.localeCompare(b.date));
	const byDate = new Map(sorted.map((item) => [item.date, item]));
	const first = parseDateUTC(sorted[0].date);
	const last = parseDateUTC(sorted[sorted.length - 1].date);

	const filled: ContributionActivity[] = [];
	for (let t = first.getTime(); t <= last.getTime(); t += 86400000) {
		const iso = formatDateUTC(new Date(t));
		filled.push(byDate.get(iso) ?? { date: iso, count: 0, level: 0 });
	}

	const firstDow = first.getUTCDay();
	const padCount = (firstDow - weekStart + 7) % 7;
	const padded: Array<ContributionActivity | undefined> = [
		...new Array<undefined>(padCount).fill(undefined),
		...filled,
	];

	const weeks: ContributionWeek[] = [];
	for (let i = 0; i < padded.length; i += 7) {
		weeks.push(padded.slice(i, i + 7));
	}

	const rawMonths: ContributionMonthLabel[] = [];
	for (let wi = 0; wi < weeks.length; wi++) {
		const firstAct = weeks[wi].find((a) => a !== undefined);
		if (!firstAct) continue;
		const label = MONTH_NAMES[parseDateUTC(firstAct.date).getUTCMonth()];
		const prev = rawMonths[rawMonths.length - 1];
		if (!prev || prev.label !== label) {
			rawMonths.push({ weekIndex: wi, label });
		}
	}

	const monthLabels = rawMonths.filter(({ weekIndex }, index, arr) => {
		const minWeeks = 3;
		if (index === 0) return arr[1] ? arr[1].weekIndex - weekIndex >= minWeeks : true;
		if (index === arr.length - 1) return weeks.length - weekIndex >= minWeeks;
		return true;
	});

	const totalCount = filled.reduce((sum, a) => sum + a.count, 0);
	const year = [...new Set([first.getUTCFullYear(), last.getUTCFullYear()])].join("–");

	const weekdays = [0, 1, 2, 3, 4, 5, 6].filter((day) => weeks.some((week) => week[day]));
	return { weeks, weekdays, monthLabels, totalCount, year };
}

export const styles = `
.valar-contribution-graph-muted {
	color: var(--muted-foreground);
	font-size: 12px;
}

.valar-contribution-graph-empty {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 4px;
	min-height: 150px;
	padding: 20px 14px;
	text-align: center;
	border-radius: var(--radius);
	border: 1px dashed var(--border);
	background: color-mix(in oklab, var(--muted) 40%, transparent);
}

.valar-contribution-graph-empty-compact {
	min-height: 110px;
	padding: 14px 12px;
}

.valar-contribution-graph-empty-title {
	margin: 0;
	font-size: 13px;
	font-weight: 500;
	color: var(--foreground);
}

.valar-contribution-graph-empty-desc {
	margin: 0;
	font-size: 12px;
	color: var(--muted-foreground);
}
.valar-contribution-graph-cg-shell {
	position: relative;
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.valar-contribution-graph-cg-scroll {
	width: 100%;
	overflow-x: auto;
	overflow-y: hidden;
	padding: 4px 2px;
}

.valar-contribution-graph-cg-svg {
	display: block;
	overflow: visible;
}

.valar-contribution-graph-cg-month {
	fill: var(--muted-foreground);
	font-size: 11px;
}

.valar-contribution-graph-cg-cell {
	transform-box: fill-box;
	transform-origin: center;
	cursor: pointer;
	transition: transform 150ms ease;
	animation: valar-contribution-graph-cg-pop 380ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.valar-contribution-graph-cg-cell:hover,
.valar-contribution-graph-cg-cell:focus-visible {
	transform: scale(1.2);
}

.valar-contribution-graph-cg-cell[data-level="0"] {
	fill: var(--muted);
	stroke: var(--border);
	stroke-width: 0.6;
	animation-name: valar-contribution-graph-cg-fade;
}

.valar-contribution-graph-cg-cell[data-level="1"] {
	fill: color-mix(in oklab, var(--chart-2) 60%, var(--muted));
}

.valar-contribution-graph-cg-cell[data-level="2"] {
	fill: color-mix(in oklab, var(--chart-1) 52%, var(--muted));
}

.valar-contribution-graph-cg-cell[data-level="3"] {
	fill: color-mix(in oklab, var(--chart-1) 80%, var(--background));
}

.valar-contribution-graph-cg-cell[data-level="4"] {
	fill: var(--chart-1);
}

@keyframes valar-contribution-graph-cg-fade {
	from {
		opacity: 0;
	}
	to {
		opacity: 1;
	}
}

@keyframes valar-contribution-graph-cg-pop {
	0% {
		opacity: 0;
		transform: scale(0.45);
	}
	70% {
		opacity: 1;
		transform: scale(1.1);
	}
	100% {
		opacity: 1;
		transform: scale(1);
	}
}

.valar-contribution-graph-cg-tooltip,
.valar-contribution-graph-cg-footer > span {
	direction: ltr;
}

.valar-contribution-graph-cg-tooltip {
	position: fixed;
	z-index: 50;
	pointer-events: none;
	transform: translate(-50%, calc(-100% - 8px));
	padding: 4px 8px;
	border-radius: calc(var(--radius) * 0.8);
	border: 1px solid var(--border);
	background: var(--popover);
	color: var(--popover-foreground);
	font-size: 11px;
	white-space: nowrap;
	box-shadow: 0 6px 18px -10px color-mix(in oklab, var(--foreground) 25%, transparent);
	transition: left 120ms ease, top 120ms ease, opacity 120ms ease;
}

.valar-contribution-graph-cg-footer {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	flex-wrap: wrap;
	font-size: 11px;
	color: var(--muted-foreground);
}

.valar-contribution-graph-cg-legend {
	display: inline-flex;
	align-items: center;
	gap: 3px;
}
.valar-contribution-graph-cg-cell:focus-visible {
	outline: 2px solid var(--ring);
	outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
	.valar-contribution-graph-cg-tooltip,
	.valar-contribution-graph-cg-cell[data-level] {
		animation: none;
		transition: none;
	}
}
`;
