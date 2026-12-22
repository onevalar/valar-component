import type { Settings } from "./fixtures.js";

export const folderPath =
	"M1.5 12.5V3A1.5 1.5 0 0 1 3 1.5h3L7.5 4H13a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 13 14H3a1.5 1.5 0 0 1-1.5-1.5Z";
export const actions = [
	{
		label: "New file",
		x: -54,
		y: -34,
		path: "M9 1.5H4A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V6zM9 1.5V6h4.5",
	},
	{
		label: "Add image",
		x: 0,
		y: -64,
		path: "M3.5 1.5h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM14.5 10.5 11 7l-7.5 7.5M6.75 5.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 1 1 2.5 0",
	},
	{ label: "New folder", x: 54, y: -34, path: folderPath },
];

export const move = { stretch: 0.6, trail: 0.35 };
export const bend = { vertical: 0.6, horizontal: 0.35 };

export function gooey({ theme, reduced, variant }: Settings, open: boolean) {
	const dark = theme === "dark";
	return {
		fill: dark ? "#202020" : "#fff",
		thumb: dark ? "#525252" : "#737373",
		shadow: dark
			? "0 0 0 1px rgba(255,255,255,.04) inset, 0 1px 0 0 rgba(255,255,255,.03) inset, 0 0 0 1px rgba(0,0,0,.06), 0 2px 6px 0 rgba(0,0,0,.05), 0 4px 42px 0 rgba(0,0,0,.24)"
			: "0 0 0 1px rgba(0,0,0,.08), 0 2px 6px 0 rgba(0,0,0,.06), 0 4px 42px 0 rgba(0,0,0,.08)",
		transition: reduced
			? { duration: 0 }
			: !open
				? { duration: 250, ease: "cubic-bezier(0.22, 1, 0.36, 1)" }
				: variant === 1
					? { duration: 550, ease: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
					: ("smooth" as const),
	};
}

// Both renderers leave the card's transform to the pointer; Liquid observes its bounds.
export function dragFolder(card: HTMLElement) {
	const controller = new AbortController();
	const { signal } = controller;
	let grabX = 0;
	let grabY = 0;
	card.addEventListener(
		"pointerdown",
		(event) => {
			if (!event.isPrimary || event.button !== 0) return;
			const rect = card.getBoundingClientRect();
			grabX = event.clientX - rect.left;
			grabY = event.clientY - rect.top;
			card.setPointerCapture(event.pointerId);
		},
		{ signal }
	);
	card.addEventListener(
		"pointermove",
		(event) => {
			if (!card.hasPointerCapture(event.pointerId) || !card.offsetParent) return;
			const bounds = card.offsetParent.getBoundingClientRect();
			const dx = (bounds.width - card.offsetWidth) / 2;
			const dy = (bounds.height - card.offsetHeight) / 2;
			const x = Math.max(-dx, Math.min(dx, event.clientX - grabX - bounds.left - dx));
			const y = Math.max(-dy, Math.min(dy, event.clientY - grabY - bounds.top - dy));
			card.dataset.dragging = "";
			card.style.translate = `${x}px ${y}px`;
		},
		{ signal }
	);
	card.addEventListener(
		"lostpointercapture",
		() => {
			delete card.dataset.dragging;
			card.style.translate = "";
		},
		{ signal }
	);
	return () => controller.abort();
}
