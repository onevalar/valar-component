<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { findLongest, prefersReducedMotion } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		items: readonly string[];
		interval?: number;
		paused?: boolean;
		stepSignal?: number;
	}>(),
	{
		interval: 1.5,
		paused: false,
		stepSignal: 0,
	},
);

const emit = defineEmits<{
	indexChange: [index: number, item: string];
}>();

const index = ref(0);
const prevIndex = ref<number | null>(null);
const tick = ref(0);
const reduced = prefersReducedMotion();

const longest = computed(() => findLongest(props.items));
const currentItem = computed(() => props.items[index.value] ?? props.items[0] ?? "");
const exitingItem = computed(() => (prevIndex.value !== null ? props.items[prevIndex.value] : null));

let loopTimer: ReturnType<typeof setInterval> | undefined;
let exitTimer: ReturnType<typeof setTimeout> | undefined;

function advance() {
	if (props.items.length <= 1) return;
	const prev = index.value;
	const next = (prev + 1) % props.items.length;
	prevIndex.value = prev;
	index.value = next;
	tick.value += 1;
	emit("indexChange", next, props.items[next]);
	if (exitTimer !== undefined) clearTimeout(exitTimer);
	exitTimer = setTimeout(() => {
		prevIndex.value = null;
	}, 320);
}

function resetTimer() {
	if (loopTimer !== undefined) clearInterval(loopTimer);
	loopTimer = undefined;
	if (!props.paused && props.items.length > 1) {
		loopTimer = setInterval(advance, props.interval * 1000);
	}
}

onMounted(resetTimer);
watch(() => [props.paused, props.interval, props.items.length], resetTimer);
watch(
	() => props.stepSignal,
	(val, oldVal) => {
		if (val && val !== oldVal) advance();
	},
);

onBeforeUnmount(() => {
	if (loopTimer !== undefined) clearInterval(loopTimer);
	if (exitTimer !== undefined) clearTimeout(exitTimer);
});
</script>

<template>
	<span v-if="items.length > 0" class="vt-loop">
		<span aria-hidden="true" class="vt-loop-sizer">{{ longest }}</span>
		<span class="vt-loop-clip" aria-live="polite">
			<span
				v-if="exitingItem && !reduced"
				:key="`out-${tick}`"
				aria-hidden="true"
				class="vt-loop-item vt-loop-item--exit"
			>
				{{ exitingItem }}
			</span>
			<span
				:key="`in-${tick}`"
				:class="tick > 0 && !reduced ? 'vt-loop-item vt-loop-item--enter' : 'vt-loop-item'"
			>
				{{ currentItem }}
			</span>
		</span>
	</span>
</template>
