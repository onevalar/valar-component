<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import {
	isReducedMotion,
	streamGradientOffset,
	tokenizeStreamText,
	watchReducedMotion,
} from "../../../groups/chat/chat-data";

const props = withDefaults(
	defineProps<{
		text: string;
		live?: boolean;
		speed?: number;
		delay?: number;
		settleDelay?: number;
		showCursor?: boolean;
	}>(),
	{
		speed: 120,
		delay: 0,
		settleDelay: 300,
		showCursor: true,
	},
);

const emit = defineEmits<{ complete: [] }>();

const count = ref(0);
const streamId = ref(0);
const reduced = ref(isReducedMotion());
let startTime = 0;
let timer: number | undefined;
let completedFor: string | null = null;
let stopMotion: (() => void) | undefined;

const tokens = computed(() => tokenizeStreamText(props.text));
const visibleTokens = computed(() => tokens.value.slice(0, count.value));
const streaming = computed(() => !reduced.value && count.value < tokens.value.length);

function clearTimer() {
	if (timer !== undefined) {
		window.clearTimeout(timer);
		timer = undefined;
	}
}

function schedule() {
	clearTimer();
	if (props.live) return;
	const total = tokens.value.length;
	if (reduced.value) {
		if (total > 0) count.value = total;
		if (total > 0 && completedFor !== props.text) {
			completedFor = props.text;
			emit("complete");
		}
		return;
	}
	if (total === 0 || count.value >= total) return;
	if (count.value === 0) startTime = performance.now();
	const target = startTime + props.delay + (count.value + 1) * Math.max(props.speed, 16);
	timer = window.setTimeout(() => {
		const next = count.value + 1;
		count.value = next;
		if (next >= total && completedFor !== props.text) {
			completedFor = props.text;
			emit("complete");
		}
	}, Math.max(0, target - performance.now()));
}

watch(
	() => props.text,
	() => {
		streamId.value += 1;
		count.value = 0;
		completedFor = null;
		startTime = performance.now();
		schedule();
	},
);

watch([count, reduced, () => props.live, () => props.speed, () => props.delay], schedule);

onMounted(() => {
	stopMotion = watchReducedMotion((v) => (reduced.value = v));
	schedule();
});

onUnmounted(() => {
	stopMotion?.();
	clearTimer();
});
</script>

<template>
	<span class="vchat-stream-root">
		<span v-if="live" style="white-space: pre-wrap">{{ text }}</span>
		<template v-else-if="reduced">{{ text }}</template>
		<template v-else>
			<span class="vchat-sr-only">{{ text }}</span>
			<span aria-hidden="true">
				<template v-for="(token, idx) in visibleTokens" :key="`${streamId}-${idx}`">
					<span v-if="token.type === 'break'">{{ token.value }}</span>
					<template v-else>
						<span class="vchat-stream-word" :style="{ '--vchat-settle': `${settleDelay}ms` }">
							<span class="vchat-stream-word-fg">{{ token.value }}</span>
							<span class="vchat-stream-word-grad" :style="{ backgroundPosition: streamGradientOffset(idx) }">
								{{ token.value }}
							</span>
						</span>{{ " " }}
					</template>
				</template>
				<span v-if="showCursor && streaming" class="vchat-stream-cursor" />
			</span>
		</template>
	</span>
</template>
