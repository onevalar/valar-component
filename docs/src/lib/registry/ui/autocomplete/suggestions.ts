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
export type AutocompleteOption = { label: string; disabled?: boolean };
export type AutocompleteProps = {
	label: string;
	options: readonly AutocompleteOption[];
	name?: string;
	disabled?: boolean;
	value?: string;
	onValueChange?: (text: string) => void;
};
export const listClass =
	"absolute inset-x-0 top-full z-50 mt-1 max-h-40 overflow-auto rounded-md border bg-popover p-1 text-sm text-popover-foreground shadow-md";
export const optionClass =
	"cursor-pointer truncate rounded-sm px-2 py-1.5 aria-selected:bg-accent aria-selected:text-accent-foreground aria-disabled:cursor-default aria-disabled:opacity-50";
export function matches(options: AutocompleteProps["options"], text: string) {
	return options.filter((o) => o.label.toLowerCase().includes(text.trim().toLowerCase()));
}
export function watchReset(node: HTMLElement, reset: () => void) {
	const form = node.closest("form");
	function listener(event: Event) {
		setTimeout(() => {
			if (!event.defaultPrevented && node.isConnected) reset();
		});
	}
	form?.addEventListener("reset", listener);
	return () => form?.removeEventListener("reset", listener);
}
export function navigate(
	event: KeyboardEvent,
	composing: boolean,
	open: boolean,
	items: AutocompleteOption[],
	active: number,
	highlight: (i: number) => void,
	close: () => void,
	choose: (item: AutocompleteOption) => void
) {
	if (composing || event.isComposing || event.keyCode === 229) return;
	const { key } = event;
	if (key === "Escape" && open) {
		event.preventDefault();
		event.stopPropagation();
		close();
		return;
	}
	if (key === "Enter" && open && items[active] && !items[active].disabled) {
		event.preventDefault();
		choose(items[active]);
		return;
	}
	if (key !== "ArrowUp" && key !== "ArrowDown") return;
	event.preventDefault();
	const step = key === "ArrowUp" ? -1 : 1;
	let i = active < 0 && step < 0 ? items.length : active;
	do {
		i += step;
	} while (items[i]?.disabled);
	if (items[i]) highlight(i);
}
