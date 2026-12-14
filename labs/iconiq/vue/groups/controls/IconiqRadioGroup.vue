<script setup lang="ts">
import { Label } from "@valar/vue-ui/label";
import { RadioGroup, RadioGroupItem } from "@valar/vue-ui/radio-group";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { getValidRadioSelection, type RadioOption } from "../../../groups/controls/data";

const props = withDefaults(
	defineProps<{
		options: RadioOption[];
		modelValue?: string;
		defaultValue?: string;
		name?: string;
		ariaLabel?: string;
	}>(),
	{
		modelValue: undefined,
		defaultValue: undefined,
		name: undefined,
		ariaLabel: "单选组",
	},
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
	change: [value: string];
}>();

const uid = useId();
const internal = ref<string | undefined>(
	getValidRadioSelection(props.options, props.defaultValue),
);
const selected = computed(() =>
	props.modelValue !== undefined ? props.modelValue : internal.value,
);

const itemEls = ref<Array<HTMLDivElement | null>>([]);
const radioRefs = ref<Array<{ $el?: HTMLElement | null } | null>>([]);
const pillTop = ref(0);
const pillHeight = ref(0);
const pillVisible = ref(false);
let observer: ResizeObserver | null = null;

function focusRadio(index: number) {
	const el = radioRefs.value[index]?.$el;
	if (el instanceof HTMLElement) el.focus();
}

function updatePill() {
	observer?.disconnect();
	const idx = props.options.findIndex((o) => o.value === selected.value);
	const el = idx >= 0 ? itemEls.value[idx] : null;
	if (el) {
		pillTop.value = el.offsetTop;
		pillHeight.value = el.offsetHeight;
		pillVisible.value = true;
		if (typeof ResizeObserver !== "undefined") {
			observer = new ResizeObserver(() => {
				pillTop.value = el.offsetTop;
				pillHeight.value = el.offsetHeight;
			});
			observer.observe(el);
		}
	} else {
		pillVisible.value = false;
	}
}

onMounted(() => {
	void nextTick(updatePill);
});

onBeforeUnmount(() => {
	observer?.disconnect();
});

watch(
	() => [selected.value, props.options] as const,
	() => {
		void nextTick(updatePill);
	},
);

function select(next: string) {
	if (!next || next === selected.value) return;
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
	emit("change", next);
}

function handleKeyDown(event: KeyboardEvent) {
	if (props.options.length === 0) return;
	if (event.key === "Home") {
		event.preventDefault();
		focusRadio(0);
		select(props.options[0].value);
	} else if (event.key === "End") {
		event.preventDefault();
		const last = props.options.length - 1;
		focusRadio(last);
		select(props.options[last].value);
	}
}
</script>

<template>
	<p v-if="options.length === 0" class="vc-empty">暂无可选项</p>
	<RadioGroup
		v-else
		class="vc-rg"
		:aria-label="ariaLabel"
		:name="name"
		:model-value="selected"
		@update:model-value="(next) => select(String(next))"
	>
		<div
			class="vc-rg-pill"
			aria-hidden="true"
			:style="{
				transform: `translateY(${pillTop}px)`,
				height: `${pillHeight}px`,
				opacity: pillVisible ? 1 : 0,
			}"
		/>
		<div
			v-for="(option, index) in options"
			:key="option.value"
			:ref="(el) => (itemEls[index] = el as HTMLDivElement | null)"
			class="vc-rg-item"
			:data-selected="option.value === selected ? 'true' : 'false'"
			@click="
				() => {
					focusRadio(index);
					select(option.value);
				}
			"
		>
			<RadioGroupItem
				:id="`${uid}-rg-${option.value}`"
				:ref="(el) => (radioRefs[index] = el as { $el?: HTMLElement | null } | null)"
				:value="option.value"
				:aria-describedby="option.description ? `${uid}-desc-${option.value}` : undefined"
				@keydown="handleKeyDown"
			/>
			<div class="vc-rg-copy">
				<Label :for="`${uid}-rg-${option.value}`" class="vc-rg-label">{{ option.label }}</Label>
				<span
					v-if="option.description"
					:id="`${uid}-desc-${option.value}`"
					class="vc-rg-desc"
				>
					{{ option.description }}
				</span>
			</div>
		</div>
	</RadioGroup>
</template>
