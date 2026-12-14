export const commands = ["bold", "italic", "underline"] as const;
export type Command = (typeof commands)[number];
export const labels = ["加粗", "斜体", "下划线"];
export type ToolbarProps = {
	text: string;
	disabled: boolean;
	onCommand: (command: Command) => void;
};

export function watchSelection(
	editor: HTMLElement,
	bar: HTMLElement,
	pressed: (active: Command[]) => void,
	done: (command: Command) => void,
) {
	const group = new AbortController();
	const { signal } = group;
	const buttons = [...bar.querySelectorAll("button")];
	let range: Range | undefined;
	function hide() {
		range = undefined;
		bar.hidden = true;
	}
	function update() {
		const s = window.getSelection();
		if (!bar.contains(document.activeElement)) {
			if (
				!editor.contains(document.activeElement) ||
				!s?.rangeCount ||
				s.isCollapsed ||
				!editor.contains(s.getRangeAt(0).commonAncestorContainer)
			)
				return hide();
			range = s.getRangeAt(0).cloneRange();
			pressed(commands.filter((c) => document.queryCommandState(c)));
		}
		if (!range) return;
		const rect = range.getBoundingClientRect();
		const box = editor.getBoundingClientRect();
		if (rect.bottom < box.top || rect.top > box.bottom) {
			bar.hidden = true;
			return;
		}
		bar.hidden = false;
		const left = Math.max(
			8,
			Math.min(innerWidth - bar.offsetWidth - 8, rect.left + (rect.width - bar.offsetWidth) / 2),
		);
		const top = rect.top - bar.offsetHeight - 8;
		bar.style.left = `${left}px`;
		bar.style.top = `${top >= 8 ? top : Math.min(innerHeight - bar.offsetHeight - 8, rect.bottom + 8)}px`;
	}
	function restore() {
		if (!range) return;
		editor.focus({ preventScroll: true });
		const s = window.getSelection()!;
		s.removeAllRanges();
		s.addRange(range);
	}
	function run(c: Command) {
		if (!range) return;
		restore();
		if (document.execCommand(c)) done(c);
		update();
	}
	document.addEventListener("selectionchange", update, { signal });
	document.addEventListener("focusin", update, { signal });
	editor.addEventListener(
		"paste",
		(e) => {
			e.preventDefault();
			document.execCommand("insertText", false, e.clipboardData?.getData("text/plain") ?? "");
		},
		{ signal },
	);
	editor.addEventListener("drop", (e) => e.preventDefault(), { signal });
	window.addEventListener("resize", update, { signal });
	document.addEventListener("scroll", update, { signal, capture: true });
	document.addEventListener(
		"pointerdown",
		(e) => {
			if (!bar.contains(e.target as Node) && !editor.contains(e.target as Node)) hide();
		},
		{ signal },
	);
	bar.addEventListener("mousedown", (e) => e.preventDefault(), { signal });
	bar.addEventListener(
		"click",
		(e) => {
			const button = (e.target as Element).closest("button");
			if (button) run(commands[buttons.indexOf(button)]);
		},
		{ signal },
	);
	document.addEventListener(
		"keydown",
		(e) => {
			if (!range || e.isComposing) return;
			const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
			const shortcut = commands.find((c) => c[0] === e.key.toLowerCase());
			if (e.key === "Escape") {
				restore();
				window.getSelection()?.collapseToEnd();
				hide();
			} else if (shortcut && (e.ctrlKey || e.metaKey)) run(shortcut);
			else if (index < 0 && e.key === "Tab" && !e.shiftKey) buttons[0].focus();
			else if (index >= 0 && e.key === "Tab" && e.shiftKey) restore();
			else if (index >= 0 && ["Home", "End", "ArrowRight", "ArrowLeft"].includes(e.key)) {
				const delta = (e.key === "ArrowRight" ? 1 : -1) * (document.dir === "rtl" ? -1 : 1);
				buttons[
					e.key === "Home"
						? 0
						: e.key === "End"
							? buttons.length - 1
							: (index + buttons.length + delta) % buttons.length
				].focus();
			} else return;
			e.preventDefault();
		},
		{ signal },
	);
	window.addEventListener("blur", hide, { signal });
	return () => group.abort();
}
