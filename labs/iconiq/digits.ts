export type DigitsProps = {
	value: number;
	rolling?: boolean;
	pad?: number;
	locale?: string;
	onComplete: () => void;
};
export function format(value: number, pad?: number, locale?: string) {
	const n = Number.isFinite(value) ? Math.round(value) : 0;
	if (locale) return n.toLocaleString(locale, { minimumIntegerDigits: pad });
	return (n < 0 ? "-" : "") + String(Math.abs(n)).padStart(pad ?? 0, "0");
}

export function roll(
	node: HTMLElement,
	previous: string,
	next: string,
	complete: () => void,
	rolling = false
) {
	if (previous === next) return;
	const style = getComputedStyle(node);
	const token = style.getPropertyValue("--motion-duration-interaction").trim();
	const duration = parseFloat(token) * (token.endsWith("ms") ? 1 : 1000);
	const animations: Animation[] = [];
	const preference = matchMedia("(prefers-reduced-motion: reduce)");
	const reduced = () => preference.matches || document.documentElement.classList.contains("reduce");
	if (rolling && !reduced()) {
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
					easing: style.getPropertyValue("--motion-ease-enter"),
				})
			);
		});
	}
	let cancelled = false;
	function settleIfReduced() {
		if (reduced()) animations.forEach((animation) => animation.finish());
	}
	if (animations.length) {
		preference.addEventListener("change", settleIfReduced);
		window.addEventListener("motionchange", settleIfReduced);
	}
	function clear() {
		preference.removeEventListener("change", settleIfReduced);
		window.removeEventListener("motionchange", settleIfReduced);
		node.querySelectorAll("[data-old]").forEach((cell) => cell.removeAttribute("data-old"));
	}
	Promise.allSettled(animations.map((a) => a.finished)).then(() => {
		if (cancelled) return;
		clear();
		complete();
	});
	return () => {
		cancelled = true;
		clear();
		animations.forEach((a) => a.cancel());
	};
}
