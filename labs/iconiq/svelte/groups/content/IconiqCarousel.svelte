<script lang="ts">
	import {
		Carousel,
		CarouselContent,
		CarouselItem,
		CarouselNext,
		CarouselPrevious,
	} from "@valar/svelte-ui/carousel";
	import type { ComponentProps } from "svelte";
	import { type CarouselSlide, isReducedMotion } from "../../../groups/content/data";

	type CarouselAPI = NonNullable<Parameters<NonNullable<ComponentProps<typeof Carousel>["setApi"]>>[0]>;

	let {
		slides,
		loop = false,
		autoplayMs = 0,
		onSelect,
	}: {
		slides: CarouselSlide[];
		loop?: boolean;
		autoplayMs?: number;
		onSelect?: (index: number) => void;
	} = $props();

	let api = $state<CarouselAPI | undefined>();
	let index = $state(0);
	let pausedUntil = 0;

	const opts = $derived({
		loop,
		duration: isReducedMotion() ? 0 : 25,
	});

	function markManual() {
		if (autoplayMs > 0) {
			pausedUntil = Date.now() + autoplayMs * 2;
		}
	}

	$effect(() => {
		const instance = api;
		if (!instance) return;
		const sync = () => {
			const next = instance.selectedScrollSnap();
			if (next !== index) {
				index = next;
				onSelect?.(next);
			}
		};
		instance.on("select", sync);
		instance.on("reInit", sync);
		instance.on("pointerDown", markManual);
		return () => {
			instance.off("select", sync);
			instance.off("reInit", sync);
			instance.off("pointerDown", markManual);
		};
	});

	$effect(() => {
		const instance = api;
		if (!instance || !autoplayMs || slides.length <= 1 || isReducedMotion()) return;
		const id = window.setInterval(() => {
			if (document.hidden || Date.now() < pausedUntil) return;
			instance.scrollNext(isReducedMotion());
		}, autoplayMs);
		return () => window.clearInterval(id);
	});

	function handleKeyDown(event: KeyboardEvent) {
		const target = event.target as HTMLElement | null;
		if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
		if (target?.closest('[data-slot="carousel-previous"], [data-slot="carousel-next"]')) {
			if (event.key === "ArrowLeft" || event.key === "ArrowRight") markManual();
			return;
		}
		const rtl = document.documentElement.dir === "rtl";
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			markManual();
			if (rtl) api?.scrollNext(isReducedMotion());
			else api?.scrollPrev(isReducedMotion());
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			markManual();
			if (rtl) api?.scrollPrev(isReducedMotion());
			else api?.scrollNext(isReducedMotion());
		}
	}
</script>

<Carousel
	aria-label="内容轮播"
	class="vc-car vc-focus"
	onkeydown={handleKeyDown}
	{opts}
	setApi={(next) => {
		api = next;
	}}
	tabindex={0}
>
	<div aria-atomic="true" aria-live="polite" class="vc-sr-only">
		第 {index + 1} 张，共 {slides.length} 张
	</div>
	<div class="vc-car-frame">
		<CarouselContent>
			{#each slides as slide, i (slide.id)}
				<CarouselItem>
					<div aria-hidden={i !== index} class="vc-car-slide">
						<span class="vc-car-kicker" style:color={slide.accent}>{slide.kicker}</span>
						<h3 class="vc-car-title">{slide.title}</h3>
						<p class="vc-car-caption">{slide.caption}</p>
					</div>
				</CarouselItem>
			{/each}
		</CarouselContent>
	</div>
	<div class="vc-car-controls">
		<div class="vc-car-dots">
			{#each slides as slide, i (slide.id)}
				<button
					aria-current={i === index ? "true" : undefined}
					aria-label={`跳至第 ${i + 1} 张`}
					class="vc-car-dot vc-focus"
					onclick={() => {
						markManual();
						api?.scrollTo(i, isReducedMotion());
					}}
					type="button"
				></button>
			{/each}
		</div>
		<div class="vc-car-nav">
			<CarouselPrevious aria-label="上一张" class="vc-focus" onclick={markManual} />
			<CarouselNext aria-label="下一张" class="vc-focus" onclick={markManual} />
		</div>
	</div>
</Carousel>
