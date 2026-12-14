<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { findLongest, MORPH_DURATION_MS, nextUid, prefersReducedMotion } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		words: readonly string[];
		interval?: number;
		subtext?: string;
		paused?: boolean;
		stepSignal?: number;
	}>(),
	{
		interval: 2800,
		paused: false,
		stepSignal: 0,
	},
);

const emit = defineEmits<{
	change: [index: number, word: string];
}>();

const filterId = nextUid("vt-morph");
const activeIndex = ref(0);
const prevIndex = ref<number | null>(null);
const tick = ref(0);
const reduced = prefersReducedMotion();

const longest = computed(() => findLongest(props.words));
const currentWord = computed(() => props.words[activeIndex.value] ?? props.words[0] ?? "");
const exitingWord = computed(() => (prevIndex.value !== null ? props.words[prevIndex.value] : null));

let loopTimer: ReturnType<typeof setInterval> | undefined;
let exitTimer: ReturnType<typeof setTimeout> | undefined;

function advance() {
	if (props.words.length <= 1) return;
	const prev = activeIndex.value;
	const next = (prev + 1) % props.words.length;
	prevIndex.value = prev;
	activeIndex.value = next;
	tick.value += 1;
	emit("change", next, props.words[next]);
	if (exitTimer !== undefined) clearTimeout(exitTimer);
	exitTimer = setTimeout(() => {
		prevIndex.value = null;
	}, MORPH_DURATION_MS);
}

function resetTimer() {
	if (loopTimer !== undefined) clearInterval(loopTimer);
	loopTimer = undefined;
	if (!props.paused && props.words.length > 1) {
		loopTimer = setInterval(advance, props.interval);
	}
}

onMounted(resetTimer);
watch(() => [props.paused, props.interval, props.words.length], resetTimer);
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
	<div v-if="words.length > 0" class="vt-morph-root">
		<svg aria-hidden="true" focusable="false" class="vt-morph-svg">
			<defs>
				<filter :id="filterId">
					<feColorMatrix
						in="SourceGraphic"
						result="goo"
						type="matrix"
						values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9"
					/>
					<feComposite in="SourceGraphic" in2="goo" operator="atop" />
				</filter>
			</defs>
		</svg>
		<span class="vt-morph-box" :style="reduced ? undefined : { filter: `url(#${filterId})` }">
			<span aria-hidden="true" class="vt-morph-sizer">{{ longest }}</span>
			<span aria-live="polite" class="vt-morph-layer">
				<span
					v-if="exitingWord && !reduced"
					:key="`exit-${tick}`"
					aria-hidden="true"
					class="vt-morph-word vt-morph-word--exit"
				>
					{{ exitingWord }}
				</span>
				<span
					:key="`enter-${tick}`"
					:class="tick > 0 && !reduced ? 'vt-morph-word vt-morph-word--enter' : 'vt-morph-word'"
				>
					{{ currentWord }}
				</span>
			</span>
		</span>
		<p v-if="subtext" class="vt-morph-subtext">{{ subtext }}</p>
	</div>
</template>
