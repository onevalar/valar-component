import {
	createElement,
	type CSSProperties,
	type ElementType,
	type HTMLAttributes,
	type ReactNode,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
import {
	buildDiaGradient,
	buildRevealUnits,
	createInertiaEngine,
	createTypewriterEngine,
	DIA_DEFAULT_COLORS,
	DIA_SWEEP_START,
	findLongest,
	type InertiaPose,
	isCoarsePointer,
	MARKER_SPECS,
	type MarkerVariant,
	MORPH_DURATION_MS,
	prefersReducedMotion,
	type RevealSplitMode,
	runDiaSweep,
	shimmerSpreadPx,
	splitInertiaWords,
	TYPOGRAPHY_VARIANT_META,
	type TypographyVariant,
} from "../../../groups/text/logic";

/* -------------------------------------------------------------------------- */
/* 1. DiaText                                                                 */
/* -------------------------------------------------------------------------- */

export interface DiaTextProps {
	text: string | readonly string[];
	colors?: readonly string[];
	textColor?: string;
	duration?: number;
	delay?: number;
	repeat?: boolean;
	repeatDelay?: number;
	triggerOnView?: boolean;
	once?: boolean;
	fixedWidth?: boolean;
	replayKey?: number;
	onCycle?: (index: number, value: string) => void;
}

export function DiaText({
	text,
	colors = DIA_DEFAULT_COLORS,
	textColor = "var(--foreground)",
	duration = 1.5,
	delay = 0,
	repeat = false,
	repeatDelay = 0.5,
	triggerOnView = false,
	once = true,
	fixedWidth = false,
	replayKey = 0,
	onCycle,
}: DiaTextProps) {
	const texts = useMemo(() => (Array.isArray(text) ? text : [text]).filter(Boolean), [text]);
	const textKey = texts.join("\0");
	const isMulti = texts.length > 1;
	const rootRef = useRef<HTMLSpanElement | null>(null);
	const [activeIndex, setActiveIndex] = useState(0);
	const [pos, setPos] = useState(DIA_SWEEP_START);
	const [widths, setWidths] = useState<number[]>([]);
	const [visible, setVisible] = useState(!triggerOnView);
	const [swapTick, setSwapTick] = useState(0);

	useEffect(() => {
		setActiveIndex(0);
	}, [textKey]);

	useEffect(() => {
		if (!triggerOnView || !rootRef.current) {
			setVisible(true);
			return;
		}
		const el = rootRef.current;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					setVisible(true);
					if (once) observer.disconnect();
				} else if (!once) {
					setVisible(false);
				}
			},
			{ threshold: 0.1 },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, [triggerOnView, once]);

	useEffect(() => {
		const el = rootRef.current;
		if (!el || !isMulti) {
			setWidths([]);
			return;
		}
		const ghost = document.createElement("span");
		ghost.className = el.className;
		Object.assign(ghost.style, {
			position: "absolute",
			visibility: "hidden",
			pointerEvents: "none",
			width: "auto",
			whiteSpace: "nowrap",
		});
		el.parentElement?.appendChild(ghost);
		const measured = texts.map((entry) => {
			ghost.textContent = entry;
			return ghost.getBoundingClientRect().width;
		});
		ghost.remove();
		setWidths(measured);
	}, [isMulti, textKey]);

	useEffect(() => {
		if (!visible || texts.length === 0) return;
		let repeatTimer: ReturnType<typeof setTimeout> | undefined;
		const reduced = prefersReducedMotion();
		const stop = runDiaSweep({
			durationSec: duration,
			delaySec: delay,
			reduced,
			onFrame: setPos,
			onComplete() {
				if (!repeat || texts.length <= 1) return;
				repeatTimer = setTimeout(() => {
					setActiveIndex((curr) => {
						const next = (curr + 1) % texts.length;
						onCycle?.(next, texts[next]);
						return next;
					});
					setSwapTick((t) => t + 1);
				}, repeatDelay * 1000);
			},
		});
		return () => {
			stop();
			if (repeatTimer !== undefined) clearTimeout(repeatTimer);
		};
	}, [activeIndex, delay, duration, onCycle, repeat, repeatDelay, replayKey, textKey, visible]);

	if (texts.length === 0) return null;

	const currentText = texts[activeIndex] ?? texts[0];
	const containerWidth = isMulti
		? fixedWidth && widths.length > 0
			? Math.max(...widths)
			: widths[activeIndex]
		: undefined;
	const gradient = buildDiaGradient(pos, colors, textColor);

	return (
		<span
			ref={rootRef}
			className={isMulti ? "vt-dia vt-dia--multi" : "vt-dia"}
			style={containerWidth != null ? { width: `${Math.ceil(containerWidth)}px` } : undefined}
		>
			<span
				key={swapTick}
				aria-hidden="true"
				className={swapTick > 0 ? "vt-dia-ink vt-dia-ink--swap" : "vt-dia-ink"}
				style={{ backgroundImage: gradient }}
			>
				{currentText}
			</span>
			<span className="sr-only">{currentText}</span>
		</span>
	);
}

/* -------------------------------------------------------------------------- */
/* 2. MorphText                                                               */
/* -------------------------------------------------------------------------- */

export interface MorphTextProps {
	words: readonly string[];
	interval?: number;
	subtext?: string;
	paused?: boolean;
	stepSignal?: number;
	onChange?: (index: number, word: string) => void;
}

export function MorphText({
	words,
	interval = 2800,
	subtext,
	paused = false,
	stepSignal = 0,
	onChange,
}: MorphTextProps) {
	const uid = useId().replace(/:/g, "");
	const filterId = `vt-morph-${uid}`;
	const [activeIndex, setActiveIndex] = useState(0);
	const [prevIndex, setPrevIndex] = useState<number | null>(null);
	const [tick, setTick] = useState(0);
	const reduced = prefersReducedMotion();

	const advance = () => {
		if (words.length <= 1) return;
		setActiveIndex((curr) => {
			const next = (curr + 1) % words.length;
			setPrevIndex(curr);
			setTick((t) => t + 1);
			onChange?.(next, words[next]);
			return next;
		});
	};

	useEffect(() => {
		if (stepSignal > 0) advance();
	}, [stepSignal]);

	useEffect(() => {
		if (paused || words.length <= 1) return;
		const id = setInterval(advance, interval);
		return () => clearInterval(id);
	}, [interval, paused, words.length]);

	useEffect(() => {
		if (prevIndex === null) return;
		const id = setTimeout(() => setPrevIndex(null), MORPH_DURATION_MS);
		return () => clearTimeout(id);
	}, [prevIndex, tick]);

	if (words.length === 0) return null;

	const longest = findLongest(words);
	const currentWord = words[activeIndex] ?? words[0];
	const exitingWord = prevIndex !== null ? words[prevIndex] : null;

	return (
		<div className="vt-morph-root">
			<svg aria-hidden="true" focusable="false" className="vt-morph-svg">
				<defs>
					<filter id={filterId}>
						<feColorMatrix
							in="SourceGraphic"
							result="goo"
							type="matrix"
							values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9"
						/>
						<feComposite in="SourceGraphic" in2="goo" operator="atop" />
					</filter>
				</defs>
			</svg>
			<span
				className="vt-morph-box"
				style={reduced ? undefined : { filter: `url(#${filterId})` }}
			>
				<span aria-hidden="true" className="vt-morph-sizer">
					{longest}
				</span>
				<span aria-live="polite" className="vt-morph-layer">
					{exitingWord && !reduced ? (
						<span key={`exit-${tick}`} aria-hidden="true" className="vt-morph-word vt-morph-word--exit">
							{exitingWord}
						</span>
					) : null}
					<span
						key={`enter-${tick}`}
						className={tick > 0 && !reduced ? "vt-morph-word vt-morph-word--enter" : "vt-morph-word"}
					>
						{currentWord}
					</span>
				</span>
			</span>
			{subtext ? <p className="vt-morph-subtext">{subtext}</p> : null}
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/* 3. RevealText                                                              */
/* -------------------------------------------------------------------------- */

export interface RevealTextProps {
	text: string | readonly string[];
	as?: ElementType;
	split?: RevealSplitMode;
	stagger?: number;
	delay?: number;
	blur?: number;
	yOffset?: string | number;
	replayKey?: number;
}

export function RevealText({
	text,
	as: Comp = "p",
	split = "word",
	stagger = 0.09,
	delay = 0,
	blur = 12,
	yOffset = "40%",
	replayKey = 0,
}: RevealTextProps) {
	const { unitsByLine, accessibleText } = useMemo(
		() => buildRevealUnits(text, split, delay, stagger),
		[text, split, delay, stagger],
	);
	const useBlur = !isCoarsePointer() && !prefersReducedMotion() && blur > 0;
	const yVal = typeof yOffset === "number" ? `${yOffset}px` : yOffset;

	if (!accessibleText) return null;

	return (
		<>
			<span className="sr-only">{accessibleText}</span>
			{createElement(
				Comp,
				{
					className: "vt-reveal",
					"aria-hidden": true,
					key: `${replayKey}-${split}`,
				},
				unitsByLine.map((row, lineIdx) => (
					<span className="vt-reveal-line" key={lineIdx}>
						{row.map((item) => (
							<span
								key={item.key}
								className={useBlur ? "vt-reveal-unit" : "vt-reveal-unit vt-reveal-unit--noblur"}
								style={
									{
										"--vt-delay": `${item.delaySec}s`,
										"--vt-blur": `${blur}px`,
										"--vt-y": yVal,
									} as CSSProperties
								}
							>
								{item.unit}
								{item.spaceAfter ? <span className="vt-reveal-space">&nbsp;</span> : null}
							</span>
						))}
					</span>
				)),
			)}
		</>
	);
}

/* -------------------------------------------------------------------------- */
/* 4. TextShimmer                                                             */
/* -------------------------------------------------------------------------- */

export interface TextShimmerProps {
	children: string;
	as?: ElementType;
	duration?: number;
	spread?: number;
	paused?: boolean;
}

export function TextShimmer({
	children,
	as: Comp = "p",
	duration = 2,
	spread = 2,
	paused = false,
}: TextShimmerProps) {
	const spreadPx = shimmerSpreadPx(children, spread);
	return createElement(
		Comp,
		{
			className: paused ? "vt-shimmer vt-shimmer--paused" : "vt-shimmer",
			style: {
				"--vt-spread": `${spreadPx}px`,
				"--vt-duration": `${duration}s`,
			} as CSSProperties,
		},
		children,
	);
}

/* -------------------------------------------------------------------------- */
/* 5. TextInertia                                                             */
/* -------------------------------------------------------------------------- */

export interface TextInertiaProps {
	text: string;
	intensity?: number;
	pulseSignal?: number;
	onKick?: (word: string, index: number) => void;
}

export function TextInertia({ text, intensity = 1, pulseSignal = 0, onKick }: TextInertiaProps) {
	const words = useMemo(() => splitInertiaWords(text), [text]);
	const [poses, setPoses] = useState<InertiaPose[]>(() =>
		words.map(() => ({ x: 0, y: 0, rotate: 0 })),
	);
	const engineRef = useRef<ReturnType<typeof createInertiaEngine> | null>(null);

	useEffect(() => {
		const engine = createInertiaEngine(words.length, setPoses);
		engineRef.current = engine;
		setPoses(words.map(() => ({ x: 0, y: 0, rotate: 0 })));
		return () => {
			engine.destroy();
			engineRef.current = null;
		};
	}, [words.length, text]);

	useEffect(() => {
		if (pulseSignal > 0 && words.length > 0) {
			engineRef.current?.pulseAll(intensity, prefersReducedMotion());
			onKick?.(words[0], 0);
		}
	}, [pulseSignal]);

	if (words.length === 0) return null;

	return (
		<div
			className="vt-inertia"
			onPointerMove={(e) => engineRef.current?.pointerMove(e.clientX, e.clientY)}
			onPointerLeave={() => engineRef.current?.pointerLeave()}
		>
			<span className="sr-only">{text}</span>
			{words.map((word, index) => {
				const pose = poses[index] ?? { x: 0, y: 0, rotate: 0 };
				return (
					<span
						key={`${word}-${index}`}
						aria-hidden="true"
						className="vt-inertia-word"
						style={{
							transform: `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0) rotate(${pose.rotate.toFixed(2)}deg)`,
						}}
						onPointerEnter={() => {
							engineRef.current?.kick(index, intensity, prefersReducedMotion());
							onKick?.(word, index);
						}}
					>
						{word}
					</span>
				);
			})}
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/* 6. TextLoop                                                                */
/* -------------------------------------------------------------------------- */

export interface TextLoopProps {
	items: readonly string[];
	interval?: number;
	paused?: boolean;
	stepSignal?: number;
	onIndexChange?: (index: number, item: string) => void;
}

export function TextLoop({
	items,
	interval = 1.5,
	paused = false,
	stepSignal = 0,
	onIndexChange,
}: TextLoopProps) {
	const [index, setIndex] = useState(0);
	const [prevIndex, setPrevIndex] = useState<number | null>(null);
	const [tick, setTick] = useState(0);
	const reduced = prefersReducedMotion();

	const advance = () => {
		if (items.length <= 1) return;
		setIndex((curr) => {
			const next = (curr + 1) % items.length;
			setPrevIndex(curr);
			setTick((t) => t + 1);
			onIndexChange?.(next, items[next]);
			return next;
		});
	};

	useEffect(() => {
		if (stepSignal > 0) advance();
	}, [stepSignal]);

	useEffect(() => {
		if (paused || items.length <= 1) return;
		const id = setInterval(advance, interval * 1000);
		return () => clearInterval(id);
	}, [interval, paused, items.length]);

	useEffect(() => {
		if (prevIndex === null) return;
		const id = setTimeout(() => setPrevIndex(null), 320);
		return () => clearTimeout(id);
	}, [prevIndex, tick]);

	if (items.length === 0) return null;

	const longest = findLongest(items);
	const currentItem = items[index] ?? items[0];
	const exitingItem = prevIndex !== null ? items[prevIndex] : null;

	return (
		<span className="vt-loop">
			<span aria-hidden="true" className="vt-loop-sizer">
				{longest}
			</span>
			<span className="vt-loop-clip" aria-live="polite">
				{exitingItem && !reduced ? (
					<span key={`out-${tick}`} aria-hidden="true" className="vt-loop-item vt-loop-item--exit">
						{exitingItem}
					</span>
				) : null}
				<span
					key={`in-${tick}`}
					className={tick > 0 && !reduced ? "vt-loop-item vt-loop-item--enter" : "vt-loop-item"}
				>
					{currentItem}
				</span>
			</span>
		</span>
	);
}

/* -------------------------------------------------------------------------- */
/* 7. TextTypewriter                                                          */
/* -------------------------------------------------------------------------- */

export interface TextTypewriterProps {
	text: string;
	duration?: number;
	glitch?: boolean;
	loop?: boolean;
	paused?: boolean;
	replayKey?: number;
	onComplete?: () => void;
}

export function TextTypewriter({
	text,
	duration = 3,
	glitch = true,
	loop = true,
	paused = false,
	replayKey = 0,
	onComplete,
}: TextTypewriterProps) {
	const [displayed, setDisplayed] = useState("");
	const [showCursor, setShowCursor] = useState(false);
	const engineRef = useRef<ReturnType<typeof createTypewriterEngine> | null>(null);

	useEffect(() => {
		const engine = createTypewriterEngine({
			text,
			durationSec: duration,
			glitch,
			loop,
			reduced: prefersReducedMotion(),
			onText: setDisplayed,
			onCursor: setShowCursor,
			onComplete,
		});
		engineRef.current = engine;
		return () => {
			engine.destroy();
			engineRef.current = null;
		};
	}, [text, duration, glitch, loop, replayKey]);

	useEffect(() => {
		engineRef.current?.setPaused(paused);
	}, [paused]);

	return (
		<div className="vt-typewriter">
			<span aria-live="polite">
				{displayed}
				{showCursor ? (
					<span aria-hidden="true" className="vt-typewriter-cursor">
						|
					</span>
				) : null}
			</span>
		</div>
	);
}

/* -------------------------------------------------------------------------- */
/* 8. Typography                                                              */
/* -------------------------------------------------------------------------- */

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
	variant?: TypographyVariant;
	as?: ElementType;
	children?: ReactNode;
}

export function Typography({
	variant = "paragraph-md",
	as,
	className,
	children,
	...rest
}: TypographyProps) {
	const meta = TYPOGRAPHY_VARIANT_META[variant];
	const Tag = as ?? meta.element;
	return createElement(
		Tag,
		{
			className: className ? `vt-typo vt-typo--${variant} ${className}` : `vt-typo vt-typo--${variant}`,
			...rest,
		},
		children,
	);
}

/* -------------------------------------------------------------------------- */
/* 9. Marker                                                                  */
/* -------------------------------------------------------------------------- */

export interface MarkerProps {
	children: ReactNode;
	variant?: MarkerVariant;
	color?: string;
	animate?: boolean;
	duration?: number;
	delay?: number;
}

export function Marker({
	children,
	variant = "wavy",
	color,
	animate = true,
	duration = 0.7,
	delay = 0,
}: MarkerProps) {
	const uid = useId().replace(/:/g, "");
	const roughId = `vt-rough-${uid}`;
	const softId = `vt-soft-${uid}`;
	const spec = MARKER_SPECS[variant];
	const inkColor = color ?? spec.defaultColor;
	const shouldAnimate = animate && !prefersReducedMotion();

	const decoStyle = { color: inkColor } as CSSProperties;

	const renderDecoration = () => {
		if (spec.kind === "bar" || spec.kind === "dots") {
			return (
				<span
					aria-hidden="true"
					className={`vt-marker-deco vt-marker-deco--${variant}${shouldAnimate ? " vt-marker-scale--anim" : ""}`}
					style={
						{
							...decoStyle,
							"--vt-draw-dur": `${duration}s`,
							"--vt-draw-delay": `${delay}s`,
						} as CSSProperties
					}
				/>
			);
		}
		if (spec.kind === "svg-fill" && spec.fillPath) {
			return (
				<svg
					aria-hidden="true"
					className={`vt-marker-deco vt-marker-deco--${variant}${shouldAnimate ? " vt-marker-scale--anim" : ""}`}
					preserveAspectRatio="none"
					viewBox={spec.viewBox}
					style={
						{
							...decoStyle,
							"--vt-draw-dur": `${duration * 1.1}s`,
							"--vt-draw-delay": `${delay}s`,
						} as CSSProperties
					}
				>
					<path d={spec.fillPath} fill="currentColor" filter={`url(#${softId})`} />
				</svg>
			);
		}
		return (
			<svg
				aria-hidden="true"
				className={`vt-marker-deco vt-marker-deco--${variant}`}
				fill="none"
				preserveAspectRatio="none"
				viewBox={spec.viewBox}
				style={decoStyle}
			>
				{(spec.strokes ?? []).map((stroke, idx) => (
					<path
						key={idx}
						d={stroke.d}
						pathLength={1}
						fill="none"
						stroke="currentColor"
						strokeLinecap="round"
						strokeLinejoin={stroke.linejoin}
						strokeWidth={stroke.strokeWidth}
						filter={`url(#${stroke.filterKind === "rough" ? roughId : softId})`}
						className={shouldAnimate ? "vt-marker-path--anim" : undefined}
						opacity={shouldAnimate ? undefined : stroke.opacity ?? 1}
						style={
							shouldAnimate
								? ({
										"--vt-draw-dur": `${duration}s`,
										"--vt-draw-delay": `${delay + (stroke.stagger ?? 0)}s`,
										"--vt-draw-opacity": String(stroke.opacity ?? 1),
									} as CSSProperties)
								: undefined
						}
					/>
				))}
			</svg>
		);
	};

	const wrapClass =
		variant === "circle" || variant === "bracket" || variant === "box"
			? `vt-marker vt-marker--${variant}`
			: "vt-marker";

	return (
		<>
			<svg aria-hidden="true" className="vt-marker-filters">
				<defs>
					<filter id={roughId} x="-30%" y="-30%" width="160%" height="160%">
						<feTurbulence type="fractalNoise" baseFrequency={0.045} numOctaves={2} seed={4} result="n" />
						<feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} xChannelSelector="R" yChannelSelector="G" />
					</filter>
					<filter id={softId} x="-30%" y="-30%" width="160%" height="160%">
						<feTurbulence type="fractalNoise" baseFrequency={0.035} numOctaves={2} seed={11} result="n2" />
						<feDisplacementMap in="SourceGraphic" in2="n2" scale={1.5} xChannelSelector="R" yChannelSelector="G" />
					</filter>
				</defs>
			</svg>
			<span className={wrapClass}>
				{spec.behindText ? <span className="vt-marker-text">{children}</span> : children}
				{renderDecoration()}
			</span>
		</>
	);
}
