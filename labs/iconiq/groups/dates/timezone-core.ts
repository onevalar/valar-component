export interface TimeLabelCell {
	char: string;
	key: string;
	kind: "digit" | "colon" | "space" | "glyph";
}

export type TimezoneFormat = "12h" | "24h";
export type TimezoneZoneName = "abbreviation" | "offset";
export type TimezoneAriaLive = boolean | "polite" | "assertive" | "off";

const MANUAL_ZONE_ALIASES: Record<string, string> = {
	sf: "America/Los_Angeles",
	"san francisco": "America/Los_Angeles",
	"san fransisco": "America/Los_Angeles",
	"san fransico": "America/Los_Angeles",
	"los angeles": "America/Los_Angeles",
	la: "America/Los_Angeles",
	seattle: "America/Los_Angeles",
	portland: "America/Los_Angeles",
	vancouver: "America/Vancouver",
	denver: "America/Denver",
	chicago: "America/Chicago",
	austin: "America/Chicago",
	dallas: "America/Chicago",
	houston: "America/Chicago",
	miami: "America/New_York",
	atlanta: "America/New_York",
	boston: "America/New_York",
	"new york": "America/New_York",
	nyc: "America/New_York",
	toronto: "America/Toronto",
	london: "Europe/London",
	uk: "Europe/London",
	paris: "Europe/Paris",
	berlin: "Europe/Berlin",
	amsterdam: "Europe/Amsterdam",
	madrid: "Europe/Madrid",
	rome: "Europe/Rome",
	dubai: "Asia/Dubai",
	uae: "Asia/Dubai",
	mumbai: "Asia/Kolkata",
	delhi: "Asia/Kolkata",
	bangalore: "Asia/Kolkata",
	india: "Asia/Kolkata",
	singapore: "Asia/Singapore",
	"hong kong": "Asia/Hong_Kong",
	shanghai: "Asia/Shanghai",
	beijing: "Asia/Shanghai",
	tokyo: "Asia/Tokyo",
	seoul: "Asia/Seoul",
	sydney: "Australia/Sydney",
	melbourne: "Australia/Melbourne",
	auckland: "Pacific/Auckland",
	utc: "UTC",
	gmt: "UTC",
};

const FALLBACK_TIMEZONES = [
	"UTC",
	"Etc/UTC",
	"Etc/GMT",
	"America/Los_Angeles",
	"America/New_York",
	"America/Chicago",
	"America/Denver",
	"Europe/London",
	"Europe/Paris",
	"Europe/Berlin",
	"Asia/Tokyo",
	"Asia/Shanghai",
	"Asia/Dubai",
	"Asia/Kolkata",
	"Asia/Singapore",
	"Australia/Sydney",
	"Pacific/Auckland",
] as const;

const ABBREVIATION_FALLBACK: Record<string, readonly [string, string?]> = {
	"Africa/Cairo": ["EET"],
	"America/Anchorage": ["AKST", "AKDT"],
	"America/Argentina/Buenos_Aires": ["ART"],
	"America/Bogota": ["COT"],
	"America/Chicago": ["CST", "CDT"],
	"America/Denver": ["MST", "MDT"],
	"America/Detroit": ["EST", "EDT"],
	"America/Edmonton": ["MST", "MDT"],
	"America/Halifax": ["AST", "ADT"],
	"America/Lima": ["PET"],
	"America/Los_Angeles": ["PST", "PDT"],
	"America/Mexico_City": ["CST", "CDT"],
	"America/New_York": ["EST", "EDT"],
	"America/Phoenix": ["MST"],
	"America/Santiago": ["CLT", "CLST"],
	"America/Sao_Paulo": ["BRT", "BRST"],
	"America/St_Johns": ["NST", "NDT"],
	"America/Toronto": ["EST", "EDT"],
	"America/Vancouver": ["PST", "PDT"],
	"America/Winnipeg": ["CST", "CDT"],
	"Asia/Bangkok": ["ICT"],
	"Asia/Dhaka": ["BST"],
	"Asia/Dubai": ["GST"],
	"Asia/Hong_Kong": ["HKT"],
	"Asia/Jakarta": ["WIB"],
	"Asia/Karachi": ["PKT"],
	"Asia/Kolkata": ["IST"],
	"Asia/Manila": ["PST"],
	"Asia/Seoul": ["KST"],
	"Asia/Shanghai": ["CST"],
	"Asia/Singapore": ["SGT"],
	"Asia/Taipei": ["CST"],
	"Asia/Tokyo": ["JST"],
	"Atlantic/Reykjavik": ["GMT"],
	"Australia/Brisbane": ["AEST"],
	"Australia/Melbourne": ["AEST", "AEDT"],
	"Australia/Perth": ["AWST"],
	"Australia/Sydney": ["AEST", "AEDT"],
	"Etc/GMT": ["GMT"],
	"Etc/UTC": ["UTC"],
	"Europe/Amsterdam": ["CET", "CEST"],
	"Europe/Berlin": ["CET", "CEST"],
	"Europe/Istanbul": ["TRT"],
	"Europe/London": ["GMT", "BST"],
	"Europe/Madrid": ["CET", "CEST"],
	"Europe/Moscow": ["MSK"],
	"Europe/Paris": ["CET", "CEST"],
	"Europe/Rome": ["CET", "CEST"],
	"Europe/Warsaw": ["CET", "CEST"],
	"Europe/Zurich": ["CET", "CEST"],
	"Pacific/Auckland": ["NZST", "NZDT"],
	"Pacific/Fiji": ["FJT", "FJST"],
	"Pacific/Honolulu": ["HST"],
	UTC: ["UTC"],
};

const DEFAULT_LOCALE = "en-US";
const LATIN_NUMBERING_SYSTEM = "latn";
const DIGIT_PATTERN = /\d/;
const COLON_PATTERN = /[:.]/;
const LETTER_ABBREV = /^[A-Z]{2,5}$/;
const GMT_OFFSET_PATTERN = /GMT([+-])(\d{1,2})(?::(\d{2}))?/;

type TimezoneIndex = {
	lookup: Record<string, string>;
	zones: readonly string[];
	zoneSet: ReadonlySet<string>;
};

let timezoneIndex: TimezoneIndex | null = null;

function normalizeZoneKey(zone: string): string {
	return zone
		.trim()
		.toLowerCase()
		.replace(/[._-]+/g, " ")
		.replace(/\s+/g, " ");
}

function getAllTimezones(): string[] {
	if (typeof Intl !== "undefined" && typeof Intl.supportedValuesOf === "function") {
		try {
			return Intl.supportedValuesOf("timeZone");
		} catch {
			return [...FALLBACK_TIMEZONES];
		}
	}
	return [...FALLBACK_TIMEZONES];
}

function getTimezoneIndex(): TimezoneIndex {
	if (!timezoneIndex) {
		const zones = getAllTimezones();
		const lookup: Record<string, string> = { ...MANUAL_ZONE_ALIASES };
		const cityToZones = new Map<string, string[]>();
		for (const zone of zones) {
			const zoneKey = normalizeZoneKey(zone);
			if (!lookup[zoneKey]) lookup[zoneKey] = zone;
			const segments = zone.split("/");
			const citySlug = segments[segments.length - 1] ?? zone;
			const cityKey = normalizeZoneKey(citySlug.replace(/_/g, " "));
			if (cityKey) {
				const matches = cityToZones.get(cityKey) ?? [];
				matches.push(zone);
				cityToZones.set(cityKey, matches);
			}
			if (segments.length >= 2) {
				const regionCityKey = normalizeZoneKey(`${segments[0]} ${citySlug.replace(/_/g, " ")}`);
				if (!lookup[regionCityKey]) lookup[regionCityKey] = zone;
			}
		}
		for (const [cityKey, matches] of cityToZones) {
			if (!lookup[cityKey] && matches[0]) lookup[cityKey] = matches[0];
		}
		timezoneIndex = { zones, zoneSet: new Set(zones), lookup };
	}
	return timezoneIndex;
}

function isValidTimeZone(timeZone: string): boolean {
	try {
		new Intl.DateTimeFormat(DEFAULT_LOCALE, {
			timeZone,
			numberingSystem: LATIN_NUMBERING_SYSTEM,
		}).format(new Date());
		return true;
	} catch {
		return false;
	}
}

export function resetTimezoneIndexForTests(): void {
	timezoneIndex = null;
}

export function getWorldTimezones(): string[] {
	return [...getTimezoneIndex().zones].sort((left, right) => left.localeCompare(right));
}

export function resolveTimezone(zone: string): string | null {
	const trimmed = zone.trim();
	if (!trimmed) return null;
	const { lookup, zoneSet } = getTimezoneIndex();
	if (zoneSet.has(trimmed)) return trimmed;
	const normalized = normalizeZoneKey(trimmed);
	if (lookup[normalized]) return lookup[normalized];
	if (isValidTimeZone(trimmed)) return trimmed;
	return null;
}

export function shouldDigitRollUp(previous: string, next: string): boolean {
	const prev = Number(previous);
	const curr = Number(next);
	if (!(Number.isFinite(prev) && Number.isFinite(curr))) return true;
	if (curr > prev) return true;
	if (curr < prev) return prev === 9 && curr === 0;
	return true;
}

export function resolveTimezoneAriaLive(
	ariaLive: TimezoneAriaLive | undefined,
	live: boolean,
): "polite" | "assertive" | undefined {
	if (ariaLive === false || ariaLive === "off") return undefined;
	if (ariaLive === "assertive") return "assertive";
	if (ariaLive === true || ariaLive === "polite") return "polite";
	return live ? undefined : "polite";
}

export function buildTimeLabelCells(label: string): TimeLabelCell[] {
	const chars = label.split("");
	const digitIndexFromRight = new Map<number, number>();
	let digitCount = 0;
	for (let i = chars.length - 1; i >= 0; i--) {
		if (DIGIT_PATTERN.test(chars[i])) {
			digitIndexFromRight.set(i, digitCount++);
		}
	}
	let colonCount = 0;
	return chars.map((char, index) => {
		if (DIGIT_PATTERN.test(char)) {
			return { char, key: `digit-${digitIndexFromRight.get(index) ?? index}`, kind: "digit" };
		}
		if (COLON_PATTERN.test(char)) {
			return { char, key: `colon-${colonCount++}`, kind: "colon" };
		}
		if (char === " ") {
			return { char, key: `space-${index}`, kind: "space" };
		}
		return { char, key: `glyph-${index}`, kind: "glyph" };
	});
}

function parseOffsetMinutes(date: Date, timeZone: string): number {
	try {
		const part =
			new Intl.DateTimeFormat("en-US", {
				numberingSystem: LATIN_NUMBERING_SYSTEM,
				timeZone,
				timeZoneName: "longOffset",
			})
				.formatToParts(date)
				.find((s) => s.type === "timeZoneName")?.value ?? "";
		const match = part.match(GMT_OFFSET_PATTERN);
		if (!match) return 0;
		const sign = match[1] === "-" ? -1 : 1;
		return sign * (Number(match[2]) * 60 + Number(match[3] ?? 0));
	} catch {
		return 0;
	}
}

function isDaylightSaving(date: Date, timeZone: string): boolean {
	const year = date.getUTCFullYear();
	const winter = parseOffsetMinutes(new Date(Date.UTC(year, 0, 15, 12)), timeZone);
	const summer = parseOffsetMinutes(new Date(Date.UTC(year, 6, 15, 12)), timeZone);
	if (winter === summer) return false;
	return parseOffsetMinutes(date, timeZone) === Math.max(winter, summer);
}

function readTimeZoneNamePart(
	date: Date,
	timeZone: string,
	locale: string,
	timeZoneName: Intl.DateTimeFormatOptions["timeZoneName"],
): string | undefined {
	try {
		return new Intl.DateTimeFormat(locale, {
			numberingSystem: LATIN_NUMBERING_SYSTEM,
			timeZone,
			timeZoneName,
			hour: "numeric",
		})
			.formatToParts(date)
			.find((p) => p.type === "timeZoneName")?.value;
	} catch {
		return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
			numberingSystem: LATIN_NUMBERING_SYSTEM,
			timeZone,
			timeZoneName,
			hour: "numeric",
		})
			.formatToParts(date)
			.find((p) => p.type === "timeZoneName")?.value;
	}
}

export function getTimezoneAbbreviation(date: Date, timeZone: string, locale = DEFAULT_LOCALE): string {
	const intlShort = readTimeZoneNamePart(date, timeZone, locale, "short");
	if (intlShort && LETTER_ABBREV.test(intlShort)) return intlShort;
	const entry = ABBREVIATION_FALLBACK[timeZone];
	if (entry) {
		const [standard, daylight] = entry;
		if (daylight && isDaylightSaving(date, timeZone)) return daylight;
		return standard;
	}
	if (intlShort) return intlShort;
	return readTimeZoneNamePart(date, timeZone, locale, "shortOffset") ?? "";
}

export function formatTimezoneTime(opts: {
	date: Date;
	locale?: string;
	timeZone: string;
	format: TimezoneFormat;
	showZoneLabel: boolean;
	zoneName: TimezoneZoneName;
	live: boolean;
}): string {
	const locale = opts.locale?.trim() || DEFAULT_LOCALE;
	const fmtOptions: Intl.DateTimeFormatOptions = {
		numberingSystem: LATIN_NUMBERING_SYSTEM,
		timeZone: opts.timeZone,
		hour: "numeric",
		minute: "2-digit",
		second: opts.live ? "2-digit" : undefined,
		hour12: opts.format === "12h",
	};
	let label: string;
	try {
		label = new Intl.DateTimeFormat(locale, fmtOptions).format(opts.date);
	} catch {
		label = new Intl.DateTimeFormat(DEFAULT_LOCALE, fmtOptions).format(opts.date);
	}
	if (!opts.showZoneLabel) return label;
	const zoneLabel =
		opts.zoneName === "abbreviation"
			? getTimezoneAbbreviation(opts.date, opts.timeZone, locale)
			: readTimeZoneNamePart(opts.date, opts.timeZone, locale, "shortOffset") ?? "";
	return zoneLabel ? `${label} ${zoneLabel}` : label;
}

export function toTimezoneDateTime(date: Date, timeZone: string): string {
	try {
		const parts = new Intl.DateTimeFormat("en-CA", {
			numberingSystem: LATIN_NUMBERING_SYSTEM,
			timeZone,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hour12: false,
		}).formatToParts(date);
		const get = (type: Intl.DateTimeFormatPartTypes) =>
			parts.find((p) => p.type === type)?.value ?? "00";
		return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}:${get("second")}`;
	} catch {
		return date.toISOString();
	}
}

type ClockSubscriber = (now: Date) => void;
interface ClockChannel {
	intervalId?: number;
	timeoutId?: number;
	subscribers: Set<ClockSubscriber>;
}

const minuteChannel: ClockChannel = { subscribers: new Set() };
const liveChannel: ClockChannel = { subscribers: new Set() };
let documentHidden = false;
let visibilityAttached = false;

function notifyChannel(channel: ClockChannel) {
	const now = new Date();
	for (const sub of channel.subscribers) sub(now);
}

function stopChannel(channel: ClockChannel) {
	if (typeof window === "undefined") return;
	if (channel.timeoutId !== undefined) {
		window.clearTimeout(channel.timeoutId);
		channel.timeoutId = undefined;
	}
	if (channel.intervalId !== undefined) {
		window.clearInterval(channel.intervalId);
		channel.intervalId = undefined;
	}
}

function startChannel(channel: ClockChannel, live: boolean) {
	if (typeof window === "undefined" || documentHidden || channel.subscribers.size === 0) return;
	if (channel.intervalId !== undefined || channel.timeoutId !== undefined) return;
	const intervalMs = live ? 1000 : 60_000;
	const startInterval = () => {
		channel.intervalId = window.setInterval(() => notifyChannel(channel), intervalMs);
	};
	if (live) {
		startInterval();
		return;
	}
	const msUntilNextMinute = intervalMs - (Date.now() % intervalMs);
	channel.timeoutId = window.setTimeout(() => {
		channel.timeoutId = undefined;
		notifyChannel(channel);
		startInterval();
	}, msUntilNextMinute);
}

function ensureVisibility() {
	if (visibilityAttached || typeof document === "undefined") return;
	visibilityAttached = true;
	documentHidden = document.hidden;
	document.addEventListener("visibilitychange", () => {
		documentHidden = document.hidden;
		if (documentHidden) {
			stopChannel(liveChannel);
			stopChannel(minuteChannel);
			return;
		}
		notifyChannel(minuteChannel);
		notifyChannel(liveChannel);
		startChannel(liveChannel, true);
		startChannel(minuteChannel, false);
	});
}

export function subscribeClock(live: boolean, subscriber: ClockSubscriber): () => void {
	ensureVisibility();
	const channel = live ? liveChannel : minuteChannel;
	channel.subscribers.add(subscriber);
	subscriber(new Date());
	startChannel(channel, live);
	return () => {
		channel.subscribers.delete(subscriber);
		if (channel.subscribers.size === 0) stopChannel(channel);
	};
}
