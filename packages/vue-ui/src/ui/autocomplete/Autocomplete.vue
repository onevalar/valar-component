<script setup lang="ts">
import { computed, ref, useId, watchPostEffect } from "vue";
import {
	matches,
	navigate,
	watchReset,
	listClass,
	optionClass,
	type AutocompleteOption,
} from "./suggestions";
import { Input } from "../input";
const props = defineProps<{
	label: string;
	name?: string;
	disabled?: boolean;
	options: readonly AutocompleteOption[];
}>();
const value = defineModel<string>({ default: "" });
const initial = value.value;
const root = ref<HTMLDivElement>();
watchPostEffect((cleanup) => {
	if (root.value)
		cleanup(
			watchReset(root.value, () => {
				value.value = initial;
				close();
			})
		);
});
const id = useId();
const active = ref(-1),
	open = ref(false);
const composing = ref(false);
const items = computed(() => matches(props.options, value.value));
const shown = computed(() => open.value && !props.disabled && items.value.length > 0);
function close() {
	open.value = false;
	active.value = -1;
}
function update(text: string | number) {
	value.value = String(text);
	active.value = -1;
	open.value = true;
}
function choose(item: AutocompleteOption) {
	if (!item.disabled) {
		update(item.label);
		close();
	}
}
function keydown(e: KeyboardEvent) {
	navigate(
		e,
		composing.value,
		shown.value,
		items.value,
		active.value,
		(i) => {
			active.value = i;
			open.value = true;
		},
		close,
		choose
	);
}
watchPostEffect(() => {
	if (shown.value && active.value >= 0)
		document.getElementById(`${id}-${active.value}`)?.scrollIntoView({ block: "nearest" });
});
</script>
<template>
	<div ref="root" class="relative min-w-0">
		<Input
			:name="name"
			:disabled="disabled"
			:model-value="value"
			:placeholder="label"
			:aria-label="label"
			autocomplete="off"
			role="combobox"
			aria-autocomplete="list"
			:aria-expanded="shown"
			:aria-controls="shown ? id : undefined"
			:aria-activedescendant="shown && items[active] ? `${id}-${active}` : undefined"
			@focus="open = true"
			@click="open = true"
			@blur="
				composing = false;
				close();
			"
			@update:model-value="update"
			@compositionstart="composing = true"
			@compositionend="composing = false"
			@keydown="keydown"
		/>
		<div v-if="shown" :id="id" role="listbox" :aria-label="label" :class="listClass">
			<div
				v-for="(item, i) in items"
				:key="item.label"
				role="option"
				:id="`${id}-${i}`"
				:aria-selected="i === active"
				:aria-disabled="!!item.disabled"
				:class="optionClass"
				@mousedown.prevent
				@pointermove="active = item.disabled ? -1 : i"
				@click="choose(item)"
			>
				{{ item.label }}
			</div>
		</div>
	</div>
</template>
