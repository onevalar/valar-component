import { isComposing } from "../../keyboard";
import { trapFocusKeydown } from "../overlays/data";
import type { CommandItemData } from "./data";

export function paletteShortcut(
	e: KeyboardEvent,
	input: HTMLInputElement | null | undefined,
	setOpen: (next: boolean) => void
) {
	if (isComposing(e)) return;
	if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
		e.preventDefault();
		setOpen(!input);
	} else if (input && e.key === "Escape") {
		e.preventDefault();
		setOpen(false);
	} else if (input && e.key === "Tab") {
		trapFocusKeydown(e, input.closest('[role="dialog"]'));
	}
}

export function firstEnabledIndex(items: CommandItemData[]): number {
	return items.findIndex((item) => !item.disabled);
}

export function commandKey(
	e: KeyboardEvent,
	items: CommandItemData[],
	current: number,
	listId: string,
	run: (item: CommandItemData) => void
) {
	if (isComposing(e)) return current;
	if (e.key === "Enter") {
		e.preventDefault();
		if (current >= 0 && items[current] && !items[current].disabled) run(items[current]);
		return current;
	}
	if (!["Home", "End", "ArrowUp", "ArrowDown"].includes(e.key)) return current;
	e.preventDefault();
	if (items.length === 0) return -1;
	const step = e.key === "ArrowUp" || e.key === "End" ? -1 : 1;
	let next =
		e.key === "End"
			? 0
			: e.key === "Home"
				? -1
				: current < 0
					? step > 0
						? -1
						: 0
					: current;
	for (let i = 0; i < items.length; i++) {
		next = (next + step + items.length) % items.length;
		if (items[next].disabled) continue;
		document.getElementById(`${listId}-opt-${next}`)?.scrollIntoView({ block: "nearest" });
		return next;
	}
	return -1;
}
