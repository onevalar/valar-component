import type { Page } from "@playwright/test";

// Compare the exact color in this engine's CSSOM notation. WebKit may serialize
// a literal like lch(91.178 1.425 272) with a lightness of 91.178001.
export function cssColor(page: Page, literal: string) {
	return page.evaluate((value) => {
		const { style } = document.createElement("span");
		style.color = value;
		if (!style.color) throw new Error(`Invalid reference color: ${value}`);
		return style.color;
	}, literal);
}
