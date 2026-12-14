import { addDays, getDateKey, startOfDay, startOfMonth } from "./calendar-core";

const params =
	typeof location !== "undefined" ? new URLSearchParams(location.search) : new URLSearchParams();

export const datesCase = params.get("case") || "default";

export const DEMO_TODAY = startOfDay(new Date());
export const DEMO_MONTH = startOfMonth(DEMO_TODAY);

export function isWeekend(date: Date): boolean {
	const day = date.getDay();
	return day === 0 || day === 6;
}

export function isDemoEventDay(date: Date): boolean {
	const d = date.getDate();
	return d === 5 || d === 14 || d === 22;
}

export const DEMO_RANGE = {
	from: DEMO_TODAY,
	to: addDays(DEMO_TODAY, 4),
};

export interface TimezonePreset {
	zone: string;
	label: string;
}

export const TIMEZONE_PRESETS: readonly TimezonePreset[] = [
	{ zone: "sf", label: "SF" },
	{ zone: "nyc", label: "NYC" },
	{ zone: "london", label: "London" },
	{ zone: "tokyo", label: "Tokyo" },
	{ zone: "Asia/Shanghai", label: "Shanghai" },
];

export const INVALID_TIMEZONE = "Mars/Olympus";

export function formatRangeLog(range: { from?: Date; to?: Date }): string {
	const from = range.from ? getDateKey(range.from) : "";
	const to = range.to ? getDateKey(range.to) : "";
	return to ? `${from}..${to}` : from || "empty";
}
