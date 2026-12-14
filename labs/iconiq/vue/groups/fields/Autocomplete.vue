<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useId, watch } from "vue";
import { Input as ValarInput } from "@valar/vue-ui/input";
import { Label as ValarLabel } from "@valar/vue-ui/label";
import {
	filterAutocompleteOptions,
	groupByKey,
	type AutocompleteOption,
} from "../../../groups/fields/data";
import { isComposing } from "../../../keyboard";

const props = withDefaults(
	defineProps<{
		options: AutocompleteOption[];
		modelValue?: string;
		defaultValue?: string;
		label?: string;
		placeholder?: string;
		emptyMessage?: string;
		disabled?: boolean;
		showClear?: boolean;
		showTrigger?: boolean;
	}>(),
	{
		defaultValue: "",
		label: "快速搜索",
		placeholder: "输入页面或 Token 名称…",
		emptyMessage: "没有匹配项",
		disabled: false,
		showClear: true,
		showTrigger: true,
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
	select: [option: AutocompleteOption];
}>();

const id = useId();
const listId = `${id}-list`;
const rootRef = ref<HTMLDivElement | null>(null);
const wrapRef = ref<HTMLDivElement | null>(null);
const internal = ref(props.defaultValue);
const value = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));
const open = ref(false);
const activeIndex = ref(0);
let suppressFocusOpen = false;

function getInputEl(): HTMLInputElement | null {
	return wrapRef.value?.querySelector("input") ?? null;
}

const filtered = computed(() => filterAutocompleteOptions(props.options, value.value));
const groups = computed(() => groupByKey(filtered.value, (o) => o.group));
const flat = computed(() => groups.value.flatMap((g) => g.items));

watch(
	() => flat.value.length,
	(len) => {
		activeIndex.value = len ? Math.min(activeIndex.value, len - 1) : 0;
	}
);

function onPointerDown(e: PointerEvent) {
	if (!rootRef.value?.contains(e.target as Node)) open.value = false;
}

watch(open, (isOpen) => {
	if (isOpen) document.addEventListener("pointerdown", onPointerDown);
	else document.removeEventListener("pointerdown", onPointerDown);
});

onBeforeUnmount(() => document.removeEventListener("pointerdown", onPointerDown));

function updateValue(next: string) {
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
}

function handleFocusOut(e: FocusEvent) {
	const next = e.relatedTarget as Node | null;
	if (!next || !rootRef.value?.contains(next)) open.value = false;
}

function pick(option: AutocompleteOption) {
	updateValue(option.label);
	emit("select", option);
	open.value = false;
	suppressFocusOpen = true;
	getInputEl()?.focus();
	suppressFocusOpen = false;
}

function scrollActive(idx: number) {
	document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
}

function onKeyDown(e: KeyboardEvent) {
	if (props.disabled || isComposing(e)) return;
	const len = flat.value.length;
	if (e.key === "ArrowDown") {
		e.preventDefault();
		if (!open.value) {
			open.value = true;
			activeIndex.value = 0;
		} else if (len) {
			activeIndex.value = (activeIndex.value + 1) % len;
			scrollActive(activeIndex.value);
		}
	} else if (e.key === "ArrowUp") {
		e.preventDefault();
		if (!open.value) {
			open.value = true;
			activeIndex.value = Math.max(0, len - 1);
		} else if (len) {
			activeIndex.value = (activeIndex.value - 1 + len) % len;
			scrollActive(activeIndex.value);
		}
	} else if (e.key === "Home" && open.value && len) {
		e.preventDefault();
		activeIndex.value = 0;
		scrollActive(0);
	} else if (e.key === "End" && open.value && len) {
		e.preventDefault();
		activeIndex.value = len - 1;
		scrollActive(activeIndex.value);
	} else if (e.key === "Enter" && open.value && flat.value[activeIndex.value]) {
		e.preventDefault();
		pick(flat.value[activeIndex.value]);
	} else if (e.key === "Escape" && open.value) {
		e.preventDefault();
		open.value = false;
	}
}
</script>

<template>
	<div ref="rootRef" class="vlf-stage" @focusout="handleFocusOut">
		<ValarLabel v-if="label" class="vlf-label" :for="id">{{ label }}</ValarLabel>
		<div class="vlf-anchor">
			<div class="vlf-shell" :data-disabled="disabled ? 'true' : undefined">
				<div ref="wrapRef" class="vlf-input-wrap">
					<ValarInput
						:id="id"
						type="text"
						role="combobox"
						aria-autocomplete="list"
						aria-haspopup="listbox"
						:aria-expanded="open"
						:aria-controls="listId"
						:aria-activedescendant="open && flat[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined"
						class="vlf-input"
						:placeholder="placeholder"
						:disabled="disabled"
						:model-value="value"
						@focus="!disabled && !suppressFocusOpen && (open = true)"
						@update:model-value="
							(next) => {
								updateValue(String(next ?? ''));
								open = true;
								activeIndex = 0;
							}
						"
						@keydown="onKeyDown"
					/>
				</div>
				<button
					v-if="showClear && value && !disabled"
					type="button"
					class="vlf-icon-btn"
					aria-label="清空输入"
					@mousedown.prevent
					@click="
						updateValue('');
						open = true;
						getInputEl()?.focus();
					"
				>
					×
				</button>
				<button
					v-if="showTrigger"
					type="button"
					class="vlf-icon-btn"
					:aria-label="open ? '收起建议' : '展开建议'"
					tabindex="-1"
					:disabled="disabled"
					@mousedown.prevent
					@click="
						open = !open;
						if (open) getInputEl()?.focus();
					"
				>
					<span class="vlf-chevron" :data-open="open ? 'true' : 'false'">▾</span>
				</button>
			</div>

			<div v-if="open" class="vlf-popup">
				<div :id="listId" class="vlf-list" role="listbox" :aria-label="label" tabindex="-1">
					<div v-if="flat.length === 0" class="vlf-empty">{{ emptyMessage }}</div>
					<template v-else>
						<div v-for="grp in groups" :key="grp.group ?? 'default'" role="group" :aria-label="grp.group">
							<div v-if="grp.group" class="vlf-group-label">{{ grp.group }}</div>
							<div
								v-for="item in grp.items"
								:key="item.value"
								:id="`${listId}-opt-${flat.indexOf(item)}`"
								role="option"
								:aria-selected="flat.indexOf(item) === activeIndex"
								class="vlf-option"
								:data-active="flat.indexOf(item) === activeIndex ? 'true' : undefined"
								@mouseenter="activeIndex = flat.indexOf(item)"
								@mousedown.prevent="pick(item)"
							>
								<div class="vlf-option-main">
									<span>{{ item.label }}</span>
									<span v-if="item.hint" class="vlf-option-desc">{{ item.hint }}</span>
								</div>
							</div>
						</div>
					</template>
				</div>
				<div class="vlf-status" aria-live="polite">
					<span>{{ flat.length ? `匹配 ${flat.length} 项` : "0 项匹配" }}</span>
					<span>Enter 选定</span>
				</div>
			</div>
		</div>
	</div>
</template>
