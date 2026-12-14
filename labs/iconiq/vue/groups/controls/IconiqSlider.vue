<script setup lang="ts">
import { Slider } from "@valar/vue-ui/slider";
import { computed, ref, useId } from "vue";
import {
	formatSliderValue,
	isRtlDocument,
	sliderValueToPercent,
	snapSliderRange,
	snapSliderValue,
	type SliderMark,
} from "../../../groups/controls/data";

const props = withDefaults(
	defineProps<{
		modelValue?: number | [number, number];
		defaultValue?: number | [number, number];
		min?: number;
		max?: number;
		step?: number;
		range?: boolean;
		label?: string;
		showValue?: boolean;
		formatValue?: (n: number) => string;
		marks?: SliderMark[];
		marksInteractive?: boolean;
		disabled?: boolean;
		readOnly?: boolean;
		invalid?: boolean;
		description?: string;
		errorMessage?: string;
		name?: string;
	}>(),
	{
		modelValue: undefined,
		defaultValue: undefined,
		min: 0,
		max: 100,
		step: 1,
		range: false,
		label: "",
		showValue: true,
		formatValue: undefined,
		marks: () => [],
		marksInteractive: true,
		disabled: false,
		readOnly: false,
		invalid: false,
		description: "",
		errorMessage: "",
		name: "",
	},
);

const emit = defineEmits<{
	"update:modelValue": [value: number | [number, number]];
	change: [value: number | [number, number]];
	valueCommit: [value: number | [number, number]];
}>();

const uid = useId();
const internal = ref<number | [number, number]>(
	props.range
		? snapSliderRange(
				Array.isArray(props.defaultValue) ? props.defaultValue : [25, 75],
				props.min,
				props.max,
				props.step,
			)
		: snapSliderValue(
				typeof props.defaultValue === "number" ? props.defaultValue : 50,
				props.min,
				props.max,
				props.step,
			),
);

const isRtl = isRtlDocument();
const dir = isRtl ? "rtl" : "ltr";
const current = computed<number | [number, number]>(() =>
	props.modelValue !== undefined ? props.modelValue : internal.value,
);
const singleVal = computed(() =>
	typeof current.value === "number" ? current.value : props.min,
);
const rangeVal = computed<[number, number]>(() =>
	Array.isArray(current.value) ? current.value : [props.min, props.max],
);
const blocked = computed(() => props.disabled || props.readOnly);
const displayText = computed(() =>
	formatSliderValue(current.value, props.range, 0, props.formatValue),
);
const labelId = computed(() => (props.label ? `${uid}-label` : undefined));
const descId = computed(() => (props.description ? `${uid}-desc` : undefined));
const errId = computed(() => (props.errorMessage ? `${uid}-err` : undefined));
const describedBy = computed(() => [descId.value, errId.value].filter(Boolean).join(" ") || undefined);
const showInvalid = computed(() => props.invalid || Boolean(props.errorMessage));

function commitChange(next: number | [number, number], commit = false) {
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
	emit("change", next);
	if (commit) emit("valueCommit", next);
}

function handleSingleUpdate(next: number) {
	if (blocked.value) return;
	commitChange(next);
}

function handleRangeUpdate(next: number[] | undefined) {
	if (blocked.value || !next) return;
	const tuple: [number, number] = [next[0] ?? props.min, next[1] ?? props.max];
	commitChange(tuple);
}

function handleRangeCommit(next: number[]) {
	const tuple: [number, number] = [next[0] ?? props.min, next[1] ?? props.max];
	emit("valueCommit", tuple);
}

function handleSingleKeyDown(event: KeyboardEvent) {
	if (!isRtl || blocked.value) return;
	if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
	event.preventDefault();
	const delta = event.shiftKey ? props.step * 2 : props.step;
	const next = snapSliderValue(
		singleVal.value + (event.key === "ArrowLeft" ? delta : -delta),
		props.min,
		props.max,
		props.step,
	);
	if (next !== singleVal.value) commitChange(next, true);
}

function handleMarkClick(markVal: number) {
	if (blocked.value || !props.marksInteractive) return;
	const snapped = snapSliderValue(markVal, props.min, props.max, props.step);
	if (props.range && Array.isArray(current.value)) {
		const chosen: 0 | 1 =
			Math.abs(snapped - current.value[0]) <= Math.abs(snapped - current.value[1]) ? 0 : 1;
		const nextTuple: [number, number] =
			chosen === 0
				? [Math.min(snapped, current.value[1]), current.value[1]]
				: [current.value[0], Math.max(snapped, current.value[0])];
		commitChange(nextTuple, true);
	} else {
		commitChange(snapped, true);
	}
}

function markPos(val: number) {
	const pct = sliderValueToPercent(val, props.min, props.max);
	return isRtl ? 100 - pct : pct;
}
</script>

<template>
	<div class="vc-slider">
		<div v-if="label || showValue" class="vc-slider-head">
			<span v-if="label" :id="labelId" class="vc-slider-label">{{ label }}</span>
			<span v-if="showValue" class="vc-slider-value">{{ displayText }}</span>
		</div>
		<div class="vc-slider-fx" :data-invalid="showInvalid ? 'true' : undefined">
			<Slider
				v-if="range"
				type="multiple"
				:min="min"
				:max="max"
				:step="step"
				:dir="dir"
				:disabled="blocked"
				:model-value="rangeVal"
				:aria-labelledby="labelId"
				:aria-label="label ? undefined : '滑块'"
				:aria-describedby="describedBy"
				:aria-invalid="showInvalid || undefined"
				:aria-valuetext="displayText"
				:thumb-labels="label ? [`${label}下限`, `${label}上限`] : ['下限', '上限']"
				@update:model-value="handleRangeUpdate"
				@value-commit="handleRangeCommit"
			/>
			<Slider
				v-else
				type="single"
				:min="min"
				:max="max"
				:step="step"
				:dir="dir"
				:disabled="blocked"
				:model-value="singleVal"
				:aria-labelledby="labelId"
				:aria-label="label ? undefined : '滑块'"
				:aria-describedby="describedBy"
				:aria-invalid="showInvalid || undefined"
				:aria-valuetext="displayText"
				@keydown="handleSingleKeyDown"
				@update:model-value="handleSingleUpdate"
				@value-commit="(next) => emit('valueCommit', next)"
			/>
		</div>
		<div v-if="marks.length > 0" class="vc-slider-marks">
			<button
				v-for="mark in marks"
				:key="mark.value"
				type="button"
				class="vc-slider-mark"
				:data-edge="markPos(mark.value) <= 2 ? 'start' : markPos(mark.value) >= 98 ? 'end' : undefined"
				:disabled="blocked || !marksInteractive"
				:style="{ left: `${markPos(mark.value)}%` }"
				@click="handleMarkClick(mark.value)"
			>
				{{ mark.label ?? mark.value }}
			</button>
		</div>
		<template v-if="name">
			<template v-if="range && Array.isArray(current)">
				<input type="hidden" :name="`${name}[0]`" :value="current[0]" :disabled="disabled" />
				<input type="hidden" :name="`${name}[1]`" :value="current[1]" :disabled="disabled" />
			</template>
			<input v-else type="hidden" :name="name" :value="current as number" :disabled="disabled" />
		</template>
		<p v-if="description" :id="descId" class="vc-slider-desc">{{ description }}</p>
		<p v-if="errorMessage" :id="errId" class="vc-slider-error" role="alert">{{ errorMessage }}</p>
	</div>
</template>
