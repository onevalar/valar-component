import { isComposing } from "../../keyboard";

export type AIInputMenuKind = "plus" | "agent" | "settings";
export type MenuFocusEdge = "first" | "last" | "checked";

const MENU_ITEM_SELECTOR =
	'button:not(:disabled), [role="menuitem"]:not([aria-disabled="true"]), [role="menuitemradio"]:not([aria-disabled="true"]), [role="switch"]:not([aria-disabled="true"])';

export function getMenuItems(menu: HTMLElement | null | undefined): HTMLElement[] {
	if (!menu) return [];
	return Array.from(menu.querySelectorAll<HTMLElement>(MENU_ITEM_SELECTOR)).filter(
		(el) => !el.hasAttribute("disabled") && el.getAttribute("aria-disabled") !== "true",
	);
}

export function focusMenuEntry(
	menu: HTMLElement | null | undefined,
	edge: MenuFocusEdge = "first",
): HTMLElement | null {
	const items = getMenuItems(menu);
	if (items.length === 0) return null;
	let target: HTMLElement;
	if (edge === "last") {
		target = items[items.length - 1];
	} else if (edge === "checked") {
		target = items.find((el) => el.getAttribute("aria-checked") === "true") ?? items[0];
	} else {
		target = items[0];
	}
	target.focus();
	return target;
}

export function focusSubmenuTrigger(
	menu: HTMLElement | null | undefined,
	key: string,
): HTMLElement | null {
	if (!menu) return null;
	const trigger = Array.from(menu.querySelectorAll<HTMLElement>("[data-submenu-trigger]")).find(
		(el) => el.getAttribute("data-submenu-trigger") === key,
	);
	if (trigger) {
		trigger.focus();
		return trigger;
	}
	return focusMenuEntry(menu, "first");
}

export function focusInlineSubmenuEntry(menu: HTMLElement | null | undefined): HTMLElement | null {
	if (!menu) return null;
	const sub = menu.querySelector<HTMLElement>(".vchat-ai-inline-sub");
	return focusMenuEntry(sub, "checked");
}

export function handleTriggerKeyDown(
	e: KeyboardEvent,
	isOpen: boolean,
	openWithEdge: (edge: "first" | "last") => void,
): boolean {
	if (isComposing(e)) return false;
	if (!isOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
		e.preventDefault();
		openWithEdge(e.key === "ArrowUp" ? "last" : "first");
		return true;
	}
	return false;
}

export interface MenuKeyCallbacks {
	onEscape: () => void;
	onTab: () => void;
	onOpenSubmenu?: (key: string) => void;
	onCloseSubmenu?: () => boolean;
}

export function handleMenuKeyDown(
	e: KeyboardEvent,
	menu: HTMLElement | null | undefined,
	callbacks: MenuKeyCallbacks,
): boolean {
	if (isComposing(e)) return false;
	if (e.key === "Escape") {
		e.preventDefault();
		e.stopPropagation();
		callbacks.onEscape();
		return true;
	}
	if (e.key === "Tab") {
		callbacks.onTab();
		return true;
	}
	const items = getMenuItems(menu);
	if (items.length === 0) return false;
	const active = document.activeElement as HTMLElement | null;
	const currentIndex = active ? items.indexOf(active) : -1;

	if (e.key === "ArrowDown") {
		e.preventDefault();
		const next = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
		items[next].focus();
		return true;
	}
	if (e.key === "ArrowUp") {
		e.preventDefault();
		const prev = currentIndex < 0 ? items.length - 1 : (currentIndex - 1 + items.length) % items.length;
		items[prev].focus();
		return true;
	}
	if (e.key === "Home") {
		e.preventDefault();
		items[0].focus();
		return true;
	}
	if (e.key === "End") {
		e.preventDefault();
		items[items.length - 1].focus();
		return true;
	}
	if (e.key === "ArrowRight" && active) {
		const subKey = active.getAttribute("data-submenu-trigger");
		if (subKey && callbacks.onOpenSubmenu) {
			e.preventDefault();
			callbacks.onOpenSubmenu(subKey);
			return true;
		}
	}
	if (e.key === "ArrowLeft" && callbacks.onCloseSubmenu) {
		if (callbacks.onCloseSubmenu()) {
			e.preventDefault();
			return true;
		}
	}
	return false;
}
