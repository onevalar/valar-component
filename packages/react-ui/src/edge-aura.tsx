"use client";

import {
	useEffect,
	useImperativeHandle,
	useRef,
	type CSSProperties,
	type HTMLAttributes,
	type Ref,
} from "react";
import { cn } from "cn";
import {
	mountAuraController,
	type AuraController,
	type EdgeAuraHandle,
	type EdgeAuraMode,
	type EdgeAuraState,
} from "./edge-aura-core/controller.ts";
import type { EdgeAuraOptions, EdgeAuraPaletteStops } from "./edge-aura-core/engine.ts";
import type { EdgeAuraPaletteName } from "./edge-aura-core/palettes.ts";

export {
	EDGE_AURA_PALETTES,
	type EdgeAuraPaletteName,
	type EdgeAuraPaletteStop,
	type EdgeAuraPaletteStops,
} from "./edge-aura-core/palettes.ts";
export { EDGE_AURA_PRESETS, type EdgeAuraPresetName } from "./edge-aura-core/presets.ts";
export {
	createAuraEngine,
	defineEdgeAuraOptions,
	EDGE_AURA_DEFAULTS,
	type AuraEngine,
	type EdgeAuraOptions,
} from "./edge-aura-core/engine.ts";
export type { EdgeAuraHandle, EdgeAuraMode, EdgeAuraState };

export interface EdgeAuraProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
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
	/** Imperative handle exposing kindle(x, y). */
	ref?: Ref<EdgeAuraHandle>;
	style?: CSSProperties;
}

export function EdgeAura({
	mode = "container",
	state = "idle",
	palette = "valar",
	active = true,
	quiescentFps = 20,
	savedAt = 0,
	eventPrefix = "aura",
	kindleOrigin = null,
	options,
	className,
	style,
	ref,
	...restProps
}: EdgeAuraProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const controllerRef = useRef<AuraController | null>(null);

	useImperativeHandle(
		ref,
		() => ({
			kindle(x: number, y: number) {
				controllerRef.current?.kindle(x, y);
			},
		}),
		[]
	);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctrl = mountAuraController(canvas, {
			mode,
			state,
			palette,
			active,
			quiescentFps,
			savedAt,
			eventPrefix,
			kindleOrigin,
			options,
		});
		controllerRef.current = ctrl;
		return () => {
			ctrl.destroy();
			controllerRef.current = null;
		};
		// Re-mount only when bounds mode changes; other props update reactively below.
	}, [mode]);

	useEffect(() => {
		controllerRef.current?.update({
			mode,
			state,
			palette,
			active,
			quiescentFps,
			savedAt,
			eventPrefix,
			kindleOrigin,
			options,
		});
	}, [mode, state, palette, active, quiescentFps, savedAt, eventPrefix, kindleOrigin, options]);

	return (
		<div
			aria-hidden="true"
			data-slot="edge-aura"
			data-aura-state={state}
			data-aura-mode={mode}
			className={cn(
				"edge-aura pointer-events-none inset-0 overflow-hidden",
				mode === "viewport" ? "fixed" : "absolute rounded-[inherit]",
				className
			)}
			style={style}
			{...restProps}
		>
			<canvas
				ref={canvasRef}
				className="edge-aura-canvas absolute inset-0 block size-full"
			/>
		</div>
	);
}
