<script setup lang="ts">
import { computed, ref, useId } from "vue";
import {
	buildCheckboxSections,
	getOrderedCheckboxValues,
	type CheckboxGroupOption,
} from "../../../groups/controls/data";

const props = withDefaults(
	defineProps<{
		options: CheckboxGroupOption[];
		modelValue?: string[];
		defaultValue?: string[];
		maxVisible?: number;
		name?: string;
		showMoreLabel?: string;
		showLessLabel?: string;
	}>(),
	{
		modelValue: undefined,
		defaultValue: () => [],
		name: "",
		showMoreLabel: "展开更多",
		showLessLabel: "收起",
	},
);

const emit = defineEmits<{
	"update:modelValue": [value: string[]];
	change: [value: string[]];
}>();

const uid = useId();
const internal = ref<string[]>([...props.defaultValue]);
const expanded = ref(false);
const selected = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));

const canCollapse = computed(
	() =>
		typeof props.maxVisible === "number" &&
		props.maxVisible > 0 &&
		props.options.length > props.maxVisible,
);

const forcedExpanded = computed(
	() =>
		canCollapse.value &&
		!expanded.value &&
		props.options.slice(props.maxVisible).some((opt) => selected.value.includes(opt.value)),
);

const isExpanded = computed(() => expanded.value || forcedExpanded.value);

const visibleOptions = computed(() =>
	canCollapse.value && !isExpanded.value
		? props.options.slice(0, props.maxVisible)
		: props.options,
);

const hiddenCount = computed(() =>
	canCollapse.value ? props.options.length - visibleOptions.value.length : 0,
);

const sections = computed(() => buildCheckboxSections(visibleOptions.value));

function describedBy(option: CheckboxGroupOption) {
	const ids: string[] = [];
	if (option.description) ids.push(`${uid}-desc-${option.value}`);
	if (option.disabled && option.disabledReason) ids.push(`${uid}-rsn-${option.value}`);
	return ids.join(" ") || undefined;
}

function toggle(option: CheckboxGroupOption) {
	if (option.disabled) return;
	const nextRaw = selected.value.includes(option.value)
		? selected.value.filter((v) => v !== option.value)
		: [...selected.value, option.value];
	const next = getOrderedCheckboxValues(props.options, nextRaw);
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
	emit("change", next);
}
</script>

<template>
	<p v-if="options.length === 0" class="vc-empty">暂无可选项</p>
	<div v-else class="vc-cbg" role="group" aria-label="多选项列表">
		<div
			v-for="(section, sectionIdx) in sections"
			:key="section.key"
			class="vc-cbg-section"
			:role="section.label ? 'group' : undefined"
			:aria-labelledby="section.label ? `${uid}-sec-${sectionIdx}` : undefined"
		>
			<p v-if="section.label" :id="`${uid}-sec-${sectionIdx}`" class="vc-cbg-heading">
				{{ section.label }}
			</p>
			<button
				v-for="option in section.options"
				:key="option.value"
				type="button"
				role="checkbox"
				:aria-checked="selected.includes(option.value)"
				:aria-labelledby="`${uid}-lbl-${option.value}`"
				:aria-describedby="describedBy(option)"
				:disabled="option.disabled"
				class="vc-cbg-row"
				@click="toggle(option)"
			>
				<span class="vc-cbg-indicator" aria-hidden="true">
					<svg class="vc-cbg-tick" viewBox="0 0 24 24">
						<path d="M5 12.5l4.5 4.5L19 7.5" />
					</svg>
				</span>
				<span class="vc-cbg-copy">
					<span :id="`${uid}-lbl-${option.value}`" class="vc-cbg-label">{{ option.label }}</span>
					<span v-if="option.description" :id="`${uid}-desc-${option.value}`" class="vc-cbg-desc">
						{{ option.description }}
					</span>
					<span
						v-if="option.disabled && option.disabledReason"
						:id="`${uid}-rsn-${option.value}`"
						class="vc-cbg-reason"
					>
						{{ option.disabledReason }}
					</span>
				</span>
			</button>
		</div>
		<template v-if="name">
			<input v-for="val in selected" :key="val" type="hidden" :name="name" :value="val" />
		</template>
		<button
			v-if="canCollapse && !forcedExpanded"
			type="button"
			class="vc-cbg-more"
			:aria-expanded="expanded"
			@click="expanded = !expanded"
		>
			{{ expanded ? showLessLabel : `${showMoreLabel} (${hiddenCount})` }}
		</button>
	</div>
</template>
