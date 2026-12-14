<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { isReducedMotion, watchReducedMotion } from "../../../groups/chat/chat-data";

const SPARKLE =
	"M 12 3 C 12.9 7.4 16.6 11.1 21 12 C 16.6 12.9 12.9 16.6 12 21 C 11.1 16.6 7.4 12.9 3 12 C 7.4 11.1 11.1 7.4 12 3 Z";
const TWINKLE =
	"M 19 2.5 C 19.18 4.32 19.68 4.82 21.5 5 C 19.68 5.18 19.18 5.68 19 7.5 C 18.82 5.68 18.32 5.18 16.5 5 C 18.32 4.82 18.82 4.32 19 2.5 Z";

const props = withDefaults(
	defineProps<{
		words: string[];
		interval?: number;
		showIcon?: boolean;
	}>(),
	{
		interval: 3200,
		showIcon: true,
	},
);

const index = ref(0);
const reduced = ref(isReducedMotion());
const gradId = `vchat-ti-${Math.random().toString(36).slice(2, 8)}`;
let timer: number | undefined;
let stopMotion: (() => void) | undefined;

const word = computed(() => (props.words.length > 0 ? props.words[index.value % props.words.length] : ""));
const longest = computed(() => props.words.reduce((a, b) => (a.length >= b.length ? a : b), ""));

function restart() {
	if (timer !== undefined) {
		window.clearInterval(timer);
		timer = undefined;
	}
	if (reduced.value || props.words.length <= 1) return;
	timer = window.setInterval(() => {
		index.value = (index.value + 1) % props.words.length;
	}, Math.max(props.interval, 200));
}

watch(
	() => props.words,
	() => {
		index.value = 0;
		restart();
	},
);

watch([reduced, () => props.interval], restart);

onMounted(() => {
	stopMotion = watchReducedMotion((v) => (reduced.value = v));
	restart();
});

onUnmounted(() => {
	stopMotion?.();
	if (timer !== undefined) window.clearInterval(timer);
});
</script>

<template>
	<div class="vchat-think" role="status">
		<span v-if="words.length > 0" class="vchat-sr-only">{{ words[0] }}…</span>
		<svg v-if="showIcon" class="vchat-think-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<defs>
				<linearGradient :id="gradId" gradientUnits="userSpaceOnUse" x1="5" x2="20" y1="4" y2="20">
					<stop offset="0" stop-color="currentColor" stop-opacity="1" />
					<stop offset="1" stop-color="currentColor" stop-opacity="0.4" />
				</linearGradient>
			</defs>
			<path :class="reduced ? undefined : 'vchat-think-main'" :d="SPARKLE" :fill="`url(#${gradId})`" />
			<path
				:class="reduced ? undefined : 'vchat-think-twinkle'"
				:d="TWINKLE"
				fill="currentColor"
				:opacity="reduced ? 0.5 : undefined"
			/>
		</svg>
		<span v-if="words.length > 0" class="vchat-think-slot" aria-hidden="true">
			<span class="vchat-think-reserve">{{ longest }}</span>
			<span v-if="reduced" class="vchat-think-static">{{ words[0] }}</span>
			<span v-else :key="word" class="vchat-think-word" :style="{ '--vchat-spread': `${word.length * 2}px` }">
				{{ word }}
			</span>
		</span>
	</div>
</template>
