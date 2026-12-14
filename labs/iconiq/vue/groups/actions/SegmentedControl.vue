<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
	firstEnabledIndex,
	isRtl,
	lastEnabledIndex,
	nextEnabledIndex,
	type SegmentedOption,
} from "../../../groups/actions/data";

const props = withDefaults(
	defineProps<{
		options: SegmentedOption[];
		value: string;
		orientation?: "horizontal" | "vertical";
		disabled?: boolean;
		name?: string;
		ariaLabel?: string;
	}>(),
	{ orientation: "horizontal", disabled: false, ariaLabel: "分段选择" },
);

const emit = defineEmits<{ change: [value: string] }>();

const groupEl = ref<HTMLDivElement | null>(null);
const btnMap = new Map<string, HTMLButtonElement>();
const rect = ref<{ left: number; top: number; width: number; height: number } | null>(null);
let ro: ResizeObserver | null = null;

function setBtnRef(val: string, el: unknown) {
	if (el instanceof HTMLButtonElement) btnMap.set(val, el);
	else btnMap.delete(val);
}

function measure() {
	const active = btnMap.get(props.value);
	if (!active) {
		rect.value = null;
		return;
	}
	rect.value = {
		left: active.offsetLeft,
		top: active.offsetTop,
		width: active.offsetWidth,
		height: active.offsetHeight,
	};
}

onMounted(() => {
	measure();
	if (groupEl.value) {
		ro = new ResizeObserver(measure);
		ro.observe(groupEl.value);
	}
});

onBeforeUnmount(() => ro?.disconnect());

watch(
	() => [props.value, props.orientation],
	() => void nextTick(measure),
);

function onKeyDown(e: KeyboardEvent, idx: number) {
	if (props.disabled) return;
	const rtl = isRtl(groupEl.value);
	let target = -1;
	if (e.key === "ArrowRight") target = nextEnabledIndex(props.options, idx, props.orientation === "horizontal" && rtl ? -1 : 1);
	else if (e.key === "ArrowLeft") target = nextEnabledIndex(props.options, idx, props.orientation === "horizontal" && rtl ? 1 : -1);
	else if (e.key === "ArrowDown") target = nextEnabledIndex(props.options, idx, 1);
	else if (e.key === "ArrowUp") target = nextEnabledIndex(props.options, idx, -1);
	else if (e.key === "Home") target = firstEnabledIndex(props.options);
	else if (e.key === "End") target = lastEnabledIndex(props.options);
	else return;
	e.preventDefault();
	if (target >= 0) {
		const next = props.options[target];
		emit("change", next.value);
		btnMap.get(next.value)?.focus();
	}
}
</script>

<template>
	<div
		ref="groupEl"
		role="radiogroup"
		:aria-label="ariaLabel"
		:aria-orientation="orientation"
		:aria-disabled="disabled || undefined"
		:data-orientation="orientation"
		class="act-segmented"
	>
		<input v-if="name && !disabled" type="hidden" :name="name" :value="value" />
		<span
			v-if="rect"
			aria-hidden="true"
			class="act-segmented-indicator"
			:style="{ left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` }"
		/>
		<button
			v-for="(opt, idx) in options"
			:key="opt.value"
			:ref="(el) => setBtnRef(opt.value, el)"
			type="button"
			role="radio"
			:aria-checked="opt.value === value"
			:aria-disabled="disabled || opt.disabled || undefined"
			:disabled="disabled || Boolean(opt.disabled)"
			:tabindex="opt.value === value && !(disabled || opt.disabled) ? 0 : -1"
			class="act-segmented-option"
			@click="!(disabled || opt.disabled) && opt.value !== value && emit('change', opt.value)"
			@keydown="onKeyDown($event, idx)"
		>
			{{ opt.label }}
		</button>
	</div>
</template>
