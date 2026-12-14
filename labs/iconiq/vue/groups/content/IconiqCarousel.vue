<script setup lang="ts">
import {
	Carousel,
	type CarouselAPI,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@valar/vue-ui/carousel";
import { computed, onUnmounted, ref, shallowRef, watch } from "vue";
import { type CarouselSlide, isReducedMotion } from "../../../groups/content/data";

const props = withDefaults(
	defineProps<{
		slides: CarouselSlide[];
		loop?: boolean;
		autoplayMs?: number;
	}>(),
	{
		loop: false,
		autoplayMs: 0,
	},
);

const emit = defineEmits<{ select: [index: number] }>();

const api = shallowRef<CarouselAPI>();
const index = ref(0);
let pausedUntil = 0;
let timer: number | undefined;

const opts = computed(() => ({
	loop: props.loop,
	duration: isReducedMotion() ? 0 : 25,
}));

function markManual() {
	if (props.autoplayMs > 0) {
		pausedUntil = Date.now() + props.autoplayMs * 2;
	}
}

function sync() {
	const instance = api.value;
	if (!instance) return;
	const next = instance.selectedScrollSnap();
	if (next !== index.value) {
		index.value = next;
		emit("select", next);
	}
}

function bindApi(instance?: CarouselAPI) {
	api.value?.off("select", sync).off("reInit", sync).off("pointerDown", markManual);
	api.value = instance;
	if (!instance) return;
	instance.on("select", sync).on("reInit", sync).on("pointerDown", markManual);
	sync();
}

watch(
	[api, () => props.autoplayMs, () => props.slides.length],
	([instance, autoplayMs, count]) => {
		if (timer !== undefined) {
			window.clearInterval(timer);
			timer = undefined;
		}
		if (!instance || !autoplayMs || count <= 1 || isReducedMotion()) return;
		timer = window.setInterval(() => {
			if (document.hidden || Date.now() < pausedUntil) return;
			instance.scrollNext(isReducedMotion());
		}, autoplayMs);
	},
	{ immediate: true },
);

onUnmounted(() => {
	if (timer !== undefined) window.clearInterval(timer);
	api.value?.off("select", sync).off("reInit", sync).off("pointerDown", markManual);
});

function handleKeyDown(event: KeyboardEvent) {
	if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
		markManual();
	}
}

function goTo(i: number) {
	markManual();
	api.value?.scrollTo(i, isReducedMotion());
}
</script>

<template>
	<Carousel
		aria-label="内容轮播"
		class="vc-car vc-focus"
		:opts="opts"
		:set-api="bindApi"
		tabindex="0"
		@keydown="handleKeyDown"
	>
		<div aria-atomic="true" aria-live="polite" class="vc-sr-only">
			第 {{ index + 1 }} 张，共 {{ slides.length }} 张
		</div>
		<div class="vc-car-frame">
			<CarouselContent>
				<CarouselItem v-for="(slide, i) in slides" :key="slide.id">
					<div class="vc-car-slide" :aria-hidden="i !== index">
						<span class="vc-car-kicker" :style="{ color: slide.accent }">{{ slide.kicker }}</span>
						<h3 class="vc-car-title">{{ slide.title }}</h3>
						<p class="vc-car-caption">{{ slide.caption }}</p>
					</div>
				</CarouselItem>
			</CarouselContent>
		</div>
		<div class="vc-car-controls">
			<div class="vc-car-dots">
				<button
					v-for="(slide, i) in slides"
					:key="slide.id"
					type="button"
					class="vc-car-dot vc-focus"
					:aria-label="`跳至第 ${i + 1} 张`"
					:aria-current="i === index ? 'true' : undefined"
					@click="goTo(i)"
				/>
			</div>
			<div class="vc-car-nav" @click="markManual">
				<CarouselPrevious aria-label="上一张" class="vc-focus" />
				<CarouselNext aria-label="下一张" class="vc-focus" />
			</div>
		</div>
	</Carousel>
</template>
