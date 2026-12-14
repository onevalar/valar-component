<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from "vue";
import { computeScrollPercent } from "../../../groups/data/data";

const props = withDefaults(
	defineProps<{
		container: HTMLElement | null;
		position?: "left" | "right" | "bottom-right";
		tickCount?: number;
		showLabel?: boolean;
	}>(),
	{ position: "right", tickCount: 28, showLabel: true },
);

const pct = ref(0);
const ticks = computed(() => Array.from({ length: props.tickCount }, (_, i) => i));
const rounded = computed(() => Math.round(pct.value));
const labelSide = computed(() => (props.position === "left" ? "right" : "left"));

let cleanup: (() => void) | null = null;

watch(
	() => props.container,
	(el) => {
		cleanup?.();
		cleanup = null;
		if (!el) return;
		const update = () => {
			pct.value = computeScrollPercent(el);
		};
		update();
		el.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update, { passive: true });
		const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
		ro?.observe(el);
		cleanup = () => {
			el.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			ro?.disconnect();
		};
	},
	{ immediate: true },
);

onUnmounted(() => cleanup?.());
</script>

<template>
	<div
		class="dg-sp"
		:data-position="position"
		role="progressbar"
		aria-label="Scroll progress"
		aria-valuemin="0"
		aria-valuemax="100"
		:aria-valuenow="rounded"
		:aria-valuetext="`${rounded}%`"
	>
		<div class="dg-sp-track">
			<div class="dg-sp-ticks" aria-hidden="true">
				<span v-for="i in ticks" :key="i" class="dg-sp-tick dg-sp-tick-muted" />
			</div>
			<div class="dg-sp-fill" :style="{ height: `${pct}%` }" aria-hidden="true">
				<div class="dg-sp-ticks">
					<span v-for="i in ticks" :key="i" class="dg-sp-tick dg-sp-tick-solid" />
				</div>
			</div>
			<div v-if="showLabel" class="dg-sp-label" :data-side="labelSide" :style="{ top: `${pct}%` }">
				<span class="dg-sp-dash" aria-hidden="true" />
				<span>{{ rounded }}</span>
			</div>
		</div>
	</div>
</template>
