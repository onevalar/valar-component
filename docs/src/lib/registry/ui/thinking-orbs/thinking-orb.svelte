<script lang="ts" module>
	import type { ThinkingOrbProps, OrbState } from './types.js';
	import { paintFrame, type OrbTint } from './engine/core.js';

	const labels: Record<OrbState, string> = {
		working: 'Working…', searching: 'Searching…', solving: 'Solving…',
		listening: 'Listening…', connecting: 'Connecting…', weaving: 'Weaving…',
		composing: 'Composing…', breathing: 'Thinking…', shaping: 'Shaping…',
	};

	function parseTint(color?: string): OrbTint | undefined {
		if (!color) return;
		const hex = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
		if (hex) {
			const h = hex[1];
			const n = parseInt(h.length === 3 ? h.replace(/./g, c => c + c) : h, 16);
			return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
		}
		const rgb = color.trim().match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
		if (rgb) return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
	}

	function ancestorTheme(node: Element | null): boolean | undefined {
		while (node) {
			const attr = node.getAttribute('data-theme');
			if (attr === 'dark' || attr === 'light') return attr === 'dark';
			if (node.classList.contains('dark')) return true;
			if (node.classList.contains('light')) return false;
			node = node.parentElement;
		}
	}
</script>

<script lang="ts">
	import { untrack } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { MediaQuery } from 'svelte/reactivity';
	import { scaleCounts, scaleRadii } from './engine/profiles.js';
	import { MODE_FRAMES } from './engine/registry.js';
	import { resolvePreset } from './presets.js';
	import { attachGravity } from './gravity.js';

	let {
		state: modeState = 'working', size = 64, theme = 'auto', speed = 1, paused = false,
		color, dots = 1, dotSize = 1, opts, frame, gravity, style, children, className,
		class: classes, 'aria-label': label, ...rest
	}: ThinkingOrbProps = $props();
	let canvas: HTMLCanvasElement;
	let inherited = $state<boolean>();
	const systemDark = new MediaQuery('prefers-color-scheme: dark', true);
	const dark = $derived(theme === 'auto' ? inherited ?? systemDark.current : theme === 'dark');

	$effect(() => {
		if (theme !== 'auto') return;
		const resolve = () => { inherited = ancestorTheme(canvas); };
		resolve();
		if (typeof MutationObserver === 'undefined') return;
		const observer = new MutationObserver(resolve);
		observer.observe(document.documentElement, { subtree: true, attributeFilter: ['class', 'data-theme'] });
		return () => observer.disconnect();
	});

	// Compare by content so equivalent inline objects don't reset the cursor or canvas.
	const gravityKey = $derived(gravity && JSON.stringify(gravity));
	const optsKey = $derived(opts && JSON.stringify(opts));
	$effect(() => {
		if (!gravityKey) return;
		const settings = untrack(() => gravity);
		if (settings) return attachGravity(canvas, settings);
	});

	$effect(() => {
		const side = size;
		const dpr = Math.min(2, window.devicePixelRatio || 1);
		canvas.width = canvas.height = Math.round(side * dpr);
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const preset = resolvePreset(modeState, side);
		let options = preset.opts;
		if (dots !== 1) options = scaleCounts(options, Math.max(0.1, dots));
		if (dotSize !== 1) options = scaleRadii(options, Math.max(0.1, dotSize));
		if (optsKey) options = { ...options, ...untrack(() => opts) };
		const geometry = frame ?? MODE_FRAMES[preset.mode];
		const tint = parseTint(color);
		const ink = dark;
		const rate = preset.speed * speed;
		const draw = (seconds: number) => {
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, side, side);
			paintFrame(ctx, geometry(side, seconds, options), ink, tint);
		};
		const reduced = prefersReducedMotion.current;
		untrack(() => draw(reduced ? 0.6 : performance.now() / 1000 * rate));
		if (reduced || paused) return;

		let raf: number | undefined;
		let visible = true;
		function loop() {
			draw(performance.now() / 1000 * rate);
			if (raf !== undefined) raf = requestAnimationFrame(loop);
		}
		function update() {
			if (!visible || document.visibilityState === 'hidden') {
				if (raf !== undefined) cancelAnimationFrame(raf);
				raf = undefined;
			} else if (raf === undefined) raf = requestAnimationFrame(loop);
		}
		const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			update();
		});
		observer?.observe(canvas);
		document.addEventListener('visibilitychange', update);
		if (!observer) update();
		return () => {
			visible = false;
			update();
			observer?.disconnect();
			document.removeEventListener('visibilitychange', update);
		};
	});
</script>

<canvas
	bind:this={canvas}
	role="img"
	aria-label={label ?? labels[modeState]}
	class={classes ?? className}
	style="width: {size}px; height: {size}px; display: block; {style ?? ''}"
	{...rest}
>{@render children?.()}</canvas>
