<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from "vue";
import { ratingKey, score, watchReset } from "./rating-utils.js";

const STAR_POINTS =
	"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

const props = withDefaults(
	defineProps<{
		modelValue?: number;
		defaultValue?: number;
		max?: number;
		readOnly?: boolean;
		disabled?: boolean;
		label?: string;
		name?: string;
	}>(),
	{
		modelValue: undefined,
		defaultValue: 0,
		max: 5,
		readOnly: false,
		name: "",
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: number];
	valueChange: [value: number];
}>();

const internal = ref(props.defaultValue);
const hoverValue = ref<number | null>(null);
const btnEls = ref<Array<HTMLButtonElement | null>>([]);
const max = computed(() => score(props.max, 100) || 1);
const initial = props.modelValue ?? props.defaultValue;
let stop: (() => void) | undefined;
onMounted(() => {
	stop = watchReset(btnEls.value[0], () => {
		hoverValue.value = null;
		if (props.modelValue === undefined) internal.value = initial;
		else if (props.modelValue !== initial) {
			emit("update:modelValue", initial);
			emit("valueChange", initial);
		}
	});
});
onUnmounted(() => stop?.());
const current = computed(() => score(props.modelValue ?? internal.value, max.value));
const preview = computed(() =>
	props.disabled || props.readOnly ? current.value : (hoverValue.value ?? current.value)
);

function update(next: number) {
	if (props.readOnly || props.disabled) return;
	hoverValue.value = null;
	if (current.value === next) return;
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
	emit("valueChange", next);
}

function handleKeyDown(event: KeyboardEvent, star: number) {
	const next = ratingKey(event, star, max.value);
	if (next === undefined) return;
	event.preventDefault();
	btnEls.value[next === 0 ? 0 : next - 1]?.focus();
	update(next);
}
</script>

<template>
	<div
		class="inline-flex flex-wrap text-foreground aria-disabled:opacity-50"
		data-slot="rating"
		role="radiogroup"
		:aria-label="`${label ?? 'Rating'}: ${current} / ${max}`"
		:aria-disabled="disabled"
		:aria-readonly="readOnly || undefined"
		:data-readonly="readOnly ? 'true' : undefined"
		@mouseleave="hoverValue = null"
	>
		<button
			v-for="index in max"
			:key="index"
			:ref="(el) => (btnEls[index - 1] = el as HTMLButtonElement | null)"
			type="button"
			role="radio"
			:aria-checked="current === index"
			:aria-label="`${index} / ${max}`"
			:data-active="index - 1 < preview ? 'true' : 'false'"
			:disabled="readOnly || disabled"
			:tabindex="readOnly ? -1 : current === index || (current === 0 && index === 1) ? 0 : -1"
			class="group grid size-7 place-items-center rounded-md outline-none focus-visible:bg-accent focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground"
			@click="update(current === index ? 0 : index)"
			@mouseenter="if (!readOnly && !disabled) hoverValue = index;"
			@focus="hoverValue = null"
			@keydown="handleKeyDown($event, index)"
		>
			<span>
				<svg
					class="size-5 stroke-current fill-none group-data-[active=true]:fill-current"
					viewBox="0 0 18 18"
					aria-hidden="true"
				>
					<polygon :points="STAR_POINTS" />
				</svg>
			</span>
		</button>
		<input v-if="name" type="hidden" :name="name" :value="current" :disabled="disabled" />
	</div>
</template>
