<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { createTypewriterEngine, prefersReducedMotion } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		text: string;
		duration?: number;
		glitch?: boolean;
		loop?: boolean;
		paused?: boolean;
		replayKey?: number;
	}>(),
	{
		duration: 3,
		glitch: true,
		loop: true,
		paused: false,
		replayKey: 0,
	},
);

const emit = defineEmits<{
	complete: [];
}>();

const displayed = ref("");
const showCursor = ref(false);
let engine: ReturnType<typeof createTypewriterEngine> | null = null;

function init() {
	engine?.destroy();
	engine = createTypewriterEngine({
		text: props.text,
		durationSec: props.duration,
		glitch: props.glitch,
		loop: props.loop,
		reduced: prefersReducedMotion(),
		onText: (v) => {
			displayed.value = v;
		},
		onCursor: (v) => {
			showCursor.value = v;
		},
		onComplete: () => emit("complete"),
	});
	if (props.paused) engine.setPaused(true);
}

onMounted(init);
watch(() => [props.text, props.duration, props.glitch, props.loop, props.replayKey], init);
watch(
	() => props.paused,
	(p) => engine?.setPaused(p),
);
onBeforeUnmount(() => {
	engine?.destroy();
	engine = null;
});
</script>

<template>
	<div class="vt-typewriter">
		<span aria-live="polite">
			{{ displayed }}<span v-if="showCursor" aria-hidden="true" class="vt-typewriter-cursor">|</span>
		</span>
	</div>
</template>
