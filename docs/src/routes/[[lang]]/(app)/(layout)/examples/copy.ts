import { getLocale, localeTags } from "$lib/i18n/index.js";

export function copy(english: string, chinese: string): string {
	return getLocale() === "zh" ? chinese : english;
}

export function dateLabel(date: Date, options: Intl.DateTimeFormatOptions) {
	return date.toLocaleDateString(localeTags[getLocale()], { ...options, timeZone: "UTC" });
}

export function numberLabel(value: number, options?: Intl.NumberFormatOptions) {
	return new Intl.NumberFormat(localeTags[getLocale()], options).format(value);
}

export function selectedRows(selected: number, total: number) {
	return copy(
		`${selected} of ${total} row(s) selected.`,
		`已选择 ${selected} 行，共 ${total} 行。`
	);
}

export function pageLabel(current: number, total: number) {
	return copy(`Page ${current} of ${total}`, `第 ${current} 页，共 ${total} 页`);
}
