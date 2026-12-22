<script lang="ts">
	import { untrack } from "svelte";
	import { prefersReducedMotion } from "svelte/motion";
	import { MediaQuery } from "svelte/reactivity";
	import { acquireAnalyser } from "./audio.js";
	import { ACCENT_COLORS, EMOTION_COLORS, GlowFollower } from "./emotion.js";
	import { bendFrame, bendRadius, bendReach } from "./engine/bend.js";
	import { EdgeBounce, LEAN_DEFAULTS, leanFrame, leanReach } from "./engine/lean.js";
	import { paintFrame, type OrbGlow, type OrbTint } from "./engine/paint.js";
	import type { VoiceInput } from "./engine/types.js";
	import { PRESETS, resolvePreset } from "./presets.js";
	import type { VoiceOrbProps } from "./types.js";
	import { VoiceFollower } from "./voice.js";

	/** Parse a CSS color into an RGB triple for the tinted ink painter.
	 *  Supports #rgb, #rrggbb and rgb()/rgba(); anything else -> no tint. */
	function parseTint(color: string | undefined): OrbTint | undefined {
		if (!color) return undefined;
		const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
		if (hex) {
			let h = hex[1];
			if (h.length === 3) h = h.replace(/./g, (c) => c + c);
			const n = parseInt(h, 16);
			return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
		}
		const fn = color.trim().match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
		if (fn) return { r: Number(fn[1]), g: Number(fn[2]), b: Number(fn[3]) };
		return undefined;
	}

	const LABELS: Record<string, string> = {
		idle: "Waiting",
		listening: "Listening",
		speaking: "Speaking",
		processing: "Thinking",
	};

	// The hover bend's strength when it is simply on.
	const HOVER_BEND = 0.55;

	// 120 Hz displays would double the paint work for no visible gain.
	const FRAME_MS = 1000 / 62;

	function ancestorTheme(el: Element | null): boolean | null {
		let node: Element | null = el;
		while (node) {
			const attr = node.getAttribute("data-theme");
			if (attr === "dark") return true;
			if (attr === "light") return false;
			if (node.classList.contains("dark")) return true;
			if (node.classList.contains("light")) return false;
			node = node.parentElement;
		}
		return null;
	}
	let {
		type = "orbit",
		state: orbState = "listening",
		size = 160,
		stream,
		analyser,
		level,
		sensitivity = 0.85,
		threshold = 0.04,
		attack,
		release = 0.32,
		idle = 0.1,
		calm = 0.4,
		voiceSpeed: voiceSpeedProp,
		emotion = null,
		emotionColors,
		saturation = 2,
		accent = null,
		gradientAngle = 99,
		gradientSpin = 12,
		neutral = 1,
		colorBrightness = 1.02,
		colorHue = 0,
		gradientStart = 0.1,
		gradientWidth = 0.6,
		direction,
		directionMove,
		directionPull,
		directionDeform,
		directionSquash,
		directionLens,
		directionStretch,
		directionSplit,
		directionBlur,
		directionBounce,
		directionMargin: marginProp,
		directionBounds,
		hoverBend = false,
		theme = "auto",
		speed = 1,
		paused = false,
		color,
		dots = 1,
		dotSize: dotSizeProp,
		opts: optsOverride,
		frame: customFrame,
		onLevel,
		style,
		"aria-label": ariaLabel,
		...rest
	}: VoiceOrbProps = $props();
	let ref: HTMLCanvasElement;
	const follower = new VoiceFollower();
	const glower = new GlowFollower();
	const reduced = $derived(prefersReducedMotion.current);
	const systemDark = new MediaQuery("(prefers-color-scheme: dark)", true);
	let inheritedDark = $state<boolean | null>(null);
	const dark = $derived(
		theme === "auto" ? (inheritedDark ?? systemDark.current) : theme === "dark"
	);
	$effect(() => {
		if (theme !== "auto") return;
		const resolve = () => {
			inheritedDark = ancestorTheme(ref);
		};
		resolve();
		if (typeof MutationObserver === "undefined") return;
		const observer = new MutationObserver(resolve);
		for (let node: Element | null = ref; node; node = node.parentElement) {
			observer.observe(node, { attributes: true, attributeFilter: ["class", "data-theme"] });
		}
		return () => observer.disconnect();
	});

	const optsKey = $derived(optsOverride ? JSON.stringify(optsOverride) : "");
	// processing moves on its own, so it needs the loop even with no source
	const hasSource = $derived(
		Boolean(stream || analyser || level != null || orbState === "processing")
	);

	const emotionTint = $derived(
		emotion ? (emotionColors?.[emotion] ?? EMOTION_COLORS[emotion]) : null
	);

	// Live inputs, read by the loop every frame.
	// saturation past 1 is vividness: the colour itself purer and deeper
	const colors = $derived({
		saturation: Math.min(1, saturation),
		vivid: Math.max(0, Math.min(1, saturation - 1)),
		brightness: colorBrightness,
		hue: colorHue,
		start: gradientStart,
		width: gradientWidth,
		accent: accent ? ACCENT_COLORS[accent] : null,
		angle: gradientAngle,
		spin: gradientSpin,
		neutral,
		size,
	});
	const dotSize = $derived(dotSizeProp ?? PRESETS[type in PRESETS ? type : "orbit"].dotSize ?? 1);
	const typeLean = $derived(PRESETS[type in PRESETS ? type : "orbit"].lean ?? {});
	// how far short of the screen's edge the lean stops: the prop, else the type's own
	const directionMargin = $derived(
		marginProp ?? PRESETS[type in PRESETS ? type : "orbit"].margin ?? 32
	);
	const inputs = $derived({
		state: orbState,
		level,
		analyser,
		sensitivity,
		threshold,
		attack: attack ?? PRESETS[type in PRESETS ? type : "orbit"].attack ?? 0.06,
		release,
		idle,
		calm,
		voiceSpeed: voiceSpeedProp ?? PRESETS[type in PRESETS ? type : "orbit"].voiceSpeed ?? 1,
		onLevel,
		emotionTint,
		colors,
		direction,
		bounds: directionBounds,
		bend:
			hoverBend === true
				? HOVER_BEND
				: typeof hoverBend === "number"
					? Math.max(0, Math.min(1, hoverBend))
					: 0,
		// each amount: the prop, else the type's own, else the shared default
		lean: {
			move: directionMove ?? typeLean.move ?? LEAN_DEFAULTS.move,
			pull: directionPull ?? typeLean.pull ?? LEAN_DEFAULTS.pull,
			deform: directionDeform ?? typeLean.deform ?? LEAN_DEFAULTS.deform,
			squash: directionSquash ?? typeLean.squash ?? LEAN_DEFAULTS.squash,
			lens: directionLens ?? typeLean.lens ?? LEAN_DEFAULTS.lens,
			stretch: directionStretch ?? typeLean.stretch ?? LEAN_DEFAULTS.stretch,
			split: directionSplit ?? typeLean.split ?? LEAN_DEFAULTS.split,
			blur: directionBlur ?? typeLean.blur ?? LEAN_DEFAULTS.blur,
			bounce: directionBounce ?? typeLean.bounce ?? LEAN_DEFAULTS.bounce,
		},
	});
	// The canvas reaches past the orb's box by as far as the lean can carry
	// it — but no further than the edge of the screen, where the lean stops —
	// so a leaning orb is never cut off and never overflows; negative margins
	// keep the layout at `size`. No direction, no lean, no reach.
	const reach = $derived(direction == null ? 0 : leanReach(inputs.lean, size));
	let room = $state.raw<[number, number]>([Infinity, Infinity]);
	// the lean's bounds: up to the margin short of the screen's edge…
	const left = $derived(Math.min(reach, room[0]));
	const right = $derived(Math.min(reach, room[1]));
	// …but the canvas reaches on into the margin, so a glow or a squashed
	// side fades out there instead of being cut at the bound
	const padL = $derived(reach ? left + directionMargin : 0);
	const padR = $derived(reach ? right + directionMargin : 0);

	// Where the pointer is, for the hover bend, in the orb's own CSS px:
	// desktop only (a fine pointer that hovers), never with reduced motion.
	let pointer = { x: 0, y: 0, over: false };
	const bendOn = $derived(inputs.bend > 0 && !reduced);
	$effect(() => {
		const canvas = ref;
		if (!bendOn || !canvas || typeof matchMedia !== "function") return;
		if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		const move = (e: PointerEvent) => {
			if (e.pointerType === "touch") return;
			const r = canvas.getBoundingClientRect();
			// the canvas may be scaled by an ancestor's transform
			const k = (size + padL + padR) / (r.width || 1);
			pointer = { x: (e.clientX - r.left) * k - padL, y: (e.clientY - r.top) * k, over: true };
		};
		const leave = () => {
			pointer.over = false;
		};
		window.addEventListener("pointermove", move, { passive: true });
		document.documentElement.addEventListener("pointerleave", leave);
		return () => {
			window.removeEventListener("pointermove", move);
			document.documentElement.removeEventListener("pointerleave", leave);
			pointer.over = false;
		};
	});

	// A stream gets its own analyser, released when the stream goes.
	let ownAnalyser: AnalyserNode | null = null;
	$effect(() => {
		if (!stream) return;
		const lease = acquireAnalyser(stream);
		ownAnalyser = lease?.analyser ?? null;
		return () => {
			ownAnalyser = null;
			lease?.release();
		};
	});

	$effect(() => {
		const canvas = ref;
		if (!canvas) return;
		const dpr = Math.min(2, (typeof devicePixelRatio !== "undefined" && devicePixelRatio) || 1);
		canvas.width = Math.round((size + padL + padR) * dpr);
		canvas.height = Math.round(size * dpr);
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const preset = resolvePreset(type, size, dots, dotSize);
		// raw overrides land last, over everything the preset and multipliers set
		const opts = optsKey ? { ...preset.opts, ...untrack(() => optsOverride) } : preset.opts;
		const frameFn = customFrame ?? preset.frame;
		const tint = parseTint(color);
		const substrate = dark;
		const rate = preset.speed * speed;

		// the bounce off the edge chases how hard the last frame pressed on it
		const bounce = new EdgeBounce();
		let press = 0;
		// the hover bend, eased in as the pointer nears the rim and out as it
		// leaves, toward a pointer position that is eased too
		let bend = 0;
		let bx = size / 2;
		let by = size / 2;

		const draw = (voice: VoiceInput, glow: OrbGlow, dt: number) => {
			ctx.setTransform(dpr, 0, 0, dpr, padL * dpr, 0);
			ctx.clearRect(-padL, 0, size + padL + padR, size);
			// lean toward where the voice comes from, after the geometry
			const hit = paused || reduced ? 0 : bounce.step(press, dt);
			let frame = leanFrame(
				frameFn(size, follower.t, voice, opts),
				voice.pan,
				size,
				inputs.lean,
				[left, right],
				hit
			);
			press = frame.contact?.press ?? 0;
			// then bend toward the pointer on hover, while no voice moves the
			// orb: waiting or processing
			const strength = inputs.bend;
			if (strength > 0) {
				const p = pointer;
				const R = bendRadius(frame, size);
				const quiet = inputs.state === "idle" || inputs.state === "processing";
				const near =
					p.over && quiet && !paused && !reduced
						? bendReach(Math.hypot(p.x - size / 2, p.y - size / 2) - R, R)
						: 0;
				bend += (near - bend) * (1 - Math.exp(-dt / 0.14));
				// a fresh approach starts where the pointer is, not from the middle
				const follow = bend < 0.01 ? 1 : 1 - Math.exp(-dt / 0.05);
				bx += (p.x - bx) * follow;
				by += (p.y - by) * follow;
				if (bend > 0.002) frame = bendFrame(frame, size, { x: bx, y: by, amount: bend * strength });
			}
			// On the ink types the emotion *is* the colour: the gradient runs from
			// the neutral ink into the emotion's hue, fading in and crossfading as
			// the glow follower eases. A fixed accent, if set, holds the colour
			// without one. With neither, the orb stays neutral. The gradient turns
			// slowly on the orb's own clock, so it never jumps.
			const c = inputs.colors;
			const e = glow.amount;
			const base = c.accent;
			const hue = base
				? {
						r: base.r + (glow.r - base.r) * e,
						g: base.g + (glow.g - base.g) * e,
						b: base.b + (glow.b - base.b) * e,
					}
				: { r: glow.r, g: glow.g, b: glow.b };
			const colors = {
				...c,
				accent: hue,
				saturation: c.saturation * (base ? 1 : e),
				angle: c.angle + c.spin * follower.clock,
			};
			// luminous frames keep the emotion as a shift of their own spectrum,
			// tubes as a wash over their greys
			paintFrame(ctx, frame, substrate, tint, frame.light || frame.tube ? glow : undefined, colors);
		};

		// the room from the orb's box to the edges of the viewport, checked every
		// half second; a change re-sizes the canvas
		let lastMeasure = -Infinity;
		const measure = (now: number) => {
			if (!reach || now - lastMeasure < 500) return;
			lastMeasure = now;
			const box = canvas.getBoundingClientRect().left + padL;
			// the screen's edges, or the bounding element's
			const bounds = inputs.bounds;
			const within = (
				bounds && "current" in bounds ? bounds.current : bounds
			)?.getBoundingClientRect();
			const lo = within ? within.left : 0;
			const hi = within ? within.right : document.documentElement.clientWidth;
			// the lean stops short of those edges by the margin
			const next: [number, number] = [
				Math.max(0, Math.floor(box - lo - directionMargin)),
				Math.max(0, Math.floor(hi - box - size - directionMargin)),
			];
			if (Math.abs(room[0] - next[0]) > 1 || Math.abs(room[1] - next[1]) > 1) room = next;
		};

		let lastStep = 0;
		const step = (now: number) => {
			measure(now);
			const dt = lastStep ? Math.min(0.05, (now - lastStep) / 1000) : 1 / 60;
			lastStep = now;
			const src = inputs;
			// waiting and processing do not listen, whatever is attached
			const hears = src.state === "listening" || src.state === "speaking";
			const node = ownAnalyser ?? src.analyser ?? null;
			if (!hears) follower.readSilence();
			else if (node) follower.readAnalyser(node, src.sensitivity * preset.gain, dt);
			else if (src.level != null) {
				follower.readLevel(
					typeof src.level === "function" ? src.level() : src.level,
					src.sensitivity * preset.gain
				);
			} else follower.readSilence();
			const voice = follower.step(
				dt,
				{
					sensitivity: src.sensitivity,
					threshold: src.threshold,
					attack: src.attack,
					release: src.release,
					idle: src.idle,
					driveGain: preset.driveGain * src.voiceSpeed,
					calm: src.calm,
					rate,
					processing: src.state === "processing",
					direction: typeof src.direction === "function" ? src.direction() : (src.direction ?? 0),
				},
				reduced
			);
			src.onLevel?.(voice.level);
			// a still orb (paused, or reduced motion) shows the emotion at once
			const glow = glower.step(dt, src.emotionTint, follower.clock, size, paused || reduced);
			draw(voice, glow, dt);
		};

		// Live getters and callback reads must not become loop dependencies.
		// A still frame also needs to repaint when its palette changes.
		const still = paused || (reduced && !hasSource);
		if (paused || reduced) {
			void emotionTint;
			void colors;
		}
		untrack(() => step(performance.now()));
		if (still) return;

		let raf = 0;
		let running = false;
		let lastPaint = 0;
		const loop = (now: number) => {
			if (!running) return;
			raf = requestAnimationFrame(loop);
			if (now - lastPaint < FRAME_MS) return;
			lastPaint = now;
			step(now);
		};
		const start = () => {
			if (running) return;
			running = true;
			// the gap while stopped is not time the orb lived through
			lastStep = 0;
			raf = requestAnimationFrame(loop);
		};
		const stop = () => {
			running = false;
			cancelAnimationFrame(raf);
		};

		// pause offscreen + on hidden tabs — free when not visible
		let visible = true;
		const io =
			typeof IntersectionObserver !== "undefined"
				? new IntersectionObserver(([entry]) => {
						visible = entry.isIntersecting;
						if (visible && document.visibilityState !== "hidden") start();
						else stop();
					})
				: null;
		io?.observe(canvas);
		const onVis = () => {
			if (document.visibilityState === "hidden") stop();
			else if (visible) start();
		};
		document.addEventListener("visibilitychange", onVis);
		if (!io) start();

		return () => {
			stop();
			io?.disconnect();
			document.removeEventListener("visibilitychange", onVis);
		};
	});
</script>

<canvas
	bind:this={ref}
	role="img"
	aria-label={ariaLabel ?? LABELS[orbState]}
	style={`width:${size + padL + padR}px;height:${size}px;display:block;margin-left:${-padL}px;margin-right:${-padR}px;${style ?? ""}`}
	{...rest}
></canvas>
