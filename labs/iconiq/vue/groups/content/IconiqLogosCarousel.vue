<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
	distributeIntoColumns,
	isReducedMotion,
	type LogoEntry,
} from "../../../groups/content/data";

const props = withDefaults(
	defineProps<{
		logos: LogoEntry[];
		columnCount?: number;
		direction?: "ltr" | "rtl";
		intervalMs?: number;
	}>(),
	{
		columnCount: 3,
		direction: "ltr",
		intervalMs: 1600,
	},
);

const emit = defineEmits<{ cycle: [step: number] }>();

const columns = computed(() => distributeIntoColumns(props.logos, props.columnCount));
const step = ref(0);
const inView = ref(true);
const gridEl = ref<HTMLDivElement | null>(null);
const reduced = isReducedMotion();
let observer: IntersectionObserver | undefined;
let timer: number | undefined;

onMounted(() => {
	if (gridEl.value && typeof IntersectionObserver !== "undefined") {
		observer = new IntersectionObserver(([entry]) => {
			inView.value = entry.isIntersecting;
		});
		observer.observe(gridEl.value);
	}
	if (!reduced) {
		timer = window.setInterval(() => {
			if (document.hidden || !inView.value) return;
			step.value += 1;
		}, props.intervalMs);
	}
});

onUnmounted(() => {
	observer?.disconnect();
	if (timer !== undefined) window.clearInterval(timer);
});

function handleNext() {
	step.value += 1;
	emit("cycle", step.value);
}

function getDelay(colIdx: number) {
	if (reduced) return "0ms";
	const order = props.direction === "rtl" ? columns.value.length - 1 - colIdx : colIdx;
	return `${order * 125}ms`;
}
</script>

<template>
	<div class="vc-logos-wrap">
		<div
			ref="gridEl"
			class="vc-logos-grid"
			:style="{ gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))` }"
		>
			<div v-for="(col, colIdx) in columns" :key="colIdx" class="vc-logos-col">
				<div aria-hidden="true" class="vc-logos-spacer">
					<span class="vc-logo-chip">
						<span class="vc-logo-mark">{{ col[0]?.mark }}</span>
						<span>{{ col[0]?.name }}</span>
					</span>
				</div>
				<div
					:key="`${colIdx}-${step}`"
					class="vc-logos-slot"
					:style="{ '--vc-logo-delay': getDelay(colIdx) }"
				>
					<span class="vc-logo-chip">
						<span class="vc-logo-mark">{{ col[step % col.length].mark }}</span>
						<span>{{ col[step % col.length].name }}</span>
					</span>
				</div>
			</div>
		</div>
		<div class="vc-ribbon-bar">
			<span class="vc-ribbon-status">
				{{ reduced ? "减动模式（点击手动轮换）" : `第 ${step + 1} 轮 · ${columns.length} 列` }}
			</span>
			<Button size="sm" variant="outline" @click="handleNext">下一组</Button>
		</div>
	</div>
</template>
