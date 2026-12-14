<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
	buildDiaGradient,
	DIA_DEFAULT_COLORS,
	DIA_SWEEP_START,
	prefersReducedMotion,
	runDiaSweep,
} from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		text: string | readonly string[];
		colors?: readonly string[];
		textColor?: string;
		duration?: number;
		delay?: number;
		repeat?: boolean;
		repeatDelay?: number;
		fixedWidth?: boolean;
		replayKey?: number;
	}>(),
	{
		colors: () => DIA_DEFAULT_COLORS,
		textColor: "var(--foreground)",
		duration: 1.5,
		delay: 0,
		repeat: false,
		repeatDelay: 0.5,
		fixedWidth: false,
		replayKey: 0,
	},
);

const emit = defineEmits<{
	cycle: [index: number, value: string];
}>();

const rootRef = ref<HTMLSpanElement | null>(null);
const activeIndex = ref(0);
const pos = ref(DIA_SWEEP_START);
const widths = ref<number[]>([]);
const swapTick = ref(0);

const texts = computed(() => (Array.isArray(props.text) ? props.text : [props.text]).filter(Boolean));
const isMulti = computed(() => texts.value.length > 1);
const currentText = computed(() => texts.value[activeIndex.value] ?? texts.value[0] ?? "");
const gradient = computed(() => buildDiaGradient(pos.value, props.colors, props.textColor));
const containerWidth = computed(() => {
	if (!isMulti.value || widths.value.length === 0) return undefined;
	if (props.fixedWidth) return `${Math.ceil(Math.max(...widths.value))}px`;
	const w = widths.value[activeIndex.value];
	return w != null ? `${Math.ceil(w)}px` : undefined;
});

let stopSweep: (() => void) | null = null;
let repeatTimer: ReturnType<typeof setTimeout> | undefined;

function clearTimers() {
	stopSweep?.();
	stopSweep = null;
	if (repeatTimer !== undefined) {
		clearTimeout(repeatTimer);
		repeatTimer = undefined;
	}
}

function measure() {
	const el = rootRef.value;
	if (!el || !isMulti.value) {
		widths.value = [];
		return;
	}
	const ghost = document.createElement("span");
	ghost.className = el.className;
	Object.assign(ghost.style, {
		position: "absolute",
		visibility: "hidden",
		pointerEvents: "none",
		width: "auto",
		whiteSpace: "nowrap",
	});
	el.parentElement?.appendChild(ghost);
	widths.value = texts.value.map((entry) => {
		ghost.textContent = entry;
		return ghost.getBoundingClientRect().width;
	});
	ghost.remove();
}

function play() {
	clearTimers();
	if (texts.value.length === 0) return;
	stopSweep = runDiaSweep({
		durationSec: props.duration,
		delaySec: props.delay,
		reduced: prefersReducedMotion(),
		onFrame: (p) => {
			pos.value = p;
		},
		onComplete() {
			if (!props.repeat || texts.value.length <= 1) return;
			repeatTimer = setTimeout(() => {
				const next = (activeIndex.value + 1) % texts.value.length;
				activeIndex.value = next;
				swapTick.value += 1;
				emit("cycle", next, texts.value[next]);
				play();
			}, props.repeatDelay * 1000);
		},
	});
}

onMounted(() => {
	measure();
	play();
});

watch(
	() => [texts.value.join("\0"), props.replayKey, props.duration, props.repeat],
	() => {
		activeIndex.value = 0;
		measure();
		play();
	},
);

onBeforeUnmount(clearTimers);
</script>

<template>
	<span
		v-if="texts.length > 0"
		ref="rootRef"
		:class="isMulti ? 'vt-dia vt-dia--multi' : 'vt-dia'"
		:style="containerWidth ? { width: containerWidth } : undefined"
	>
		<span
			:key="swapTick"
			aria-hidden="true"
			:class="swapTick > 0 ? 'vt-dia-ink vt-dia-ink--swap' : 'vt-dia-ink'"
			:style="{ backgroundImage: gradient }"
		>
			{{ currentText }}
		</span>
		<span class="sr-only">{{ currentText }}</span>
	</span>
</template>
