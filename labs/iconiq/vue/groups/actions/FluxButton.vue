<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Button } from "@valar/vue-ui/button";
import { isReducedMotion } from "../../../groups/actions/data";
import ActionIcon from "./ActionIcon.vue";

type Phase = "idle" | "loading" | "success" | "shrinking";

const props = withDefaults(
	defineProps<{
		idleLabel: string;
		loadingLabel: string;
		successLabel: string;
		disabled?: boolean;
		successHold?: number;
		onAction: () => void | Promise<void>;
	}>(),
	{ disabled: false, successHold: 900 },
);

const phase = ref<Phase>("idle");
const widths = ref({ idle: 88, loading: 100, success: 100 });
const measureEl = ref<HTMLDivElement | null>(null);
let timerId: number | null = null;
let shrinkId: number | null = null;
let gen = 0;
let alive = true;
let ro: ResizeObserver | null = null;

function measure() {
	const root = measureEl.value;
	if (!root) return;
	const read = (sel: string) => {
		const el = root.querySelector<HTMLElement>(sel);
		return Math.max(44, Math.ceil((el?.offsetWidth ?? 60) + 28));
	};
	widths.value = {
		idle: read('[data-w="idle"]'),
		loading: read('[data-w="loading"]'),
		success: read('[data-w="success"]'),
	};
}

onMounted(() => {
	measure();
	if (measureEl.value) {
		ro = new ResizeObserver(measure);
		ro.observe(measureEl.value);
	}
});

onBeforeUnmount(() => {
	alive = false;
	ro?.disconnect();
	if (timerId !== null) window.clearTimeout(timerId);
	if (shrinkId !== null) window.clearTimeout(shrinkId);
});

function beginShrink() {
	if (!alive) return;
	if (isReducedMotion()) {
		phase.value = "idle";
		return;
	}
	phase.value = "shrinking";
	shrinkId = window.setTimeout(() => {
		shrinkId = null;
		if (alive) phase.value = "idle";
	}, 280);
}

async function trigger() {
	if (props.disabled || phase.value !== "idle") return;
	const currentGen = ++gen;
	phase.value = "loading";
	try {
		await props.onAction();
		if (!alive || gen !== currentGen) return;
		phase.value = "success";
		timerId = window.setTimeout(() => {
			timerId = null;
			if (!alive || gen !== currentGen) return;
			beginShrink();
		}, Math.max(0, props.successHold));
	} catch {
		if (!alive || gen !== currentGen) return;
		beginShrink();
	}
}

const targetWidth = computed(() =>
	phase.value === "loading"
		? widths.value.loading
		: phase.value === "success"
			? widths.value.success
			: widths.value.idle,
);
const isBusy = computed(() => phase.value !== "idle");
</script>

<template>
	<div class="act-flux-wrap">
		<div ref="measureEl" class="act-flux-measure" aria-hidden="true">
			<span data-w="idle">{{ idleLabel }}</span>
			<span data-w="loading"><ActionIcon name="loader" />{{ loadingLabel }}</span>
			<span data-w="success"><ActionIcon name="check" />{{ successLabel }}</span>
		</div>
		<Button
			variant="default"
			size="default"
			class="act-flux-btn"
			:style="{ width: `${targetWidth}px` }"
			:disabled="disabled"
			:data-phase="phase"
			:data-busy="isBusy ? 'true' : 'false'"
			:aria-busy="phase === 'loading' || undefined"
			:aria-disabled="disabled || isBusy || undefined"
			aria-live="polite"
			@click="void trigger()"
		>
			<span class="act-flux-content">
				<span class="act-flux-layer" :data-visible="phase === 'idle' || phase === 'shrinking' ? 'true' : 'false'">
					{{ idleLabel }}
				</span>
				<span class="act-flux-layer" :data-visible="phase === 'loading' ? 'true' : 'false'">
					<ActionIcon name="loader" :extra-class="phase === 'loading' ? 'act-spin' : ''" />
					{{ loadingLabel }}
				</span>
				<span class="act-flux-layer" :data-visible="phase === 'success' ? 'true' : 'false'">
					<ActionIcon name="check" />
					{{ successLabel }}
				</span>
			</span>
		</Button>
	</div>
</template>
