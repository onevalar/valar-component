<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
	createInertiaEngine,
	type InertiaPose,
	prefersReducedMotion,
	splitInertiaWords,
} from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		text: string;
		intensity?: number;
		pulseSignal?: number;
	}>(),
	{
		intensity: 1,
		pulseSignal: 0,
	},
);

const emit = defineEmits<{
	kick: [word: string, index: number];
}>();

const words = computed(() => splitInertiaWords(props.text));
const poses = ref<InertiaPose[]>([]);
let engine: ReturnType<typeof createInertiaEngine> | null = null;

function initEngine() {
	engine?.destroy();
	poses.value = words.value.map(() => ({ x: 0, y: 0, rotate: 0 }));
	engine = createInertiaEngine(words.value.length, (next) => {
		poses.value = next;
	});
}

onMounted(initEngine);
watch(() => props.text, initEngine);
watch(
	() => props.pulseSignal,
	(val, oldVal) => {
		if (val && val !== oldVal && words.value.length > 0) {
			engine?.pulseAll(props.intensity, prefersReducedMotion());
			emit("kick", words.value[0], 0);
		}
	},
);

onBeforeUnmount(() => {
	engine?.destroy();
	engine = null;
});

function onMove(e: PointerEvent) {
	engine?.pointerMove(e.clientX, e.clientY);
}

function onLeave() {
	engine?.pointerLeave();
}

function onEnterWord(word: string, index: number) {
	engine?.kick(index, props.intensity, prefersReducedMotion());
	emit("kick", word, index);
}

function poseStyle(index: number) {
	const p = poses.value[index] ?? { x: 0, y: 0, rotate: 0 };
	return {
		transform: `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${p.rotate.toFixed(2)}deg)`,
	};
}
</script>

<template>
	<div v-if="words.length > 0" class="vt-inertia" @pointermove="onMove" @pointerleave="onLeave">
		<span class="sr-only">{{ text }}</span>
		<span
			v-for="(word, index) in words"
			:key="`${word}-${index}`"
			aria-hidden="true"
			class="vt-inertia-word"
			:style="poseStyle(index)"
			@pointerenter="onEnterWord(word, index)"
		>
			{{ word }}
		</span>
	</div>
</template>
