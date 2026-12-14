<script setup lang="ts">
import { computed, ref } from "vue";
import { ratingKey } from "../../../groups/controls/data";

const STAR_POINTS =
	"9 1.75 11.24 6.289 16.25 7.017 12.625 10.551 13.481 15.54 9 13.185 4.519 15.54 5.375 10.551 1.75 7.017 6.76 6.289 9 1.75";

const props = withDefaults(
	defineProps<{
		modelValue?: number;
		defaultValue?: number;
		max?: number;
		readOnly?: boolean;
		name?: string;
	}>(),
	{
		modelValue: undefined,
		defaultValue: 0,
		max: 5,
		readOnly: false,
		name: "",
	},
);

const emit = defineEmits<{
	"update:modelValue": [value: number];
	valueChange: [value: number];
}>();

const internal = ref(props.defaultValue);
const hoverValue = ref<number | null>(null);
const btnEls = ref<Array<HTMLButtonElement | null>>([]);
const current = computed(() =>
	props.modelValue !== undefined ? props.modelValue : internal.value,
);
const preview = computed(() => hoverValue.value ?? current.value);

function update(next: number) {
	if (props.readOnly) return;
	hoverValue.value = null;
	if (current.value === next) return;
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
	emit("valueChange", next);
}

function handleKeyDown(event: KeyboardEvent, star: number) {
	const next = ratingKey(event, star, props.max);
	if (next === undefined) return;
	event.preventDefault();
	btnEls.value[next === 0 ? 0 : next - 1]?.focus();
	update(next);
}
</script>

<template>
	<div
		class="vc-rating"
		role="radiogroup"
		aria-label="星级评分"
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
			:aria-label="`评分 ${index} 星`"
			:data-active="index - 1 < preview ? 'true' : 'false'"
			:disabled="readOnly"
			:tabindex="readOnly ? -1 : current === index || (current === 0 && index === 1) ? 0 : -1"
			class="vc-rating-btn"
			@click="update(current === index ? 0 : index)"
			@mouseenter="if (!readOnly) hoverValue = index;"
			@focus="hoverValue = null"
			@keydown="handleKeyDown($event, index)"
		>
			<span class="vc-rating-icon" :style="{ '--vc-stagger': `${(index - 1) * 25}ms` }">
				<svg class="vc-rating-svg" viewBox="0 0 18 18" aria-hidden="true">
					<polygon :points="STAR_POINTS" />
				</svg>
			</span>
		</button>
		<input v-if="name" type="hidden" :name="name" :value="current" :disabled="readOnly" />
	</div>
</template>
