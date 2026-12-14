<script setup lang="ts">
import { computed, ref, useId, watchPostEffect } from "vue";
import { mountWheel, selected, wheelClass, rowClass, type WheelPickerOption } from "./wheel";
const props = defineProps<{
	options: readonly WheelPickerOption[];
	label: string;
	disabled?: boolean;
	name?: string;
}>();
const value = defineModel<string>();
const emit = defineEmits<{ valueCommit: [value: string] }>();
const node = ref<HTMLDivElement>();
const id = useId();
const index = computed(() => selected(props.options, value.value));
const initial = props.options[index.value]?.value;
watchPostEffect((cleanup) => {
	const rows = props.options.map((o) => ({ ...o }));
	if (!node.value) return;
	const stop = mountWheel(node.value, index.value, selected(rows, initial), props.disabled, (i) => {
		value.value = rows[i].value;
		emit("valueCommit", rows[i].value);
	});
	if (stop) cleanup(stop);
});
</script>
<template>
	<div
		ref="node"
		role="listbox"
		:aria-label="label"
		:aria-disabled="disabled || index < 0"
		:aria-activedescendant="index < 0 ? undefined : `${id}-${index}`"
		:tabindex="disabled || index < 0 ? -1 : 0"
		:class="wheelClass"
	>
		<div
			v-for="(option, i) in options"
			:key="option.value"
			:id="`${id}-${i}`"
			role="option"
			:aria-disabled="!!option.disabled"
			:aria-selected="i === index"
			:class="rowClass"
		>
			{{ option.label }}
		</div>
	</div>
	<input
		v-if="name"
		type="hidden"
		:name="name"
		:disabled="disabled || index < 0"
		:value="options[index]?.value"
	/>
</template>
