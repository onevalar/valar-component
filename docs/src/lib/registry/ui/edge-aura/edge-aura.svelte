<script lang="ts">
	import { untrack } from "svelte";
	import { cn } from "$lib/utils.js";
	import {
		mountAuraController,
		type AuraController,
		type EdgeAuraMode,
		type EdgeAuraState,
	} from "./controller.js";
	import type { EdgeAuraOptions, EdgeAuraPaletteStops } from "./engine.js";
	import type { EdgeAuraPaletteName } from "./palettes.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		mode = "container",
		state: auraState = "idle",
		palette = "valar",
		active = true,
		quiescentFps = 20,
		savedAt = 0,
		eventPrefix = "aura",
		kindleOrigin = null,
		options,
		class: className,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & {
		/** Mount surface: "container" fills parent rounded box; "viewport" pins to full window edges. */
		mode?: EdgeAuraMode;
		/** Activity state driving rotation speed and energy response. */
		state?: EdgeAuraState;
		/** Palette preset ("valar" default) or custom stop array. */
		palette?: EdgeAuraPaletteName | EdgeAuraPaletteStops;
		/** Whether the animation loop is active. */
		active?: boolean;
		/** Throttled FPS while idle; pass false to disable throttling. */
		quiescentFps?: number | false;
		/** Monotonic marker (e.g. Date.now()) triggering a save pulse when changed. */
		savedAt?: number;
		/** Window CustomEvent channel prefix (default "aura"). */
		eventPrefix?: string;
		/** Optional mount-time entrance wavefront origin. */
		kindleOrigin?: { x: number; y: number } | null;
		/** Advanced engine geometry, palette, motion, and input overrides. */
		options?: EdgeAuraOptions;
	} = $props();

	let canvasEl = $state<HTMLCanvasElement | null>(null);
	let controller: AuraController | null = null;

	export function kindle(x: number, y: number) {
		controller?.kindle(x, y);
	}

	// Bounds and noise phases are fixed when the engine is constructed.
	const seed = $derived(options?.seed);
	$effect(() => {
		void mode;
		void seed;
		if (!canvasEl) return;
		controller = mountAuraController(
			canvasEl,
			untrack(() => ({
				mode,
				state: auraState,
				palette,
				active,
				quiescentFps,
				savedAt,
				eventPrefix,
				kindleOrigin,
				options,
			}))
		);
		return () => {
			controller?.destroy();
			controller = null;
		};
	});

	$effect(() => {
		controller?.update({
			mode,
			state: auraState,
			palette,
			active,
			quiescentFps,
			savedAt,
			eventPrefix,
			kindleOrigin,
			options,
		});
	});
</script>

<div
	aria-hidden="true"
	data-slot="edge-aura"
	data-aura-state={auraState}
	data-aura-mode={mode}
	class={cn(
		"edge-aura pointer-events-none inset-0 overflow-hidden",
		mode === "viewport" ? "fixed" : "absolute rounded-[inherit]",
		className
	)}
	{...restProps}
>
	<canvas bind:this={canvasEl} class="edge-aura-canvas absolute inset-0 block size-full"></canvas>
</div>
