<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "cn";
import {
	mountAuraController,
	type AuraController,
	type EdgeAuraMode,
	type EdgeAuraState,
} from "./controller";
import type { EdgeAuraOptions, EdgeAuraPaletteStops } from "./engine";
import type { EdgeAuraPaletteName } from "./palettes";

export interface EdgeAuraProps {
	mode?: EdgeAuraMode;
	state?: EdgeAuraState;
	palette?: EdgeAuraPaletteName | EdgeAuraPaletteStops;
	active?: boolean;
	quiescentFps?: number | false;
	savedAt?: number;
	eventPrefix?: string;
	kindleOrigin?: { x: number; y: number } | null;
	options?: EdgeAuraOptions;
	class?: string;
}

const props = withDefaults(defineProps<EdgeAuraProps>(), {
	mode: "container",
	state: "idle",
	palette: "valar",
	active: true,
	quiescentFps: 20,
	savedAt: 0,
	eventPrefix: "aura",
	kindleOrigin: null,
});

const canvasRef = ref<HTMLCanvasElement | null>(null);
let controller: AuraController | null = null;

function mountEngine() {
	controller?.destroy();
	controller = null;
	if (!canvasRef.value) return;
	controller = mountAuraController(canvasRef.value, {
		mode: props.mode,
		state: props.state,
		palette: props.palette,
		active: props.active,
		quiescentFps: props.quiescentFps,
		savedAt: props.savedAt,
		eventPrefix: props.eventPrefix,
		kindleOrigin: props.kindleOrigin,
		options: props.options,
	});
}

onMounted(() => {
	mountEngine();
});

onBeforeUnmount(() => {
	controller?.destroy();
	controller = null;
});

watch(
	() => props.mode,
	() => {
		mountEngine();
	}
);

watch(
	() => [
		props.state,
		props.palette,
		props.active,
		props.quiescentFps,
		props.savedAt,
		props.eventPrefix,
		props.kindleOrigin,
		props.options,
	],
	() => {
		controller?.update({
			mode: props.mode,
			state: props.state,
			palette: props.palette,
			active: props.active,
			quiescentFps: props.quiescentFps,
			savedAt: props.savedAt,
			eventPrefix: props.eventPrefix,
			kindleOrigin: props.kindleOrigin,
			options: props.options,
		});
	}
);

defineExpose({
	kindle(x: number, y: number) {
		controller?.kindle(x, y);
	},
});
</script>

<template>
	<div
		aria-hidden="true"
		data-slot="edge-aura"
		:data-aura-state="props.state"
		:data-aura-mode="props.mode"
		:class="
			cn(
				'edge-aura pointer-events-none inset-0 overflow-hidden',
				props.mode === 'viewport' ? 'fixed' : 'absolute rounded-[inherit]',
				props.class
			)
		"
	>
		<canvas ref="canvasRef" class="edge-aura-canvas absolute inset-0 block size-full" />
	</div>
</template>
