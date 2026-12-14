export function getCase(): string {
	if (typeof location === "undefined") return "default";
	return new URLSearchParams(location.search).get("case") || "default";
}

export function prefersReducedMotion(): boolean {
	if (typeof window === "undefined" || typeof document === "undefined") return false;
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function isCoarsePointer(): boolean {
	if (typeof window === "undefined") return false;
	return window.matchMedia("(pointer: coarse)").matches;
}

/* -------------------------------------------------------------------------- */
/* 1. Dia Text                                                                */
/* -------------------------------------------------------------------------- */

export const DIA_DEFAULT_COLORS = [
	"var(--indigo)",
	"var(--pink)",
	"var(--orange)",
	"var(--teal)",
	"var(--blue)",
];

export const DIA_BAND_HALF = 17;
export const DIA_SWEEP_START = -DIA_BAND_HALF;
export const DIA_SWEEP_END = 100 + DIA_BAND_HALF;

export const DIA_SINGLE_TEXT = "Design systems in motion";
export const DIA_MULTI_TEXTS = ["Crafted clarity", "Native precision", "Zero friction"];

export function diaSweepEase(t: number): number {
	const c = Math.min(1, Math.max(0, t));
	return c < 0.5 ? 4 * c ** 3 : 1 - (-2 * c + 2) ** 3 / 2;
}

export function buildDiaGradient(pos: number, colors: readonly string[], textColor: string): string {
	const bandStart = pos - DIA_BAND_HALF;
	const bandEnd = pos + DIA_BAND_HALF;

	if (bandStart >= 100) {
		return `linear-gradient(90deg, ${textColor}, ${textColor})`;
	}

	const count = colors.length;
	const parts: string[] = [];

	if (bandStart > 0) {
		parts.push(`${textColor} 0%`, `${textColor} ${bandStart.toFixed(2)}%`);
	}

	colors.forEach((color, index) => {
		const pct = count === 1 ? pos : bandStart + (index / (count - 1)) * DIA_BAND_HALF * 2;
		parts.push(`${color} ${pct.toFixed(2)}%`);
	});

	if (bandEnd < 100) {
		parts.push(`transparent ${bandEnd.toFixed(2)}%`, "transparent 100%");
	}

	return `linear-gradient(90deg, ${parts.join(", ")})`;
}

export function runDiaSweep(options: {
	durationSec: number;
	delaySec: number;
	reduced: boolean;
	onFrame: (pos: number) => void;
	onComplete?: () => void;
}): () => void {
	if (options.reduced || options.durationSec <= 0) {
		options.onFrame(DIA_SWEEP_END);
		options.onComplete?.();
		return () => {};
	}

	let raf = 0;
	let delayTimer: ReturnType<typeof setTimeout> | undefined;
	let cancelled = false;

	options.onFrame(DIA_SWEEP_START);

	const startSweep = () => {
		if (cancelled) return;
		const start = performance.now();
		const durationMs = options.durationSec * 1000;
		const step = (now: number) => {
			if (cancelled) return;
			const t = Math.min(1, (now - start) / durationMs);
			const pos = DIA_SWEEP_START + (DIA_SWEEP_END - DIA_SWEEP_START) * diaSweepEase(t);
			options.onFrame(pos);
			if (t < 1) {
				raf = requestAnimationFrame(step);
			} else {
				options.onComplete?.();
			}
		};
		raf = requestAnimationFrame(step);
	};

	if (options.delaySec > 0) {
		delayTimer = setTimeout(startSweep, options.delaySec * 1000);
	} else {
		startSweep();
	}

	return () => {
		cancelled = true;
		if (delayTimer !== undefined) clearTimeout(delayTimer);
		if (raf) cancelAnimationFrame(raf);
	};
}

/* -------------------------------------------------------------------------- */
/* 2. Morph Texts                                                             */
/* -------------------------------------------------------------------------- */

export const MORPH_WORDS = ["Precision", "Velocity", "Clarity", "Harmony"];
export const MORPH_SUBTEXT = "VALAR DESIGN LABS";
export const MORPH_DURATION_MS = 900;

export function findLongest(items: readonly string[]): string {
	return items.reduce((longest, item) => (item.length > longest.length ? item : longest), items[0] ?? "");
}

/* -------------------------------------------------------------------------- */
/* 3. Reveal Text                                                             */
/* -------------------------------------------------------------------------- */

export type RevealSplitMode = "word" | "char";

export interface RevealUnit {
	lineIndex: number;
	unit: string;
	key: string;
	delaySec: number;
	spaceAfter: boolean;
}

export const REVEAL_SINGLE_LINE = "Calm interfaces stay sharp under pressure";
export const REVEAL_MULTI_LINES = ["Calm interfaces", "stay sharp under pressure"];

export function buildRevealUnits(
	text: string | readonly string[],
	split: RevealSplitMode,
	delay = 0,
	stagger = 0.09,
): { lines: string[]; unitsByLine: RevealUnit[][]; accessibleText: string } {
	const lines = (Array.isArray(text) ? text : [text]).filter((l): l is string => Boolean(l && l.length));
	const accessibleText = lines.join(" ");
	const unitsByLine: RevealUnit[][] = [];
	let idx = 0;

	lines.forEach((line, lineIndex) => {
		const tokens = split === "char" ? Array.from(line) : line.split(/\s+/).filter(Boolean);
		const row: RevealUnit[] = tokens.map((token, tokenIndex) => {
			const item: RevealUnit = {
				lineIndex,
				unit: token,
				key: `${lineIndex}-${tokenIndex}-${token}`,
				delaySec: Number((delay + idx * stagger).toFixed(4)),
				spaceAfter: split === "word" && tokenIndex < tokens.length - 1,
			};
			idx += 1;
			return item;
		});
		unitsByLine.push(row);
	});

	return { lines, unitsByLine, accessibleText };
}

/* -------------------------------------------------------------------------- */
/* 4. Shimmer Text                                                            */
/* -------------------------------------------------------------------------- */

export const SHIMMER_TEXT = "Generating release summary…";

export function shimmerSpreadPx(text: string, spread = 2): number {
	return Math.max(0, text.length * spread);
}

/* -------------------------------------------------------------------------- */
/* 5. Text Inertia                                                            */
/* -------------------------------------------------------------------------- */

export const INERTIA_TEXT = "Interfaces remember momentum";
export const INERTIA_MAX_TRANSLATE = 46;
export const INERTIA_MAX_ROTATION = 18;
export const INERTIA_RESET_DELAY_MS = 150;

export interface InertiaPose {
	x: number;
	y: number;
	rotate: number;
}

interface SpringAxis {
	value: number;
	velocity: number;
	target: number;
}

interface WordBody {
	x: SpringAxis;
	y: SpringAxis;
	r: SpringAxis;
	resetTimer?: ReturnType<typeof setTimeout>;
}

const SPRING_STIFFNESS = 58;
const SPRING_DAMPING = 16;
const SPRING_MASS = 1.35;

export function clamp(value: number, min: number, max: number): number {
	return Math.min(Math.max(value, min), max);
}

function withFallback(value: number, fallback: number): number {
	return Math.abs(value) < 1 ? fallback : value;
}

function stepAxis(axis: SpringAxis, dt: number): boolean {
	const force = -SPRING_STIFFNESS * (axis.value - axis.target) - SPRING_DAMPING * axis.velocity;
	const accel = force / SPRING_MASS;
	axis.velocity += accel * dt;
	axis.value += axis.velocity * dt;
	const settled = Math.abs(axis.value - axis.target) < 0.05 && Math.abs(axis.velocity) < 0.05;
	if (settled) {
		axis.value = axis.target;
		axis.velocity = 0;
	}
	return !settled;
}

export function splitInertiaWords(text: string): string[] {
	return text.trim().split(/\s+/).filter(Boolean);
}

export function createInertiaEngine(
	count: number,
	onUpdate: (poses: InertiaPose[]) => void,
) {
	const bodies: WordBody[] = Array.from({ length: count }, () => ({
		x: { value: 0, velocity: 0, target: 0 },
		y: { value: 0, velocity: 0, target: 0 },
		r: { value: 0, velocity: 0, target: 0 },
	}));

	let lastPoint: { x: number; y: number } | null = null;
	let pointerVelocity = { x: 0, y: 0 };
	let raf = 0;
	let lastTime = 0;
	let destroyed = false;

	const emit = () => {
		onUpdate(bodies.map((b) => ({ x: b.x.value, y: b.y.value, rotate: b.r.value })));
	};

	const tick = (now: number) => {
		if (destroyed) return;
		const dt = lastTime ? Math.min(0.032, (now - lastTime) / 1000) : 0.016;
		lastTime = now;
		let active = false;
		for (const body of bodies) {
			if (stepAxis(body.x, dt)) active = true;
			if (stepAxis(body.y, dt)) active = true;
			if (stepAxis(body.r, dt)) active = true;
		}
		emit();
		if (active) {
			raf = requestAnimationFrame(tick);
		} else {
			raf = 0;
			lastTime = 0;
		}
	};

	const ensureRunning = () => {
		if (!raf && !destroyed) {
			lastTime = 0;
			raf = requestAnimationFrame(tick);
		}
	};

	return {
		pointerMove(clientX: number, clientY: number) {
			if (lastPoint) {
				pointerVelocity = {
					x: clientX - lastPoint.x,
					y: clientY - lastPoint.y,
				};
			}
			lastPoint = { x: clientX, y: clientY };
		},
		pointerLeave() {
			lastPoint = null;
			pointerVelocity = { x: 0, y: 0 };
		},
		kick(index: number, intensity = 1, reduced = false, overrideVelocity?: { x: number; y: number }) {
			const body = bodies[index];
			if (!body || reduced) return;
			const direction = index % 2 === 0 ? 1 : -1;
			const vel = overrideVelocity ?? pointerVelocity;
			const xKick = clamp(
				withFallback(vel.x * intensity * 2.2, direction * intensity * 10),
				-INERTIA_MAX_TRANSLATE,
				INERTIA_MAX_TRANSLATE,
			);
			const yKick = clamp(
				withFallback(vel.y * intensity * 2.2, -intensity * 7),
				-INERTIA_MAX_TRANSLATE,
				INERTIA_MAX_TRANSLATE,
			);
			const rotateKick = clamp(
				withFallback((vel.x - vel.y) * intensity * 0.5, direction * intensity * 6),
				-INERTIA_MAX_ROTATION,
				INERTIA_MAX_ROTATION,
			);

			if (body.resetTimer !== undefined) clearTimeout(body.resetTimer);
			body.x.target = xKick;
			body.y.target = yKick;
			body.r.target = rotateKick;
			ensureRunning();

			body.resetTimer = setTimeout(() => {
				body.x.target = 0;
				body.y.target = 0;
				body.r.target = 0;
				body.resetTimer = undefined;
				ensureRunning();
			}, INERTIA_RESET_DELAY_MS);
		},
		pulseAll(intensity = 1, reduced = false) {
			bodies.forEach((_, i) => {
				const dir = i % 2 === 0 ? 1 : -1;
				this.kick(i, intensity, reduced, { x: 10, y: dir * -6 });
			});
		},
		destroy() {
			destroyed = true;
			if (raf) cancelAnimationFrame(raf);
			for (const body of bodies) {
				if (body.resetTimer !== undefined) clearTimeout(body.resetTimer);
			}
		},
	};
}

/* -------------------------------------------------------------------------- */
/* 6. Text Loop                                                               */
/* -------------------------------------------------------------------------- */

export const LOOP_ITEMS = ["Design tokens", "Keyboard navigation", "Motion restraint", "Dark mode"];

/* -------------------------------------------------------------------------- */
/* 7. Typewriter                                                              */
/* -------------------------------------------------------------------------- */

export const TYPEWRITER_TEXT = "Ship crisp UI details.";
const WRONG_CHARS = "!@#$%^&*()QWERTY";

export function createTypewriterEngine(options: {
	text: string;
	durationSec: number;
	glitch: boolean;
	loop: boolean;
	reduced: boolean;
	onText: (value: string) => void;
	onCursor: (visible: boolean) => void;
	onComplete?: () => void;
	onGlitch?: (char: string) => void;
}) {
	const timeouts = new Set<ReturnType<typeof setTimeout>>();
	let paused = false;
	let destroyed = false;

	const clearAll = () => {
		for (const id of timeouts) clearTimeout(id);
		timeouts.clear();
	};

	const schedule = (fn: () => void, ms: number) => {
		const speed = Math.max(0.2, options.durationSec / 3);
		const id = setTimeout(() => {
			timeouts.delete(id);
			if (!destroyed && !paused) fn();
		}, ms * speed);
		timeouts.add(id);
	};

	const randomWrong = () => WRONG_CHARS[Math.floor(Math.random() * WRONG_CHARS.length)];

	const start = () => {
		clearAll();
		if (destroyed) return;
		if (options.reduced || !options.text) {
			options.onText(options.text);
			options.onCursor(false);
			options.onComplete?.();
			return;
		}

		let current = "";
		let index = 0;
		const target = options.text;

		const typeChar = () => {
			if (index >= target.length) {
				options.onText(target);
				options.onCursor(false);
				options.onComplete?.();
				if (options.loop) {
					schedule(() => {
						options.onCursor(true);
						start();
					}, 1000);
				}
				return;
			}

			const nextChar = target[index];
			const shouldGlitch = options.glitch && Math.random() > 0.6 && nextChar !== " ";

			if (shouldGlitch) {
				const wrong1 = randomWrong();
				current += wrong1;
				options.onText(current);
				options.onGlitch?.(wrong1);

				schedule(() => {
					current = current.slice(0, -1);
					options.onText(current);

					schedule(() => {
						if (Math.random() > 0.5) {
							const wrong2 = randomWrong();
							current += wrong2;
							options.onText(current);
							options.onGlitch?.(wrong2);

							schedule(() => {
								current = current.slice(0, -1);
								options.onText(current);

								schedule(() => {
									current += nextChar;
									options.onText(current);
									index += 1;
									schedule(typeChar, 50 + Math.random() * 100);
								}, 80);
							}, 120);
						} else {
							current += nextChar;
							options.onText(current);
							index += 1;
							schedule(typeChar, 50 + Math.random() * 100);
						}
					}, 80);
				}, 100 + Math.random() * 150);
			} else {
				current += nextChar;
				options.onText(current);
				index += 1;
				schedule(typeChar, 40 + Math.random() * 80);
			}
		};

		options.onText("");
		options.onCursor(true);
		schedule(typeChar, 220);
	};

	start();

	return {
		restart() {
			paused = false;
			start();
		},
		setPaused(next: boolean) {
			if (paused === next) return;
			paused = next;
			if (paused) {
				clearAll();
			} else {
				start();
			}
		},
		destroy() {
			destroyed = true;
			clearAll();
		},
	};
}

/* -------------------------------------------------------------------------- */
/* 8. Typography                                                              */
/* -------------------------------------------------------------------------- */

export const TYPOGRAPHY_SAMPLE_TEXT = "Talent without working hard is nothing.";

export const TYPOGRAPHY_VARIANT_META = {
	h1: { label: "Title / H1 Title", element: "h1", weight: "Medium / 500", fontSize: "56px", lineHeight: "64px", letterSpacing: "-1%" },
	h2: { label: "Title / H2 Title", element: "h2", weight: "Medium / 500", fontSize: "48px", lineHeight: "56px", letterSpacing: "-1%" },
	h3: { label: "Title / H3 Title", element: "h3", weight: "Medium / 500", fontSize: "40px", lineHeight: "48px", letterSpacing: "-1%" },
	h4: { label: "Title / H4 Title", element: "h4", weight: "Medium / 500", fontSize: "32px", lineHeight: "40px", letterSpacing: "-0.5%" },
	h5: { label: "Title / H5 Title", element: "h5", weight: "Medium / 500", fontSize: "24px", lineHeight: "32px", letterSpacing: "0%" },
	h6: { label: "Title / H6 Title", element: "h6", weight: "Medium / 500", fontSize: "20px", lineHeight: "28px", letterSpacing: "0%" },
	"label-xl": { label: "Label / X-Large", element: "p", weight: "Medium / 500", fontSize: "24px", lineHeight: "32px", letterSpacing: "-1.5%" },
	"label-lg": { label: "Label / Large", element: "p", weight: "Medium / 500", fontSize: "18px", lineHeight: "24px", letterSpacing: "-1.5%" },
	"label-md": { label: "Label / Medium", element: "p", weight: "Medium / 500", fontSize: "16px", lineHeight: "24px", letterSpacing: "-1.1%" },
	"label-sm": { label: "Label / Small", element: "p", weight: "Medium / 500", fontSize: "14px", lineHeight: "20px", letterSpacing: "-0.6%" },
	"label-xs": { label: "Label / X-Small", element: "p", weight: "Medium / 500", fontSize: "12px", lineHeight: "16px", letterSpacing: "0%" },
	"paragraph-xl": { label: "Paragraph / X-Large", element: "p", weight: "Regular / 400", fontSize: "24px", lineHeight: "32px", letterSpacing: "-1.5%" },
	"paragraph-lg": { label: "Paragraph / Large", element: "p", weight: "Regular / 400", fontSize: "18px", lineHeight: "24px", letterSpacing: "-1.5%" },
	"paragraph-md": { label: "Paragraph / Medium", element: "p", weight: "Regular / 400", fontSize: "16px", lineHeight: "24px", letterSpacing: "-1.1%" },
	"paragraph-sm": { label: "Paragraph / Small", element: "p", weight: "Regular / 400", fontSize: "14px", lineHeight: "20px", letterSpacing: "-0.6%" },
	"paragraph-xs": { label: "Paragraph / X-Small", element: "p", weight: "Regular / 400", fontSize: "12px", lineHeight: "16px", letterSpacing: "0%" },
	"subheading-md": { label: "Subheading / Medium", element: "p", weight: "Medium / 500", fontSize: "16px", lineHeight: "24px", letterSpacing: "6%" },
	"subheading-sm": { label: "Subheading / Small", element: "p", weight: "Medium / 500", fontSize: "14px", lineHeight: "20px", letterSpacing: "6%" },
	"subheading-xs": { label: "Subheading / X-Small", element: "p", weight: "Medium / 500", fontSize: "12px", lineHeight: "16px", letterSpacing: "4%" },
	"subheading-2xs": { label: "Subheading / 2X-Small", element: "p", weight: "Medium / 500", fontSize: "11px", lineHeight: "12px", letterSpacing: "2%" },
	"doc-label": { label: "Doc / Label", element: "p", weight: "Medium / 500", fontSize: "18px", lineHeight: "32px", letterSpacing: "-1.5%" },
	"doc-paragraph": { label: "Doc / Paragraph", element: "p", weight: "Regular / 400", fontSize: "18px", lineHeight: "32px", letterSpacing: "-1.5%" },
} as const;

export type TypographyVariant = keyof typeof TYPOGRAPHY_VARIANT_META;

export const TYPOGRAPHY_GROUPS: ReadonlyArray<{
	id: string;
	label: string;
	variants: readonly TypographyVariant[];
}> = [
	{ id: "title", label: "Title", variants: ["h1", "h2", "h3", "h4", "h5", "h6"] },
	{ id: "label", label: "Label", variants: ["label-xl", "label-lg", "label-md", "label-sm", "label-xs"] },
	{
		id: "paragraph",
		label: "Paragraph",
		variants: ["paragraph-xl", "paragraph-lg", "paragraph-md", "paragraph-sm", "paragraph-xs"],
	},
	{
		id: "subheading",
		label: "Subheading",
		variants: ["subheading-md", "subheading-sm", "subheading-xs", "subheading-2xs"],
	},
	{ id: "doc", label: "Doc", variants: ["doc-label", "doc-paragraph"] },
];

/* -------------------------------------------------------------------------- */
/* 9. Marker                                                                  */
/* -------------------------------------------------------------------------- */

export type MarkerVariant =
	| "wavy"
	| "circle"
	| "highlight"
	| "underline"
	| "line"
	| "dottedUnderline"
	| "doubleUnderline"
	| "strikethrough"
	| "crossOut"
	| "arrow"
	| "bracket"
	| "box";

export interface MarkerStroke {
	d: string;
	strokeWidth: number;
	opacity?: number;
	stagger?: number;
	filterKind: "rough" | "soft";
	linejoin?: "round" | "miter" | "bevel";
}

export interface MarkerVariantSpec {
	id: MarkerVariant;
	label: string;
	defaultColor: string;
	kind: "svg-path" | "svg-fill" | "bar" | "dots";
	viewBox?: string;
	strokes?: readonly MarkerStroke[];
	fillPath?: string;
	behindText?: boolean;
}

export const MARKER_STAGGER_SEC = 0.16;

export const MARKER_SPECS: Record<MarkerVariant, MarkerVariantSpec> = {
	wavy: {
		id: "wavy",
		label: "波浪线",
		defaultColor: "var(--indigo)",
		kind: "svg-path",
		viewBox: "0 0 140 14",
		strokes: [
			{
				d: "M2,6 Q5.5,3 9,6 T17,6 T25,6 T33,6 T41,6 T49,6 T57,6 T65,6 T73,6 T81,6 T89,6 T97,6 T105,6 T113,6 T121,6 T129,6 T137,6",
				strokeWidth: 2.2,
				filterKind: "soft",
			},
		],
	},
	circle: {
		id: "circle",
		label: "手绘圈",
		defaultColor: "var(--teal)",
		kind: "svg-path",
		viewBox: "0 0 220 64",
		strokes: [
			{
				d: "M40,40 C20,23 53,7 102,5 C153,3 207,11 211,29 C215,47 167,60 109,60 C59,60 15,53 19,35 C21,27 27,22 37,20",
				strokeWidth: 3,
				filterKind: "rough",
			},
			{
				d: "M43,37 C28,25 58,9 105,7 C151,6 199,14 206,29 C212,45 167,57 110,58",
				strokeWidth: 1.5,
				opacity: 0.55,
				stagger: MARKER_STAGGER_SEC,
				filterKind: "soft",
			},
		],
	},
	highlight: {
		id: "highlight",
		label: "荧光笔",
		defaultColor: "color-mix(in oklab, var(--yellow) 45%, transparent)",
		kind: "svg-fill",
		viewBox: "0 0 170 26",
		fillPath:
			"M4,17 C2,11 5,7 12,6 C45,2 95,2 138,4 C152,5 164,7 166,13 C167,18 163,21 155,22 C112,24 60,24 16,22 C8,21.5 4,20 4,17 Z",
		behindText: true,
	},
	underline: {
		id: "underline",
		label: "下划线",
		defaultColor: "var(--primary)",
		kind: "svg-path",
		viewBox: "0 0 140 10",
		strokes: [{ d: "M3,6 C40,3 100,3 137,5", strokeWidth: 2.4, filterKind: "soft" }],
	},
	line: {
		id: "line",
		label: "直线",
		defaultColor: "var(--muted-foreground)",
		kind: "bar",
	},
	dottedUnderline: {
		id: "dottedUnderline",
		label: "点状线",
		defaultColor: "var(--muted-foreground)",
		kind: "dots",
	},
	doubleUnderline: {
		id: "doubleUnderline",
		label: "双下划线",
		defaultColor: "var(--green)",
		kind: "svg-path",
		viewBox: "0 0 140 16",
		strokes: [
			{ d: "M3,5 C40,2 100,2 137,4", strokeWidth: 2.2, filterKind: "soft" },
			{
				d: "M5,12 C42,9 98,10 135,11",
				strokeWidth: 1.8,
				opacity: 0.75,
				stagger: MARKER_STAGGER_SEC,
				filterKind: "soft",
			},
		],
	},
	strikethrough: {
		id: "strikethrough",
		label: "删除线",
		defaultColor: "var(--destructive)",
		kind: "svg-path",
		viewBox: "0 0 140 10",
		strokes: [{ d: "M3,5 C40,7 100,3 137,5", strokeWidth: 2.4, filterKind: "soft" }],
	},
	crossOut: {
		id: "crossOut",
		label: "交叉划掉",
		defaultColor: "var(--destructive)",
		kind: "svg-path",
		viewBox: "0 0 140 40",
		strokes: [
			{ d: "M4,32 C40,10 96,30 136,8", strokeWidth: 2.4, filterKind: "rough" },
			{
				d: "M6,10 C44,30 92,12 134,30",
				strokeWidth: 2,
				opacity: 0.7,
				stagger: MARKER_STAGGER_SEC,
				filterKind: "soft",
			},
		],
	},
	arrow: {
		id: "arrow",
		label: "箭头线",
		defaultColor: "var(--blue)",
		kind: "svg-path",
		viewBox: "0 0 150 18",
		strokes: [
			{ d: "M3,7 C45,3 105,4 140,8", strokeWidth: 2.4, filterKind: "soft" },
			{
				d: "M132,3 L142,8 L131,13",
				strokeWidth: 2.4,
				stagger: MARKER_STAGGER_SEC,
				filterKind: "soft",
				linejoin: "round",
			},
		],
	},
	bracket: {
		id: "bracket",
		label: "括号",
		defaultColor: "var(--muted-foreground)",
		kind: "svg-path",
		viewBox: "0 0 160 60",
		strokes: [
			{ d: "M18,6 C9,7 6,12 6,30 C6,48 9,53 18,54", strokeWidth: 2.6, filterKind: "rough" },
			{
				d: "M142,6 C151,7 154,12 154,30 C154,48 151,53 142,54",
				strokeWidth: 2.6,
				stagger: MARKER_STAGGER_SEC,
				filterKind: "rough",
			},
		],
	},
	box: {
		id: "box",
		label: "方框",
		defaultColor: "var(--orange)",
		kind: "svg-path",
		viewBox: "0 0 200 64",
		strokes: [
			{
				d: "M12,10 C60,6 140,6 188,10 C193,26 193,40 188,54 C140,58 60,58 12,54 C7,40 7,26 12,10 Z",
				strokeWidth: 2.6,
				filterKind: "rough",
				linejoin: "round",
			},
		],
	},
};

export const MARKER_VARIANT_LIST = Object.keys(MARKER_SPECS) as MarkerVariant[];

let uidCounter = 0;
export function nextUid(prefix: string): string {
	uidCounter += 1;
	return `${prefix}-${uidCounter}`;
}
