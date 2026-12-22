<script lang="ts">
	import { onMount, untrack } from "svelte";
	import {
		createCycle,
		createInstance,
		createReveal,
		destroyInstance,
		renderInstanceOnce,
		samplePaletteFromCanvas,
		setInstanceCardBg,
		setInstanceColors,
		setInstancePaused,
		setInstancePixelScale,
		setInstancePreset,
		setInstanceSpeed,
		setInstanceStrength,
		setInstanceVisible,
		setSharedFragmentShader,
		updateInstanceSize,
		type Cycle,
		type SampledPalette,
	} from "./engine/index.js";
	import { PRESETS, type PresetTheme } from "./presets/index.js";
	import type {
		ImageGenerationHandle,
		ImageGenerationPreset,
		ImageGenerationProps,
	} from "./types.js";

	let {
		children,
		preset = "pixels-organic",
		theme = "auto",
		strength = 1,
		speed = 1,
		pixelScale = 1,
		cardBg,
		colors,
		images,
		autoReveal = false,
		revealDelayRange = [2, 4],
		revealInitialDelay,
		revealHoldMs = 2000,
		revealFadeOutMs = 300,
		borderRadius,
		paused = false,
		fragmentShader,
		onCycle,
		excludeSrcs,
		class: rootClass,
		className,
		style,
		...rest
	}: ImageGenerationProps = $props();

	let root = $state<HTMLDivElement | null>(null);
	export { root as element };
	let shader: HTMLCanvasElement;
	let overlay: HTMLCanvasElement;
	let content: HTMLDivElement;
	let cycle: Cycle | null = null;
	// A spread update can invalidate all props. Only restart on an actual flag change.
	const automatic = $derived(autoReveal);
	let detected = $state<PresetTheme>("dark");
	let resolved = $derived(theme === "auto" ? detected : theme);
	let mode = $derived(PRESETS[preset].modes[resolved]);
	let tint = $state.raw<SampledPalette | null>(null);
	let churn = $state<ImageGenerationPreset | null>(null);
	let pool = $derived(!images ? [] : typeof images === "string" ? [images] : images.slice());
	let radius = $state<number>();

	$effect(() => {
		if (theme !== "auto") return;
		const html = document.documentElement;
		const media = window.matchMedia?.("(prefers-color-scheme: dark)");
		function update() {
			const name = html.dataset.theme;
			if (name === "light" || name === "dark") detected = name;
			else if (html.classList.contains("dark")) detected = "dark";
			else if (html.classList.contains("light")) detected = "light";
			else {
				const scheme = html.style.colorScheme || getComputedStyle(html).colorScheme;
				detected =
					scheme === "dark" || scheme === "light"
						? scheme
						: media?.matches === false
							? "light"
							: "dark";
			}
		}
		update();
		media?.addEventListener("change", update);
		const observer = new MutationObserver(update);
		observer.observe(html, { attributes: true, attributeFilter: ["class", "style", "data-theme"] });
		return () => {
			media?.removeEventListener("change", update);
			observer.disconnect();
		};
	});

	export const triggerReveal: ImageGenerationHandle["triggerReveal"] = (options) =>
		cycle?.triggerOnce(options);
	export function triggerHide() {
		cycle?.triggerHide();
	}
	export function isImageActive() {
		return (cycle?.getPhase() ?? "idle") !== "idle";
	}
	export const triggerRegenerate: ImageGenerationHandle["triggerRegenerate"] = (options) => {
		if (!cycle || paused) return;
		const phase = cycle.getPhase();
		if (phase !== "reveal" && phase !== "visible") return;
		// Sweep has no pixel churn, so borrow a pixel preset until the next visible image.
		if (preset === "sweep-gradient") {
			churn = Math.random() < 0.5 ? "pixels-mechanic" : "pixels-organic";
		}
		if (options?.tintFromImage ?? true) {
			const palette = PRESETS[churn ?? preset].modes[resolved].colors;
			tint = samplePaletteFromCanvas(overlay, palette);
		}
		cycle.triggerBoil(
			options?.autoReveal === false ? undefined : { autoRevealAfterMs: options?.durationMs ?? 4000 }
		);
	};

	function initialDelayMs() {
		if (revealInitialDelay == null) return undefined;
		if (typeof revealInitialDelay === "number") return Math.max(0, revealInitialDelay) * 1000;
		const [a, b] = revealInitialDelay;
		const low = Math.max(0, Math.min(a, b));
		return (low + Math.random() * (Math.max(0, a, b) - low)) * 1000;
	}

	onMount(() => {
		if (!root) return;
		const host = root;
		const rect = host.getBoundingClientRect();
		let width = Math.max(1, Math.round(rect.width));
		let height = Math.max(1, Math.round(rect.height));
		const instance = createInstance({
			canvas: shader,
			cssWidth: width,
			cssHeight: height,
			preset: mode,
			strength,
			speed,
			pixelScale,
			cardBg,
		});
		const reveal = createReveal({
			canvas: overlay,
			cssWidth: width,
			cssHeight: height,
			shaderCanvas: shader,
		});
		instance.reveal = reveal;
		const scheduler = createCycle({
			reveal,
			images: pool,
			delayRange: revealDelayRange,
			holdMs: revealHoldMs,
			fadeOutMs: revealFadeOutMs,
			initialDelayMs: initialDelayMs(),
			excludeSrcs: () => excludeSrcs?.(),
			onPhase(event) {
				if (event.phase === "visible") {
					tint = null;
					churn = null;
				}
				onCycle?.(event);
			},
		});
		cycle = scheduler;

		$effect(() => {
			const override = fragmentShader;
			if (!override) return;
			setSharedFragmentShader(override);
			return () => setSharedFragmentShader(null);
		});
		$effect(() => {
			setInstancePreset(instance, churn ? PRESETS[churn].modes[resolved] : mode);
			setInstanceCardBg(instance, tint?.cardBg ?? cardBg ?? null);
			setInstanceColors(instance, tint?.colors ?? colors?.slice() ?? null);
			setInstancePixelScale(instance, pixelScale);
			setInstanceStrength(instance, strength);
			shader.style.opacity = String(Math.max(0, Math.min(1, strength)));
			untrack(() => renderInstanceOnce(instance));
		});
		$effect(() => setInstanceSpeed(instance, speed));
		$effect(() => scheduler.setImages(pool));
		$effect(() =>
			scheduler.setOptions({
				delayRange: revealDelayRange,
				holdMs: revealHoldMs,
				fadeOutMs: revealFadeOutMs,
			})
		);
		$effect(() => {
			setInstancePaused(instance, paused);
			scheduler.setPaused(paused);
		});
		$effect(() => {
			if (!automatic) return;
			// start emits idle synchronously. Reads in consumer callbacks must not restart the loop.
			untrack(() => {
				scheduler.start();
				scheduler.setPaused(paused);
			});
			return () => scheduler.stop();
		});

		$effect(() => {
			const explicit = borderRadius;
			let frame = 0;
			let child: Element | null;
			const resize = new ResizeObserver(schedule);
			const attributes = new MutationObserver(schedule);
			const replacement = new MutationObserver(schedule);
			function schedule() {
				if (!frame) frame = requestAnimationFrame(measure);
			}
			function measure() {
				frame = 0;
				if (child !== content.firstElementChild) {
					if (child) resize.unobserve(child);
					attributes.disconnect();
					child = content.firstElementChild;
					if (child) {
						resize.observe(child);
						attributes.observe(child, { attributes: true, attributeFilter: ["class", "style"] });
					}
				}
				const bounds = host.getBoundingClientRect();
				const w = Math.max(1, Math.round(bounds.width));
				const h = Math.max(1, Math.round(bounds.height));
				if (w !== width || h !== height) {
					width = w;
					height = h;
					updateInstanceSize(instance, w, h);
				}
				const corner = child && parseFloat(getComputedStyle(child).borderTopLeftRadius);
				radius =
					explicit ?? (corner || parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0);
			}
			resize.observe(host);
			replacement.observe(content, { childList: true });
			measure();
			return () => {
				if (frame) cancelAnimationFrame(frame);
				resize.disconnect();
				attributes.disconnect();
				replacement.disconnect();
			};
		});
		const visibility =
			typeof IntersectionObserver === "undefined"
				? null
				: new IntersectionObserver(
						(entries) => {
							for (const entry of entries) setInstanceVisible(instance, entry.isIntersecting);
						},
						{ rootMargin: "64px" }
					);
		visibility?.observe(host);
		return () => {
			visibility?.disconnect();
			cycle = null;
			scheduler.dispose();
			destroyInstance(instance);
		};
	});
</script>

<div
	{...rest}
	bind:this={root}
	class={["image-gen-root", className, rootClass]}
	data-preset={preset}
	data-theme={resolved}
	data-paused={paused ? "true" : undefined}
	style={`background:${tint?.cardBg ?? cardBg ?? mode.cardBg};${style ?? ""}`}
	style:--image-gen-radius={radius == null ? undefined : `${radius}px`}
	style:border-radius={radius == null ? undefined : `${radius}px`}
>
	<canvas bind:this={shader} class="image-gen-shader" aria-hidden="true"></canvas>
	<canvas bind:this={overlay} class="image-gen-overlay" aria-hidden="true"></canvas>
	<div bind:this={content} class="image-gen-child">{@render children()}</div>
</div>

<style>
	.image-gen-root {
		position: relative;
		display: inline-block;
		isolation: isolate;
		overflow: hidden;
		vertical-align: top;
		line-height: 0;
		flex: 0 0 auto;
	}
	.image-gen-root > canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		border-radius: inherit;
		display: block;
	}
	.image-gen-shader {
		z-index: 1;
	}
	.image-gen-overlay {
		z-index: 2;
	}
	.image-gen-child {
		position: relative;
		z-index: 0;
		display: block;
		line-height: normal;
	}
</style>
