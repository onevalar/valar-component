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
export type WheelPickerOption = { value: string; label: string; disabled?: boolean };
export type WheelPickerProps = {
	label: string;
	options: readonly WheelPickerOption[];
	value?: string;
	name?: string;
	disabled?: boolean;
	onValueCommit?: (value: string) => void;
};

export function selected(options: WheelPickerProps["options"], value?: string) {
	const index = options.findIndex((o) => !o.disabled && o.value === value);
	return index < 0 ? options.findIndex((o) => !o.disabled) : index;
}

export const wheelClass =
	"h-[calc(var(--spacing)*40+2px)] snap-y snap-mandatory rounded-md border border-input py-16 text-sm tabular-nums outline-none focus-visible:border-ring aria-disabled:opacity-50 aria-disabled:overflow-hidden overflow-y-auto [scrollbar-width:none]";
export const rowClass =
	"h-8 truncate px-3 text-center leading-8 text-muted-foreground aria-disabled:opacity-40 aria-selected:bg-accent aria-selected:text-accent-foreground aria-selected:font-medium [&:not([aria-disabled=true])]:snap-center [&:not([aria-disabled=true])]:cursor-pointer";

// Let the browser handle momentum, reversal, snapping and scroll chaining.
export function mountWheel(
	node: HTMLElement,
	index: number,
	initialIndex: number,
	disabled: boolean,
	commit: (index: number) => void
) {
	if (index < 0) return;
	const rows = Array.from(node.children) as HTMLElement[];
	const height = rows[0].getBoundingClientRect().height;
	if (!height) return;
	const enabled = rows
		.map((row, i) => (row.getAttribute("aria-disabled") === "true" ? -1 : i))
		.filter((i) => i >= 0);
	// The first and last enabled centers must also be physical scroll limits.
	const first = enabled[0],
		last = enabled[enabled.length - 1];
	rows.forEach((row, i) => (row.hidden = i < first - 2 || i > last + 2));
	node.style.paddingTop = `${Math.max(0, 2 - first) * height}px`;
	node.style.paddingBottom = `${Math.max(0, 2 - (rows.length - 1 - last)) * height}px`;
	function reset() {
		rows.forEach((row) => (row.hidden = false));
		node.style.removeProperty("padding-top");
		node.style.removeProperty("padding-bottom");
	}
	node.scrollTop = (index - first) * height;
	if (disabled) return reset;
	const group = new AbortController();
	const { signal } = group;
	let timer: number | undefined;
	let current = index;
	function choose(next: number) {
		node.scrollTop = (next - first) * height;
		if (current === next) return;
		current = next;
		commit(next);
	}
	function settle() {
		const at = node.scrollTop / height + first;
		choose(enabled.reduce((a, b) => (Math.abs(a - at) <= Math.abs(b - at) ? a : b)));
	}
	node.closest("form")?.addEventListener(
		"reset",
		(event) => {
			setTimeout(() => {
				if (!event.defaultPrevented && !signal.aborted) choose(initialIndex);
			});
		},
		{ signal }
	);
	if ("onscrollend" in window) node.addEventListener("scrollend", settle, { signal });
	else
		node.addEventListener(
			"scroll",
			() => {
				clearTimeout(timer);
				timer = window.setTimeout(settle, 180);
			},
			{ signal }
		);
	node.addEventListener(
		"click",
		(e) => {
			const i = rows.indexOf(e.target as HTMLElement);
			if (enabled.includes(i)) choose(i);
		},
		{ signal }
	);
	node.addEventListener(
		"keydown",
		(e) => {
			const i = enabled.indexOf(current);
			const keys: Record<string, number> = {
				Home: 0,
				End: enabled.length - 1,
				ArrowUp: i - 1,
				ArrowDown: i + 1,
				PageUp: i - 5,
				PageDown: i + 5,
			};
			if (!Object.hasOwn(keys, e.key)) return;
			e.preventDefault();
			choose(enabled[Math.max(0, Math.min(enabled.length - 1, keys[e.key]))]);
		},
		{ signal }
	);
	return () => {
		group.abort();
		clearTimeout(timer);
		reset();
	};
}
