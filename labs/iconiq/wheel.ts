export type Option = { value: string; label: string; disabled: boolean };
type Notify = (value: string, option: Pick<Option, "value" | "label">) => void;
export type WheelProps = {
	options: Option[];
	initial: number;
	disabled: boolean;
	onChange: Notify;
	onValueCommit: Notify;
};
export function wheel(
	node: HTMLElement,
	options: Option[],
	start: number,
	change: (index: number) => void,
	notify: Notify,
	commit: Notify
) {
	const group = new AbortController();
	const { signal } = group;
	const preference = matchMedia("(prefers-reduced-motion: reduce)");
	const reduced = () => preference.matches || document.documentElement.classList.contains("reduce");
	const cells = node.querySelectorAll<HTMLElement>("[role=option]");
	const row = cells[0].offsetHeight;
	const step = Math.PI / (node.clientHeight / row + 2);
	const radius = row / step;
	const last = options.length - 1;
	const clamp = (n: number) => Math.max(0, Math.min(n, last));
	let position = start,
		active = start,
		saved = start;
	let frame = 0,
		timer = 0;
	let drag:
		| {
				id: number;
				y: number;
				from: number;
				index: number;
				moved: boolean;
				time: number;
				speed: number;
		  }
		| undefined;

	// Position is continuous in rows. Only the selected value is quantized.
	function paint(at: number) {
		position = at;
		cells.forEach((cell, i) => {
			const distance = i - at;
			const angle = distance * step;
			const visible = Math.abs(angle) < Math.PI / 2;
			cell.style.visibility = visible ? "visible" : "hidden";
			if (!visible) return;
			cell.style.transform = `translateY(${radius * Math.sin(angle)}px) rotateX(${-angle}rad)`;
			cell.style.opacity = String(Math.cos(angle) ** 1.4);
			cell.style.setProperty("--emphasis", `${Math.max(0, 1 - Math.abs(distance)) * 100}%`);
		});
	}
	paint(start);
	if (node.getAttribute("aria-disabled") === "true") return;
	function stop() {
		cancelAnimationFrame(frame);
		clearTimeout(timer);
	}
	function select(index: number) {
		if (index === active || options[index].disabled) return;
		active = index;
		change(active);
		const { value, label } = options[active];
		notify(value, { value, label });
	}
	function finish() {
		paint(active);
		if (saved === active) return;
		saved = active;
		const { value, label } = options[active];
		commit(value, { value, label });
	}
	function snap(target: number, speed = 0, direction = Math.sign(target - active)) {
		stop();
		let index = clamp(Math.round(target));
		while (direction && options[index]?.disabled) index += direction;
		if (!options[index]) {
			index = clamp(index);
			while (options[index]?.disabled) index -= direction;
		}
		if (options[index]) select(index);
		if (reduced() || position === active) return finish();
		// Damped return from the exact interruption point, with release velocity in rows/s.
		const offset = position - active;
		const startTime = performance.now();
		const velocity = Math.max(-24, Math.min(speed, 24));
		function tick(now: number) {
			const t = Math.max(0, (now - startTime) / 1000);
			const d =
				Math.exp(-14 * t) *
				(offset * Math.cos(8 * t) + ((velocity + 14 * offset) * Math.sin(8 * t)) / 8);
			if (t >= 0.55 || (t > 0.32 && Math.abs(d) * row < 0.12)) return finish();
			paint(active + d);
			frame = requestAnimationFrame(tick);
		}
		frame = requestAnimationFrame(tick);
	}
	function settleIfReduced() {
		if (reduced() && !drag) {
			stop();
			finish();
		}
	}
	preference.addEventListener("change", settleIfReduced, { signal });
	window.addEventListener("motionchange", settleIfReduced, { signal });
	node.addEventListener(
		"keydown",
		(e) => {
			const keys: Record<string, number> = {
				ArrowDown: active + 1,
				ArrowUp: active - 1,
				PageDown: active + 5,
				PageUp: active - 5,
				Home: 0,
				End: last,
			};
			if (!Object.hasOwn(keys, e.key) || drag) return;
			e.preventDefault();
			snap(keys[e.key]);
		},
		{ signal }
	);
	node.addEventListener(
		"wheel",
		(e) => {
			if (!e.deltaY || e.ctrlKey || drag) return;
			e.preventDefault();
			stop();
			const delta = e.deltaY * (e.deltaMode === 1 ? 0.5 : e.deltaMode === 2 ? 5 : 1 / 80);
			const at = clamp(position + delta);
			select(Math.round(at));
			paint(at);
			timer = window.setTimeout(() => snap(at, 0, Math.sign(delta)), 130);
		},
		{ signal, passive: false }
	);
	node.addEventListener(
		"pointerdown",
		(e) => {
			if (e.button !== 0 || drag) return;
			stop();
			node.setPointerCapture(e.pointerId);
			drag = {
				id: e.pointerId,
				y: e.clientY,
				from: position,
				index: active,
				moved: false,
				time: e.timeStamp,
				speed: 0,
			};
		},
		{ signal }
	);
	node.addEventListener(
		"pointermove",
		(e) => {
			if (!drag || drag.id !== e.pointerId) return;
			const pixels = drag.y - e.clientY;
			if (Math.abs(pixels) > 3) drag.moved = true;
			if (!drag.moved) return;
			const raw = drag.from + pixels / row;
			const at = clamp(raw) + Math.tanh((raw - clamp(raw)) / 3);
			drag.speed = ((at - position) * 1000) / Math.max(8, e.timeStamp - drag.time);
			drag.time = e.timeStamp;
			select(Math.round(clamp(at)));
			paint(reduced() ? clamp(at) : at);
		},
		{ signal }
	);
	function end(e: PointerEvent) {
		if (!drag || drag.id !== e.pointerId) return;
		const gesture = drag;
		drag = undefined;
		if (e.type !== "pointerup") return snap(gesture.index);
		if (!gesture.moved) {
			const y = e.clientY - node.getBoundingClientRect().top - node.clientHeight / 2;
			const index = Math.round(position + Math.asin(Math.max(-1, Math.min(1, y / radius))) / step);
			return snap(options[index] && !options[index].disabled ? index : active);
		}
		const speed = reduced() || e.timeStamp - gesture.time > 65 ? 0 : gesture.speed;
		snap(position + speed * 0.2, speed);
	}
	for (const event of ["pointerup", "pointercancel", "lostpointercapture"] as const)
		node.addEventListener(event, end, { signal });
	return () => {
		group.abort();
		stop();
	};
}
