import {
	createAuraEngine,
	EDGE_AURA_DEFAULTS,
	type AuraEngine,
	type EdgeAuraOptions,
	type EdgeAuraPaletteStops,
} from "./engine.js";
import { keyCodeToPosition } from "./keyboard-map.js";
import { EDGE_AURA_PALETTES, type EdgeAuraPaletteName } from "./palettes.js";

export type EdgeAuraState = "idle" | "typing";
export type EdgeAuraMode = "container" | "viewport";

export interface EdgeAuraHandle {
	kindle(x: number, y: number): void;
}

export interface EdgeAuraConfig {
	mode: EdgeAuraMode;
	state: EdgeAuraState;
	palette: EdgeAuraPaletteName | EdgeAuraPaletteStops;
	active: boolean;
	quiescentFps: number | false;
	savedAt: number;
	eventPrefix: string;
	kindleOrigin: { x: number; y: number } | null;
	options?: EdgeAuraOptions;
}

export interface AuraController {
	update(next: EdgeAuraConfig): void;
	kindle(x: number, y: number): void;
	destroy(): void;
}

const DEFAULT_QUIESCENT_FPS = 20;
const MIN_QUIESCENT_FPS = 5;
const QUIESCE_AFTER_MS = 5000;

export function resolvePaletteStops(
	palette: EdgeAuraPaletteName | EdgeAuraPaletteStops
): EdgeAuraPaletteStops {
	return typeof palette === "string"
		? (EDGE_AURA_PALETTES[palette] ?? EDGE_AURA_PALETTES.valar)
		: palette;
}

function resolveQuiescentFps(v: number | false): number | false {
	if (v === false) return false;
	return Number.isFinite(v) ? Math.max(MIN_QUIESCENT_FPS, v) : DEFAULT_QUIESCENT_FPS;
}

// Engine updates are partial. A replaced options prop can also remove keys, so restore
// omitted values instead of carrying them over from an earlier preview or preset.
function changedOptions(
	previous: EdgeAuraOptions = {},
	next: EdgeAuraOptions = {}
): EdgeAuraOptions {
	const update: EdgeAuraOptions = {};
	for (const group of ["geometry", "palette", "motion", "input"] as const) {
		const before: Record<string, unknown> = { ...previous[group] };
		const after: Record<string, unknown> = { ...next[group] };
		const defaults: Record<string, unknown> = EDGE_AURA_DEFAULTS[group];
		const patch: Record<string, unknown> = {};
		for (const key of Object.keys({ ...before, ...after })) {
			// Palette stops belong to the dedicated palette prop.
			if (key === "stops" || Object.is(before[key], after[key])) continue;
			if (group === "motion" && key === "highlight") {
				patch[key] = after[key];
			} else if (group === "palette" && (key === "normalizeTarget" || key === "coreWhiten")) {
				// Removing an explicit value must restore both the light AND dark defaults.
				patch[key] = after[key];
			} else if (Object.hasOwn(defaults, key)) {
				patch[key] = after[key] ?? defaults[key];
			}
		}
		if (Object.keys(patch).length) update[group] = patch;
	}
	return update;
}

export function mountAuraController(
	canvas: HTMLCanvasElement,
	initial: EdgeAuraConfig
): AuraController {
	let engine: AuraEngine | null = null;
	let destroyed = false;
	let rafId = 0;
	let lastTs = 0;
	let lastRenderTs = 0;
	let lastActivityTs = performance.now();
	let cfg: EdgeAuraConfig = { ...initial };
	let prevSavedAt = initial.savedAt;
	let prevPalette = initial.palette;

	const reducedMotionQuery =
		typeof window !== "undefined" && typeof window.matchMedia === "function"
			? window.matchMedia("(prefers-reduced-motion: reduce)")
			: null;
	let reducedMotion = reducedMotionQuery?.matches ?? false;

	const stops = resolvePaletteStops(initial.palette);
	const mergedOptions: EdgeAuraOptions = {
		...initial.options,
		bounds: initial.mode,
		palette: {
			...initial.options?.palette,
			stops,
		},
	};

	try {
		engine = createAuraEngine(canvas, mergedOptions);
	} catch {
		engine = null;
	}

	function wake() {
		lastActivityTs = performance.now();
	}

	function stopLoop() {
		if (rafId) {
			cancelAnimationFrame(rafId);
			rafId = 0;
		}
		lastTs = 0;
	}

	function shouldRun(): boolean {
		if (destroyed || !engine || reducedMotion || !cfg.active) return false;
		if (typeof document !== "undefined" && document.hidden) return false;
		return true;
	}

	function tick(now: number) {
		rafId = 0;
		if (!shouldRun() || !engine) return;
		const dt = lastTs ? Math.min(100, Math.max(0, now - lastTs)) : 16.67;
		lastTs = now;

		const qFps = resolveQuiescentFps(cfg.quiescentFps);
		const isQuiescent =
			qFps !== false && cfg.state !== "typing" && now - lastActivityTs > QUIESCE_AFTER_MS;

		if (isQuiescent && lastRenderTs > 0 && now - lastRenderTs < 1000 / qFps) {
			rafId = requestAnimationFrame(tick);
			return;
		}

		engine.step(dt);
		engine.render();
		lastRenderTs = now;
		rafId = requestAnimationFrame(tick);
	}

	function startLoop() {
		if (!shouldRun() || rafId) return;
		lastTs = 0;
		rafId = requestAnimationFrame(tick);
	}

	function drawStatic() {
		if (!engine || destroyed) return;
		engine.renderStatic();
	}

	if (engine) {
		engine.setTyping(initial.state === "typing");
		if (reducedMotion) {
			drawStatic();
		} else {
			if (initial.kindleOrigin) {
				engine.kindle(initial.kindleOrigin.x, initial.kindleOrigin.y);
				wake();
			}
			engine.render();
			startLoop();
		}
	}

	const onResize = () => {
		if (!engine || destroyed) return;
		wake();
		engine.resize();
		if (reducedMotion) drawStatic();
		else engine.render();
	};

	const onVisibility = () => {
		if (document.hidden) {
			stopLoop();
		} else if (shouldRun()) {
			wake();
			startLoop();
		}
	};

	const onReducedMotionChange = (event: MediaQueryListEvent) => {
		reducedMotion = event.matches;
		if (!engine) return;
		if (reducedMotion) {
			stopLoop();
			drawStatic();
		} else {
			wake();
			startLoop();
		}
	};

	const onTap = (event: Event) => {
		if (!engine || destroyed || reducedMotion) return;
		const detail = (event as CustomEvent<{ x?: number; y?: number }>).detail;
		if (detail && typeof detail.x === "number" && typeof detail.y === "number") {
			wake();
			engine.tap({ x: detail.x, y: detail.y });
		}
	};

	const onKey = (event: Event) => {
		if (!engine || destroyed || reducedMotion) return;
		const detail = (event as CustomEvent<{ code?: string; x?: number }>).detail;
		if (detail && typeof detail.x === "number") {
			wake();
			engine.key(detail.x);
		} else if (detail && typeof detail.code === "string") {
			const pos = keyCodeToPosition(detail.code);
			if (pos) {
				wake();
				engine.key(pos.x);
			}
		}
	};

	const onSavedPulse = () => {
		if (!engine || destroyed || reducedMotion || cfg.state === "typing") return;
		wake();
		engine.pulse();
	};

	let boundPrefix = initial.eventPrefix;
	function bindEvents(prefix: string) {
		window.addEventListener(`${prefix}:tap`, onTap);
		window.addEventListener(`${prefix}:key`, onKey);
		window.addEventListener(`${prefix}:saved-pulse`, onSavedPulse);
	}
	function unbindEvents(prefix: string) {
		window.removeEventListener(`${prefix}:tap`, onTap);
		window.removeEventListener(`${prefix}:key`, onKey);
		window.removeEventListener(`${prefix}:saved-pulse`, onSavedPulse);
	}

	window.addEventListener("resize", onResize);
	document.addEventListener("visibilitychange", onVisibility);
	reducedMotionQuery?.addEventListener?.("change", onReducedMotionChange);
	bindEvents(boundPrefix);

	let resizeObserver: ResizeObserver | null = null;
	if (initial.mode === "container" && typeof ResizeObserver !== "undefined") {
		resizeObserver = new ResizeObserver(() => onResize());
		resizeObserver.observe(canvas.parentElement ?? canvas);
	}

	return {
		update(next: EdgeAuraConfig) {
			if (destroyed || !engine) {
				cfg = { ...next };
				return;
			}

			if (next.eventPrefix !== boundPrefix) {
				unbindEvents(boundPrefix);
				boundPrefix = next.eventPrefix;
				bindEvents(boundPrefix);
			}

			if (next.state !== cfg.state) {
				engine.setTyping(next.state === "typing");
				wake();
			}

			if (next.options !== cfg.options) {
				const patch = changedOptions(cfg.options, next.options);
				if (Object.keys(patch).length) {
					engine.updateOptions(patch);
					wake();
					if (reducedMotion) drawStatic();
					else if (!next.active) engine.render();
				}
			}

			if (next.palette !== prevPalette) {
				prevPalette = next.palette;
				engine.setPalette(resolvePaletteStops(next.palette), {
					crossfadeMs: next.active && !reducedMotion ? 350 : 0,
				});
				wake();
				if (!next.active || reducedMotion || document.hidden) {
					if (reducedMotion) drawStatic();
					else engine.render();
				}
			}

			if (next.savedAt !== prevSavedAt) {
				prevSavedAt = next.savedAt;
				if (next.savedAt !== 0 && next.state !== "typing" && !reducedMotion) {
					engine.pulse();
					wake();
				}
			}

			cfg = { ...next };
			if (shouldRun()) {
				startLoop();
			} else {
				stopLoop();
			}
		},
		kindle(x: number, y: number) {
			if (destroyed || !engine || reducedMotion) return;
			wake();
			engine.kindle(x, y);
			if (shouldRun()) startLoop();
		},
		destroy() {
			if (destroyed) return;
			destroyed = true;
			stopLoop();
			resizeObserver?.disconnect();
			window.removeEventListener("resize", onResize);
			document.removeEventListener("visibilitychange", onVisibility);
			reducedMotionQuery?.removeEventListener?.("change", onReducedMotionChange);
			unbindEvents(boundPrefix);
			engine?.destroy();
			engine = null;
		},
	};
}
