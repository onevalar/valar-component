<script lang="ts">
	import { untrack } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { generateBeamCSS, getPulseDriverConfig, sizePresets, sizeThemePresets } from './styles.js';
	import { registerPulseInstance } from './pulseDriver.js';
	import type { BorderBeamProps } from './types.js';
	import type { DitherConfig, DitherController, MoodWeights } from './dither/index.js';

	const id = $props.id();
	let ref = $state<HTMLDivElement | null>(null);
	let {
		children, ref: externalRef = $bindable(null), size = 'md', look = 'glow', mood, done = false, success,
		colorVariant = 'colorful', theme = 'dark', staticColors = false, duration, active = true,
		borderRadius, brightness, saturation, hueRange = 30, glowSize = 1, strength = 1,
		class: className, className: legacyClass, css, onActivate, onDeactivate, onanimationend, ...rest
	}: BorderBeamProps = $props();

	const dark = new MediaQuery('prefers-color-scheme: dark', true);
	// Hydrate the server's dark fallback before applying the system preference.
	let systemDark = $state(true);
	$effect(() => { systemDark = dark.current; });
	const resolved = $derived(theme === 'auto' ? systemDark ? 'dark' : 'light' : theme);
	const palette = $derived(sizeThemePresets[size][resolved]);
	const pulse = $derived(size === 'pulse-inner' || size === 'pulse-outside');
	const dither = $derived(look === 'dither');
	const wantActive = $derived(active && (dither || !done));
	let phase = $state<'active' | 'fading' | 'off'>(untrack(() => wantActive) ? 'active' : 'off');
	let visible = $state(true);
	let detected = $state<number>();
	let scaleX = $state(1);
	let scaleY = $state(1);

	$effect(() => {
		if (phase === 'off' && wantActive) phase = 'active';
		else if (phase === 'active' && !wantActive) phase = 'fading';
		else if (phase === 'fading' && dither) {
			phase = 'off';
			untrack(() => onDeactivate?.());
		}
	});

	function animationEnd(event: AnimationEvent & { currentTarget: HTMLDivElement }) {
		if (event.animationName.includes('fade-out')) {
			phase = 'off';
			onDeactivate?.();
		} else if (event.animationName.includes('fade-in')) onActivate?.();
		onanimationend?.(event);
	}

	$effect(() => {
		if (!ref || typeof IntersectionObserver === 'undefined') return;
		const observer = new IntersectionObserver(entries => {
			for (const entry of entries) visible = entry.isIntersecting;
		}, { rootMargin: '256px' });
		observer.observe(ref);
		return () => observer.disconnect();
	});

	$effect(() => {
		const host = ref;
		const outside = size === 'pulse-outside';
		const auto = borderRadius == null;
		if (!host || (!auto && !outside)) return;
		const scale = (value: number) => +Math.max(0.35, Math.min(4, value)).toFixed(3);
		const resize = outside && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
		function measure() {
			const child = host?.firstElementChild;
			if (!child) return;
			if (auto) {
				const radius = parseFloat(getComputedStyle(child).borderTopLeftRadius);
				if (radius > 0) detected = radius;
			}
			if (outside) {
				const { width, height } = child.getBoundingClientRect();
				if (!width || !height) return;
				scaleX = scale(width / 350);
				scaleY = scale(height / 140);
			}
		}
		const mutation = new MutationObserver(observe);
		function observe() {
			if (!host) return;
			resize?.disconnect();
			mutation.disconnect();
			mutation.observe(host, { childList: true });
			if (host.firstElementChild) {
				resize?.observe(host.firstElementChild);
				if (auto) mutation.observe(host.firstElementChild, { attributeFilter: ['style', 'class'] });
			}
			measure();
		}
		observe();
		return () => { mutation.disconnect(); resize?.disconnect(); };
	});

	const radius = $derived(borderRadius ?? detected ?? sizePresets[size].borderRadius);
	const seconds = $derived(duration ?? (size === 'line' ? 3.1 : pulse ? 2.3 : 1.96));
	const hue = $derived(size === 'line' ? Math.min(hueRange, 13) : hueRange);
	const fixed = $derived(colorVariant === 'mono' || staticColors);
	const sheet = $derived(dither
		? `[data-beam="${id}"] { position: relative; border-radius: ${radius}px; isolation: isolate; overflow: ${size === 'pulse-outside' || success ? 'visible' : 'hidden'}; }`
		: generateBeamCSS({
			...palette, id, size, colorVariant, glowSize, theme: resolved, borderRadius: radius,
			borderWidth: sizePresets[size].borderWidth, duration: seconds, staticColors: fixed,
			brightness: brightness ?? palette.brightness ?? 1.3,
			saturation: saturation ?? palette.saturation, hueRange: hue,
		}));
	// Keep the stylesheet as raw CSS, including selectors using >, even during SSR.
	const stylesheet = $derived((sheet + (css ? '\n' + css.replaceAll('{id}', id) : '')).replace(/<\/style/gi, '<\\/style'));

	$effect(() => {
		if (!ref || !pulse || dither || phase === 'off' || !visible || prefersReducedMotion.current) return;
		const config = getPulseDriverConfig(size, resolved, seconds, hue, fixed, id);
		if (config) return registerPulseInstance(ref, config);
	});

	const config = $derived<DitherConfig>({ size, theme: resolved, colorVariant, strength, duration, done, success });
	const target = $derived.by<MoodWeights>(() => {
		const reading = mood && typeof mood === 'object' ? mood : { mood, reaction: 1 };
		const amount = Math.max(0, Math.min(1, reading.reaction ?? 1));
		return {
			confused: reading.mood === 'lost' || reading.mood === 'confused' ? amount : 0,
			frustrated: reading.mood === 'frustrated' ? amount : 0,
		};
	});
	let controller: DitherController | undefined;
	$effect(() => {
		const host = ref;
		if (!host || !dither || phase !== 'active') return;
		let cancelled = false;
		let timer: number;
		import('./dither/index.js').then(({ createDither }) => {
			if (cancelled) return;
			controller = createDither(host, config, target);
			timer = window.setTimeout(() => onActivate?.(), 600);
		});
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
			controller?.destroy();
			controller = undefined;
		};
	});
	// Read props even before the dynamic import resolves, without tracking plugin code.
	$effect(() => {
		const next = config;
		untrack(() => controller?.update(next));
	});
	$effect(() => {
		const next = target;
		untrack(() => controller?.setMood(next));
	});
</script>

<svelte:head>{@html `<style>${stylesheet}</style>`}</svelte:head>
<div
	{...rest}
	bind:this={() => ref, (node) => { ref = externalRef = node; }}
	class={className ?? legacyClass}
	data-beam={id}
	data-look={dither ? 'dither' : undefined}
	data-active={phase === 'active' ? '' : undefined}
	data-fading={phase === 'fading' ? '' : undefined}
	data-paused={phase === 'active' && !visible ? '' : undefined}
	style:--beam-strength={Math.max(0, Math.min(1, strength))}
	style:--pulse-glow-sx={size === 'pulse-outside' ? scaleX : undefined}
	style:--pulse-glow-sy={size === 'pulse-outside' ? scaleY : undefined}
	onanimationend={animationEnd}
>
	{@render children()}
	{#if !dither}<div data-beam-bloom></div>{/if}
</div>
