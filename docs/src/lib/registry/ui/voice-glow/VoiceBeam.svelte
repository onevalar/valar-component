<script module lang="ts">
	import type { VoiceBeamProps } from "./types.js";
	import { themePresets, voicePalettes, generateVoiceBeamCSS } from "./styles.js";
	import {
		registerVoiceInstance,
		releaseVoicePixels,
		resetVoiceLevel,
		summonVoicePixels,
		type VoiceDriverConfig,
	} from "./voiceDriver.js";
	import {
		pixelDomeDefault,
		pixelDustDefault,
		pixelGlowDefault,
		resolveVoiceDefaults,
		resolveVoiceStyle,
	} from "./presets.js";
	import { parseRgb, toTriple } from "./color.js";

	/** Band colour defaults per theme, as `r, g, b` triples. */
	const BAND_COLORS = {
		dark: {
			core: "255, 255, 255",
			above: "255, 70, 80",
			mid: "90, 255, 150",
			below: "80, 140, 255",
		},
		light: {
			core: "197, 139, 255",
			above: "255, 122, 182",
			mid: "126, 196, 255",
			below: "45, 255, 171",
		},
	} as const;

	const BORDER_WIDTH = 1;
	const DEFAULT_RADIUS = 16;

	/* WebKit (Safari) evaluates SVG filters on HTML content on the CPU every
   paint, which on a phone-sized host drops the frame rate by an order of
   magnitude, so the displacement warp is off there above this host area:
   a chat input (~39k px²) or a pill keeps it, the phone crop (~97k px²)
   and any real screen do not. Its 2D canvas also has no \`filter\`, so the
   band's blur is done in CSS on two canvases instead (the ridge and its
   wider halo), keeping Chromium's look. The half-resolution soft layers
   are explicit (a per-layer factor on every length, not \`zoom\`), so they
   run on every engine; Safari 18 rasters them pre-scale as Chromium does. */
	const WEBKIT_WARP_MAX_AREA = 60_000;
	// Every iOS browser is WebKit whatever its name (CriOS, FxiOS); only
	// desktop Blink carries "Chrome/".
	const IS_WEBKIT =
		typeof navigator !== "undefined" &&
		/AppleWebKit/.test(navigator.userAgent) &&
		!/Chrome\/|Chromium\/|Edg\/|OPR\//.test(navigator.userAgent);
	const CANVAS_FILTER = (() => {
		if (typeof document === "undefined") return true;
		const ctx = document.createElement("canvas").getContext("2d");
		return !!ctx && typeof (ctx as { filter?: unknown }).filter === "string";
	})();

	/* Mosaic, dots and lines moved to Libraries Pro in 0.5.0 as look objects;
   their old names draw the glow. Said once per name, not every render. */
	const warnedLooks = new Set<string>();
	function warnLook(name: string): void {
		if (warnedLooks.has(name) || typeof console === "undefined") return;
		warnedLooks.add(name);
		console.warn(
			`voice-glow: look="${name}" is not built in; drawing the glow. Built in: "glow", "dither". ` +
				(name === "mosaic" || name === "dots" || name === "lines"
					? "Mosaic, dots and lines are Libraries Pro looks since 0.5.0: pass the look object (look={mosaic})."
					: "Other looks plug in as objects (VoiceLook).")
		);
	}
</script>

<script lang="ts">
	import { untrack } from "svelte";
	import { prefersReducedMotion } from "svelte/motion";
	import { MediaQuery } from "svelte/reactivity";

	let ref = $state<HTMLDivElement | null>(null);
	let {
		children,
		ref: externalRef = $bindable(),
		class: classValue,
		type = "default",
		look: lookProp = "glow",
		pixelSize: pixelSizeProp,
		pixelGlow: pixelGlowProp,
		pixelDust: pixelDustProp,
		pixelDome: pixelDomeProp,
		pixelMagnet: pixelMagnetProp,
		pixelExitTarget,
		dotSize = 1,
		dotGap = 1,
		dotShape = "round",
		lineWidth = 1,
		lineGap = 1,
		linePattern = "rows",
		seeThrough = false,
		texture = 0.6,
		gravity = 1,
		surfaceHeight = 1,
		surfaceCurve = 1,
		surfaceTail = 0,
		surfaceTailPosition = 0.6,
		surfaceTailCurve = 2.4,
		surfaceFade = 0.2,
		scale: scaleProp,
		stream = null,
		level = 0,
		sensitivity = 3.1,
		threshold = 0.015,
		attack = 0.325,
		release = 0.86,
		idle: idleProp,
		breatheDuration = 5.2,
		reach: reachProp,
		spread: spreadProp,
		bands = true,
		flow: flowProp,
		motion = null,
		colorVariant = "colorful",
		colors,
		tint,
		tintAmount = 1,
		bandColors,
		theme = "dark",
		staticColors = false,
		hueRange: hueRangeProp,
		hueDuration: hueDurationProp,
		active = true,
		paused = false,
		borderRadius: customBorderRadius,
		brightness: brightnessProp,
		saturation: saturationProp,
		glowSize: glowSizeProp,
		strokeOpacity: strokeOpacityProp,
		innerOpacity: innerOpacityProp,
		bloomOpacity: bloomOpacityProp,
		bend: bendProp,
		bandStrength: bandStrengthProp,
		bandWidth: bandWidthProp,
		bandPosition: bandPositionProp,
		bandCurve: bandCurveProp,
		bandSpread: bandSpreadProp,
		bandSkew: bandSkewProp,
		bandOffset: bandOffsetProp,
		bandTail: bandTailProp,
		bandTailPosition: bandTailPositionProp,
		bandTailCurve: bandTailCurveProp,
		bandTailOverflow: bandTailOverflowProp,
		bandAberration: bandAberrationProp,
		distortion: distortionProp,
		distortionDetail: distortionDetailProp,
		glowWidth: glowWidthProp,
		glowHeight: glowHeightProp,
		lobeSpacing: lobeSpacingProp,
		rangeWidth: rangeWidthProp,
		rangeHeight: rangeHeightProp,
		softness: softnessProp,
		coreSize: coreSizeProp,
		coreLight: coreLightProp,
		coreLightWidth: coreLightWidthProp,
		coreLightHeight: coreLightHeightProp,
		strokeScale: strokeScaleProp,
		innerScale: innerScaleProp,
		innerHeight: innerHeightProp,
		bloomScale: bloomScaleProp,
		bloomHeight: bloomHeightProp,
		strength: strengthProp,
		className,
		style,
		css: extraCss,
		onLevel,
		onActivate,
		onDeactivate,
		onanimationend: consumerOnAnimationEnd,
		...props
	}: VoiceBeamProps = $props();

	const id = $props.id();
	const systemDark = new MediaQuery("(prefers-color-scheme: dark)", true);
	// Match the server's dark stylesheet until the host is mounted.
	const resolvedTheme = $derived(
		theme === "auto" ? (!ref || systemDark.current ? "dark" : "light") : theme
	);
	const reducedMotion = $derived(prefersReducedMotion.current);
	let hostArea = $state(0);
	let detectedRadius = $state<number | null>(null);
	let isActive = $state(untrack(() => active));
	let isFading = $state(false);
	let isVisible = $state(true);

	// The type preset supplies the geometry defaults; an explicit prop
	// wins; `scale` then multiplies every pixel dimension as one.
	// The pixel looks carry their own tuning on top of the type's.
	// A look plugs in as an object (look.ts); the built-in ones are names,
	// and a name this build does not have is the glow.
	const lookPlugin = $derived(typeof lookProp === "object" && lookProp !== null ? lookProp : null);
	const look = $derived(lookPlugin ? lookPlugin.name : lookProp === "dither" ? "dither" : "glow");
	$effect(() => {
		if (!lookPlugin && lookProp !== look) warnLook(String(lookProp));
	});
	const d = $derived(resolveVoiceDefaults(type, resolvedTheme, lookPlugin ?? look));
	const sc = $derived(Math.max(0.05, scaleProp ?? d.scale));
	const glowSize = $derived(glowSizeProp ?? d.glowSize);
	const pixelSize = $derived(pixelSizeProp ?? d.pixelSize);
	const pixelMagnet = $derived(
		pixelMagnetProp ?? (lookPlugin?.kind === "pixel" ? (lookPlugin.magnet ?? 0.7) : 0.7)
	);
	const pixelGlow = $derived(pixelGlowProp ?? pixelGlowDefault(type, look));
	const pixelDust = $derived(pixelDustProp ?? pixelDustDefault(type));
	const pixelDome = $derived(pixelDomeProp ?? pixelDomeDefault(type));
	const strokeOpacityMul = $derived(strokeOpacityProp ?? d.strokeOpacity);
	const innerOpacityMul = $derived(innerOpacityProp ?? d.innerOpacity);
	const bloomOpacityMul = $derived(bloomOpacityProp ?? d.bloomOpacity);
	const idle = $derived(idleProp ?? d.idle);
	const reach = $derived(reachProp ?? d.reach);
	const spread = $derived(spreadProp ?? d.spread);
	const flow = $derived((flowProp ?? d.flow) * sc);
	const bend = $derived((bendProp ?? d.bend) * sc);
	const bandStrength = $derived(bandStrengthProp ?? d.bandStrength);
	const bandWidth = $derived((bandWidthProp ?? d.bandWidth) * sc);
	const bandPosition = $derived(bandPositionProp ?? d.bandPosition);
	const bandCurve = $derived(bandCurveProp ?? d.bandCurve);
	const bandSpread = $derived(bandSpreadProp ?? d.bandSpread);
	const bandSkew = $derived(bandSkewProp ?? d.bandSkew);
	const bandOffset = $derived((bandOffsetProp ?? d.bandOffset) * sc);
	const bandTail = $derived(bandTailProp ?? d.bandTail);
	const bandTailPosition = $derived(bandTailPositionProp ?? d.bandTailPosition);
	const bandTailCurve = $derived(bandTailCurveProp ?? d.bandTailCurve);
	const bandTailOverflow = $derived((bandTailOverflowProp ?? d.bandTailOverflow) * sc);
	const bandAberration = $derived(bandAberrationProp ?? d.bandAberration);
	const distortionBase = $derived(distortionProp ?? d.distortion);
	const distortionDetail = $derived((distortionDetailProp ?? d.distortionDetail) / sc);
	const glowWidth = $derived((glowWidthProp ?? d.glowWidth) * sc);
	const glowHeight = $derived((glowHeightProp ?? d.glowHeight) * sc);
	const lobeSpacing = $derived((lobeSpacingProp ?? d.lobeSpacing) * sc);
	const rangeWidth = $derived((rangeWidthProp ?? d.rangeWidth) * sc);
	const rangeHeight = $derived((rangeHeightProp ?? d.rangeHeight) * sc);
	const softness = $derived(softnessProp ?? d.softness);
	const coreSize = $derived((coreSizeProp ?? d.coreSize) * sc);
	const coreLight = $derived(Math.max(0, Math.min(3, coreLightProp ?? d.coreLight)));
	const coreLightWidth = $derived(coreLightWidthProp ?? d.coreLightWidth);
	const coreLightHeight = $derived(coreLightHeightProp ?? d.coreLightHeight);
	const strokeScale = $derived(strokeScaleProp ?? d.strokeScale);
	const innerScale = $derived(innerScaleProp ?? d.innerScale);
	const innerHeight = $derived(innerHeightProp ?? d.innerHeight);
	const bloomScale = $derived(bloomScaleProp ?? d.bloomScale);
	const bloomHeight = $derived(bloomHeightProp ?? d.bloomHeight);
	// A surface look paints its own canvas instead of the glow's layers.
	const isSurface = $derived(lookPlugin?.kind === "surface");
	// The dither and the plugged-in pixel looks: the glow itself, sampled onto the same canvas.
	const isPixel = $derived(look === "dither" || lookPlugin?.kind === "pixel");
	const onCanvas = $derived(isSurface || isPixel);
	const engine = $derived(isPixel ? "pixel" : isSurface ? "surface" : "glow");
	// The WebKit gate is about the SVG warp's cost; the surface has no warp.
	const distortion = $derived(
		onCanvas ? 0 : IS_WEBKIT && hostArea > WEBKIT_WARP_MAX_AREA ? 0 : distortionBase
	);
	const preset = $derived(themePresets[resolvedTheme]);
	const finalBorderRadius = $derived(customBorderRadius ?? detectedRadius ?? DEFAULT_RADIUS);
	const typeStyle = $derived(resolveVoiceStyle(type, resolvedTheme));
	const strength = $derived(strengthProp ?? typeStyle.strength ?? preset.strength ?? 1);
	const hueRange = $derived(hueRangeProp ?? preset.hueRange ?? 24);
	const hueDuration = $derived(hueDurationProp ?? preset.hueDuration ?? 12);
	const finalBrightness = $derived(brightnessProp ?? typeStyle.brightness ?? preset.brightness);
	const finalSaturation = $derived(saturationProp ?? typeStyle.saturation ?? preset.saturation);

	const cssStyles = $derived(
		generateVoiceBeamCSS({
			id,
			borderRadius: finalBorderRadius,
			borderWidth: BORDER_WIDTH,
			strokeOpacity: preset.strokeOpacity * strokeOpacityMul,
			innerOpacity: preset.innerOpacity * innerOpacityMul,
			bloomOpacity: preset.bloomOpacity * bloomOpacityMul,
			innerShadow: preset.innerShadow,
			colorVariant,
			colors,
			brightness: finalBrightness,
			saturation: finalSaturation,
			theme: resolvedTheme,
			hueBase: preset.hueBase ?? 0,
			glowSize: glowSize * sc,
			glowWidth,
			glowHeight,
			strokeScale,
			innerScale,
			innerHeight,
			bloomScale,
			bloomHeight,
			coreSize,
			coreLight,
			coreLightWidth,
			coreLightHeight,
			rangeWidth,
			rangeHeight,
			softness,
			distortion: distortion > 0,
			scale: sc,
			look: engine,
		})
	);
	const driverConfig = $derived<VoiceDriverConfig>({
		id,
		sensitivity: Math.max(0, sensitivity),
		threshold: Math.max(0, Math.min(0.95, threshold)),
		attack: Math.max(0, attack),
		release: Math.max(0, release),
		idle: Math.max(0, Math.min(1, idle)),
		breatheDuration: Math.max(0.2, breatheDuration),
		reach: Math.max(0, reach),
		spread: Math.max(0, spread),
		bands,
		flow,
		lobeSpacing: Math.max(0.1, lobeSpacing),
		bend: Math.max(0, bend),
		bandStrength: Math.max(0, bandStrength),
		bandWidth: Math.max(0, bandWidth),
		bandPosition: Math.max(0, bandPosition),
		bandCurve: Math.max(0.3, bandCurve),
		bandSpread: Math.max(0.05, bandSpread),
		bandSkew: Math.max(-0.9, Math.min(0.9, bandSkew)),
		bandOffset,
		bandTail: Math.max(0, Math.min(1.5, bandTail)),
		bandTailPosition: Math.max(0, Math.min(0.98, bandTailPosition)),
		bandTailCurve: Math.max(0.5, bandTailCurve),
		bandTailOverflow: Math.max(0, bandTailOverflow),
		bandAberration: Math.max(0, Math.min(1, bandAberration)),
		rangeWidth,
		rangeHeight,
		theme: resolvedTheme,
		tint: (tint && parseRgb(tint)) || null,
		tintAmount: Math.max(0, Math.min(1, tintAmount)),
		bandColors: {
			core: (bandColors?.core && toTriple(bandColors.core)) || BAND_COLORS[resolvedTheme].core,
			above: (bandColors?.above && toTriple(bandColors.above)) || BAND_COLORS[resolvedTheme].above,
			mid: (bandColors?.mid && toTriple(bandColors.mid)) || BAND_COLORS[resolvedTheme].mid,
			below: (bandColors?.below && toTriple(bandColors.below)) || BAND_COLORS[resolvedTheme].below,
		},
		distortion: Math.max(0, Math.min(1, distortion)),
		coreLight,
		scale: sc,
		radius: finalBorderRadius,
		hueRange: Math.max(0, hueRange),
		hueDuration: Math.max(0.5, hueDuration),
		staticColors: colorVariant === "mono" ? true : staticColors,
		reducedMotion,
		paused,
		look,
		lookPlugin,
		// The pixel looks paint the palette themselves: the variant's
		// colours with any custom ones in their slots, as the stylesheet has.
		palette: voicePalettes[colorVariant][resolvedTheme].map((c, i) => {
			const custom = colors?.[i];
			return (custom && parseRgb(custom)) || parseRgb(c) || [255, 255, 255];
		}),
		saturation: finalSaturation,
		hueBase: preset.hueBase ?? 0,
		pixelSize: Math.max(0.3, pixelSize),
		pixelGlow: Math.max(0, Math.min(1, pixelGlow)),
		pixelDust: Math.max(0, pixelDust),
		pixelDome: Math.max(0, pixelDome),
		pixelMagnet: Math.max(0, Math.min(1, pixelMagnet)),
		dotSize: Math.max(0.1, dotSize),
		dotGap: Math.max(0.3, dotGap),
		dotShape: dotShape === "square" ? "square" : "round",
		lineWidth: Math.max(0.05, lineWidth),
		lineGap: Math.max(0.3, lineGap),
		linePattern: linePattern === "columns" || linePattern === "grid" ? linePattern : "rows",
		seeThrough,
		texture: Math.max(0, Math.min(1, texture)),
		gravity: Math.max(0.05, gravity),
		surfaceHeight: Math.max(0.1, surfaceHeight),
		surfaceCurve: Math.max(-3, Math.min(5, surfaceCurve)),
		surfaceTail: Math.max(-2, Math.min(3, surfaceTail)),
		surfaceTailPosition: Math.max(0, Math.min(0.98, surfaceTailPosition)),
		surfaceTailCurve: Math.max(0.5, surfaceTailCurve),
		surfaceFade: Math.max(0, Math.min(1, surfaceFade)),
		layers: {
			glowWidth,
			glowHeight,
			innerScale,
			innerHeight,
			bloomScale,
			bloomHeight,
			strokeScale,
			softness,
			coreSize,
			innerOpacity: innerOpacityMul,
			bloomOpacity: bloomOpacityMul,
			strokeOpacity: strokeOpacityMul,
			brightness: finalBrightness,
		},
	});

	$effect(() => {
		const el = ref;
		if (!IS_WEBKIT || !el) return;
		const measure = () => {
			hostArea = el.clientWidth * el.clientHeight;
		};
		measure();
		if (typeof ResizeObserver === "undefined") return;
		const observer = new ResizeObserver(measure);
		observer.observe(el);
		return () => observer.disconnect();
	});

	$effect(() => {
		const el = ref;
		if (customBorderRadius != null || !el) return;
		const detect = () => {
			const child = el.firstElementChild;
			if (!child) return;
			const radius = parseFloat(getComputedStyle(child).borderTopLeftRadius);
			if (radius > 0) detectedRadius = radius;
		};
		detect();
		const observer = new MutationObserver(detect);
		observer.observe(el, { childList: true });
		return () => observer.disconnect();
	});

	$effect(() => {
		if (!ref || typeof IntersectionObserver === "undefined") return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) isVisible = entry.isIntersecting;
			},
			{ rootMargin: "256px" }
		);
		observer.observe(ref);
		return () => observer.disconnect();
	});

	// Launch particles before the old canvas registration is torn down.
	let wasActive = untrack(() => active);
	$effect.pre(() => {
		if (active === wasActive) return;
		wasActive = active;
		const el = ref;
		if (!el) return;
		if (active) resetVoiceLevel(el);
		if (!isPixel || !pixelExitTarget) return;
		const host = el.getBoundingClientRect();
		const t = pixelExitTarget.getBoundingClientRect();
		const point = {
			x: t.left + t.width / 2 - host.left,
			y: t.top + t.height / 2 - host.top,
			w: t.width,
			h: t.height,
		};
		if (!active) releaseVoicePixels(el, point);
		else if (!reducedMotion) {
			summonVoicePixels(el, point);
			el.setAttribute("data-arriving", "");
			const timer = window.setTimeout(() => el.removeAttribute("data-arriving"), 1200);
			return () => {
				window.clearTimeout(timer);
				el.removeAttribute("data-arriving");
			};
		}
	});

	$effect(() => {
		if (isFading) return;
		if (active) isActive = true;
		else if (isActive) isFading = true;
	});

	const handleAnimationEnd: NonNullable<VoiceBeamProps["onanimationend"]> = (event) => {
		if (event.animationName.includes("fade-out")) {
			isActive = false;
			isFading = false;
			onDeactivate?.();
		} else if (event.animationName.includes("fade-in")) {
			onActivate?.();
		}
		consumerOnAnimationEnd?.(event);
	};

	$effect(() => {
		if (!ref || !isActive || !isVisible) return;
		const getLevel = () => (typeof level === "function" ? level() : level);
		const getMotion = () => (typeof motion === "function" ? motion() : motion);
		return registerVoiceInstance(ref, driverConfig, { stream, getLevel, getMotion }, (value) =>
			onLevel?.(value)
		);
	});

	const stylesheet = $derived(
		extraCss ? `${cssStyles}\n${extraCss.split("{id}").join(id)}` : cssStyles
	);
	// A style element is raw text, including during SSR. Keep CSS syntax such
	// as <number> intact while preventing a closing tag from ending the sheet.
	const styleTag = $derived(`<style>${stylesheet.replace(/<\/style/gi, "<\\/style")}</style>`);
</script>

{@html styleTag}
<div
	{...props}
	bind:this={() => ref, (node) => { ref = externalRef = node; }}
	data-voice-beam={id}
	data-voice-type={type}
	data-voice-look={look}
	data-voice-halfres=""
	data-active={isActive && !isFading ? "" : undefined}
	data-fading={isFading ? "" : undefined}
	data-paused={isActive && !isFading && (!isVisible || paused) ? "" : undefined}
	data-listening={stream ? "" : undefined}
	class={[className, classValue]}
	{style}
	style:--voice-strength={Math.max(0, Math.min(1, strength))}
	onanimationend={handleAnimationEnd}
>
	{@render children?.()}
	{#if isPixel}<canvas data-voice-beam-pixel-glow aria-hidden="true"></canvas>{/if}
	{#if onCanvas}
		<canvas data-voice-beam-surface aria-hidden="true"></canvas>
		{#if isPixel}<canvas data-voice-beam-flyers aria-hidden="true"></canvas>{/if}
	{:else}
		<div data-voice-beam-bloom></div>
		{#if distortion > 0}
			<div data-voice-beam-warp="inner"></div>
			<div data-voice-beam-warp="bloom"></div>
		{/if}
		{#if ref && !CANVAS_FILTER}<canvas data-voice-beam-band-halo aria-hidden="true"></canvas>{/if}
		<canvas data-voice-beam-band aria-hidden="true"></canvas>
		{#if coreLight > 0}<div data-voice-beam-core><div></div></div>{/if}
		{#if distortion > 0}
			<svg aria-hidden="true" width="0" height="0" style="position:absolute;pointer-events:none">
				<filter
					id={`vb-distort-${id}`}
					x="-20%"
					y="-20%"
					width="140%"
					height="140%"
					color-interpolation-filters="sRGB"
				>
					<feTurbulence
						type="fractalNoise"
						baseFrequency={`${(0.012 * distortionDetail).toFixed(4)} ${(0.05 * distortionDetail).toFixed(4)}`}
						numOctaves={2}
						seed={7}
						result="noise"
					/>
					<feOffset in="noise" dx="0" dy="0" result="moved" />
					<feColorMatrix
						in="moved"
						type="matrix"
						values="1 0 0 0 0  0 0 0 0 0.5  0 0 0 0 0  0 0 0 0 1"
						result="map"
					/>
					<feDisplacementMap
						in="SourceGraphic"
						in2="map"
						scale={0}
						xChannelSelector="R"
						yChannelSelector="G"
					/>
				</filter>
			</svg>
		{/if}
	{/if}
</div>
