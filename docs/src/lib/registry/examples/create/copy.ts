import { getLocale } from "$lib/i18n/index.js";

/** Copy for docs-only theme editor scenarios; registry components stay locale-independent. */
export function previewCopy(english: string, chinese: string) {
	return getLocale() === "zh" ? chinese : english;
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Charts keep stable English data keys and translate only the rendered ticks. */
export function monthTick(month: string, narrow = false) {
	const short = month.slice(0, 3);
	const index = months.indexOf(short);
	return index < 0 ? month : previewCopy(narrow ? short[0] : short, `${index + 1}月`);
}
