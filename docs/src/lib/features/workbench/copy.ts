import { getLocale } from "$lib/i18n/index.js";

/** Resolve copy at render or interaction time, never in a shared module initializer. */
export const workbenchChinese = () => getLocale() === "zh";

export function wb(zh: string, en: string): string {
	return workbenchChinese() ? zh : en;
}

export function numberControlLabels(label: string) {
	return {
		decrementLabel: wb(`减小${label}`, `Decrease ${label}`),
		incrementLabel: wb(`增大${label}`, `Increase ${label}`),
	};
}

const sizes: Record<string, string> = {
	特小: "Extra small",
	小: "Small",
	默认: "Default",
	大: "Large",
};
export const sizeLabel = (label: string) => wb(label, sizes[label] ?? label);
