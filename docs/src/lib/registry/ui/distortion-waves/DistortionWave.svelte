<script module lang="ts">
	import { untrack, type Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import { WaveController, type PlayOptions, type WaveOptions } from "./controller.js";

	export interface DistortionWaveProps
		extends WaveOptions, Omit<HTMLAttributes<HTMLDivElement>, keyof WaveOptions> {
		/** Optional destination; omit to leave the original content in place. */
		revealedContent?: Snippet | null | false;
		/** Controls above both views, excluded from capture. */
		overlay?: Snippet | null | false;
	}

	export interface DistortionWaveHandle {
		play(options?: PlayOptions): void;
		reverse(): void;
		reset(): void;
		prepare(): Promise<void>;
		readonly element: HTMLDivElement | null;
		readonly controller: WaveController | null;
	}

	const layer = "grid-area:1 / 1;min-width:0;min-height:0;isolation:isolate";
	const hidden = `${layer};opacity:0;pointer-events:none`;
</script>

<script lang="ts">
	let {
		children, revealedContent, overlay, revealed, type, source, focus, waveStyle, palette,
		appearance, scale, cornerRadius, scrub, capture, live, prewarm, resolution,
		reducedMotion, onFinish, style, ...rest
	}: DistortionWaveProps = $props();

	// Only seed the DOM once. Subsequent crossfades belong to the controller.
	const startRevealed = untrack(() => !!revealed);
	let element = $state<HTMLDivElement | null>(null);
	let first = $state<HTMLDivElement>();
	let second = $state<HTMLDivElement | null>(null);
	let controller = $state.raw<WaveController | null>(null);
	export { element, controller };

	$effect(() => {
		if (!element || !first) return;
		const wave = new WaveController(element, first, untrack(() => second));
		controller = wave;
		return () => {
			wave.destroy();
			controller = null;
		};
	});

	$effect(() => {
		if (!controller) return;
		controller.setRevealedLayer(second);
		controller.update({
			revealed, type, source, focus, waveStyle: waveStyle && { ...waveStyle }, palette,
			appearance, scale, cornerRadius, scrub, capture, live, prewarm, resolution,
			reducedMotion, onFinish,
		});
	});

	export function play(options?: PlayOptions) {
		controller?.play(options);
	}
	export function reverse() {
		controller?.reverse();
	}
	export function reset() {
		controller?.reset();
	}
	export async function prepare() {
		await controller?.prepare();
	}
</script>

<div
	bind:this={element}
	data-distortion-wave=""
	{...rest}
	style="display:grid;isolation:isolate;{style ?? ''}"
>
	<div bind:this={first} data-dw-layer="content" style={revealedContent && startRevealed ? hidden : layer}>
		{@render children?.()}
	</div>
	{#if revealedContent}
		<div bind:this={second} data-dw-layer="revealed" style={startRevealed ? layer : hidden}>
			{@render revealedContent()}
		</div>
	{/if}
	{#if overlay}
		<div
			data-dw-layer="overlay"
			data-dw-skip=""
			style="grid-area:1 / 1;min-width:0;min-height:0;position:relative;z-index:2;pointer-events:none"
		>
			{@render overlay()}
		</div>
	{/if}
</div>

<style>
	/* Keep the canvas anchored when a new style string replaces the inline styles. */
	:where([data-distortion-wave]) {
		position: relative;
	}

	:where([data-dw-layer="overlay"]) > :global(*) {
		pointer-events: auto;
	}
</style>
