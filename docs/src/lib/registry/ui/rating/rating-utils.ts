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
export function ratingKey(
	event: Pick<KeyboardEvent, "key" | "shiftKey" | "metaKey"> & {
		currentTarget: EventTarget | null;
	},
	star: number,
	max: number
) {
	const jump = event.shiftKey || event.metaKey;
	if (event.key === "Backspace" || event.key === "Delete" || event.key === "0") {
		return 0;
	}
	if (/^[1-9]$/.test(event.key)) {
		const num = Number(event.key);
		if (num >= 1 && num <= max) return num;
	}
	switch (event.key) {
		case "Home":
			return 1;
		case "End":
			return max;
		case "ArrowUp":
			return Math.min(max, star + 1);
		case "ArrowDown":
			return Math.max(1, star - 1);
		case "ArrowLeft":
		case "ArrowRight":
			return (event.key === "ArrowRight") !==
				(getComputedStyle(event.currentTarget as Element).direction === "rtl")
				? jump
					? max
					: Math.min(max, star + 1)
				: jump
					? 1
					: Math.max(1, star - 1);
	}
}
export function score(value: number, max: number) {
	return Number.isFinite(value) ? Math.min(max, Math.max(0, Math.round(value))) : 0;
}
export function watchReset(button: HTMLButtonElement | null, reset: () => void) {
	const form = button?.form;
	function listener(event: Event) {
		// Native reset can run microtasks before later listeners cancel the event.
		setTimeout(() => {
			if (!event.defaultPrevented && button?.isConnected) reset();
		});
	}
	form?.addEventListener("reset", listener);
	return () => form?.removeEventListener("reset", listener);
}
