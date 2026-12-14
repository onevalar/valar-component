/* Iconiq adaptation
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
export type NumberDisplayProps = {
	value: number;
	rolling?: boolean;
	pad?: number;
	locale?: string;
	onComplete?: () => void;
};
export function format(value: number, pad?: number, locale?: string) {
	const n = Number.isFinite(value) ? Math.round(value) : 0;
	pad = Math.min(21, Math.max(1, Math.floor(pad || 1)));
	if (locale) return n.toLocaleString(locale, { minimumIntegerDigits: pad });
	return (n < 0 ? "-" : "") + String(Math.abs(n)).padStart(pad ?? 0, "0");
}

export function roll(
	node: HTMLElement,
	previous: string,
	next: string,
	complete: (() => void) | undefined,
	rolling = false
) {
	if (previous === next) return;
	const style = getComputedStyle(node);
	const token = style.getPropertyValue("--motion-duration-interaction").trim();
	const duration = parseFloat(token || "160ms") * (!token || token.endsWith("ms") ? 1 : 1000);
	const animations: Animation[] = [];
	const preference = window.matchMedia?.bind(window);
	const media = preference?.("(prefers-reduced-motion: reduce)");
	const reduced = () => media?.matches || document.documentElement.classList.contains("reduce");
	if (rolling && typeof node.animate === "function" && !reduced()) {
		const numeric = (text: string) => Number(text.replace(/[^0-9-]/g, ""));
		const up = numeric(next) > numeric(previous);
		Array.from(node.children).forEach((cell, i) => {
			const old = previous.at(i - next.length);
			if (!(cell instanceof HTMLElement) || old === next[i] || !/[0-9]/.test(next[i])) return;
			if (old && /[0-9]/.test(old)) cell.dataset.old = old;
			cell.style.setProperty("--outgoing", up ? "-100%" : "100%");
			animations.push(
				cell.animate([{ transform: `translateY(${up ? 100 : -100}%)` }, { transform: "none" }], {
					duration,
					easing: style.getPropertyValue("--motion-ease-enter").trim() || "ease-out",
				})
			);
		});
	}
	let cancelled = false;
	function settleIfReduced() {
		if (reduced()) animations.forEach((animation) => animation.finish());
	}
	if (animations.length) {
		media?.addEventListener("change", settleIfReduced);
		window.addEventListener("motionchange", settleIfReduced);
	}
	function clear() {
		media?.removeEventListener("change", settleIfReduced);
		window.removeEventListener("motionchange", settleIfReduced);
		node.querySelectorAll("[data-old]").forEach((cell) => cell.removeAttribute("data-old"));
	}
	Promise.allSettled(animations.map((a) => a.finished)).then(() => {
		if (cancelled) return;
		clear();
		complete?.();
	});
	return () => {
		cancelled = true;
		clear();
		animations.forEach((a) => a.cancel());
	};
}
