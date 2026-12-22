<script lang="ts">
	import { prefersReducedMotion } from "svelte/motion";
	import { useGooeyContext } from "./context.js";
	import { measureRadius, normalizeRadius, offsetTo, roundedRectPath } from "./geometry.js";
	import { easingFunction, resolveTransition } from "./spring.js";
	import type { LiquidItemProps } from "./tuning.js";

	let {
		x = 0,
		y = 0,
		scale = 1,
		transition = "smooth",
		delay = 0,
		radius,
		class: className,
		style,
		children,
	}: LiquidItemProps = $props();
	const ctx = useGooeyContext();
	let wrap: HTMLDivElement;
	let blob: SVGRectElement | SVGPathElement | undefined;
	let current: { x: number; y: number; s: number } | undefined;

	function paint(px: number, py: number, s: number) {
		current = { x: px, y: py, s };
		const transform = `translate(${px}px, ${py}px)` + (s !== 1 ? ` scale(${s})` : "");
		wrap.style.transform = transform;
		if (blob) blob.style.transform = transform;
	}

	$effect(() => {
		const { group, portal } = ctx;
		if (!group || !portal) return;
		const override =
			radius == null ? null : ([...normalizeRadius(radius)] as [number, number, number, number]);
		const measure = () => {
			const base = offsetTo(wrap, group);
			const w = wrap.offsetWidth;
			const h = wrap.offsetHeight;
			const r = override ?? measureRadius(wrap.firstElementChild ?? wrap, w, h);
			const ns = "http://www.w3.org/2000/svg";
			const next = r.every((v) => v === r[0])
				? document.createElementNS(ns, "rect")
				: document.createElementNS(ns, "path");
			if (next instanceof SVGRectElement) {
				next.setAttribute("x", String(base.x));
				next.setAttribute("y", String(base.y));
				next.setAttribute("width", String(w));
				next.setAttribute("height", String(h));
				next.setAttribute("rx", String(Math.max(0, Math.min(r[0], w / 2, h / 2))));
			} else {
				next.setAttribute("d", roundedRectPath(base.x, base.y, w, h, r));
			}
			next.style.cssText = "will-change:transform;transform-box:fill-box;transform-origin:center";
			next.style.transform = wrap.style.transform;
			if (blob) blob.replaceWith(next);
			else portal.append(next);
			blob = next;
		};
		measure();
		const observer = new ResizeObserver(measure);
		observer.observe(wrap);
		observer.observe(group);
		return () => {
			observer.disconnect();
			blob?.remove();
			blob = undefined;
		};
	});

	// A single RAF clock keeps content and silhouette together even when an
	// expensive filter stalls a frame. Retarget from the last painted value.
	const { duration, easing } = $derived(
		resolveTransition(transition, prefersReducedMotion.current)
	);
	$effect(() => {
		const from = current;
		const to = { x, y, s: scale };
		const ms = duration;
		const ease = easingFunction(easing);
		const start = performance.now() + delay;
		if (!from || ms <= 0 || (from.x === x && from.y === y && from.s === scale)) {
			paint(x, y, scale);
			return;
		}
		const tick = (now: number) => {
			const p = Math.min(1, Math.max(0, (now - start) / ms));
			const e = ease(p);
			paint(
				from.x + (to.x - from.x) * e,
				from.y + (to.y - from.y) * e,
				from.s + (to.s - from.s) * e
			);
			if (p < 1) raf = requestAnimationFrame(tick);
		};
		let raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	});
	// Svelte replaces the inline style string on updates; restore our transform.
	$effect(() => {
		void style;
		if (current) paint(current.x, current.y, current.s);
	});
</script>

<div
	bind:this={wrap}
	class={className}
	style="display:inline-block;{style ?? ''};will-change:transform"
>
	{@render children?.()}
</div>
