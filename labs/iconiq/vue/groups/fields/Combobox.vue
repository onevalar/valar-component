<script setup lang="ts">
import { Input as ValarInput } from "@valar/vue-ui/input";
import { isComposing } from "../../../keyboard";
import { computed, onBeforeUnmount, ref, useId, watch } from "vue";
import { matchesFuzzyQuery, type ComboboxOptionItem } from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		options: ComboboxOptionItem[];
		modelValue?: string;
		defaultValue?: string;
		placeholder?: string;
		emptyMessage?: string;
		disabled?: boolean;
		clearable?: boolean;
		openOnFocus?: boolean;
	}>(),
	{
		defaultValue: "",
		placeholder: "选择或搜索技术栈…",
		emptyMessage: "没有匹配的框架",
		disabled: false,
		clearable: true,
		openOnFocus: true,
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
}>();

const id = useId();
const listId = `${id}-list`;
const rootRef = ref<HTMLDivElement | null>(null);
const wrapRef = ref<HTMLDivElement | null>(null);
const internal = ref(props.defaultValue);
const value = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));
const selected = computed(() => props.options.find((o) => o.value === value.value));

function getInputEl(): HTMLInputElement | null {
	return wrapRef.value?.querySelector("input") ?? null;
}

const open = ref(false);
const editing = ref(false);
const query = ref("");
const activeIndex = ref(0);

const filtered = computed(() => {
	const q = editing.value ? query.value : "";
	return props.options.filter((o) => matchesFuzzyQuery(q, o.label, o.value, o.description));
});

const displayValue = computed(() => (editing.value ? query.value : (selected.value?.label ?? "")));

watch(
	() => filtered.value.length,
	(len) => {
		activeIndex.value = len ? Math.min(activeIndex.value, len - 1) : 0;
	}
);

function onPointerDown(e: PointerEvent) {
	if (!rootRef.value?.contains(e.target as Node)) {
		open.value = false;
		editing.value = false;
		query.value = "";
	}
}

watch(open, (isOpen) => {
	if (isOpen) document.addEventListener("pointerdown", onPointerDown);
	else document.removeEventListener("pointerdown", onPointerDown);
});

onBeforeUnmount(() => document.removeEventListener("pointerdown", onPointerDown));

function scrollActive(idx: number) {
	document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
}

function handleFocusOut(e: FocusEvent) {
	const next = e.relatedTarget as Node | null;
	if (!next || !rootRef.value?.contains(next)) {
		open.value = false;
		editing.value = false;
		query.value = "";
	}
}

function commit(next: string) {
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
}

function selectOption(opt: ComboboxOptionItem) {
	commit(opt.value);
	open.value = false;
	editing.value = false;
	query.value = "";
	getInputEl()?.focus();
}

function onKeyDown(e: KeyboardEvent) {
	if (props.disabled || isComposing(e)) return;
	const len = filtered.value.length;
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
	} else if (e.key === "Enter" && open.value && filtered.value[activeIndex.value]) {
		e.preventDefault();
		selectOption(filtered.value[activeIndex.value]);
	} else if ((e.key === "Escape" || e.key === "Tab") && open.value) {
		if (e.key === "Escape") e.preventDefault();
		open.value = false;
		editing.value = false;
		query.value = "";
	}
}
</script>

<template>
	<div ref="rootRef" class="vlf-stage" @focusout="handleFocusOut">
		<div class="vlf-anchor">
			<div class="vlf-shell" :data-disabled="disabled ? 'true' : undefined">
				<div ref="wrapRef" class="vlf-input-wrap">
					<ValarInput
						:id="id"
						type="text"
						role="combobox"
						aria-label="技术栈组合框"
						aria-autocomplete="list"
						aria-haspopup="listbox"
						:aria-expanded="open"
						:aria-controls="listId"
						:aria-activedescendant="open && filtered[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined"
						class="vlf-input"
						:placeholder="placeholder"
						:disabled="disabled"
						:model-value="displayValue"
						@focus="!disabled && openOnFocus && (open = true)"
						@update:model-value="
							(next) => {
								editing = true;
								query = String(next ?? '');
								open = true;
								activeIndex = 0;
							}
						"
						@keydown="onKeyDown"
					/>
				</div>
				<button
					v-if="clearable && value && !disabled"
					type="button"
					class="vlf-icon-btn"
					aria-label="清除选择"
					@mousedown.prevent
					@click="
						commit('');
						query = '';
						editing = false;
						getInputEl()?.focus();
					"
				>
					×
				</button>
				<button
					type="button"
					class="vlf-icon-btn"
					:aria-label="open ? '关闭下拉' : '展开下拉'"
					tabindex="-1"
					:disabled="disabled"
					@mousedown.prevent
					@click="
						open = !open;
						getInputEl()?.focus();
					"
				>
					<span class="vlf-chevron" :data-open="open ? 'true' : 'false'">▾</span>
				</button>
			</div>

			<div v-if="open" class="vlf-popup">
				<div :id="listId" class="vlf-list" role="listbox" aria-label="技术栈列表">
					<div v-if="filtered.length === 0" class="vlf-empty">{{ emptyMessage }}</div>
					<div
						v-for="(opt, idx) in filtered"
						v-else
						:key="opt.value"
						:id="`${listId}-opt-${idx}`"
						role="option"
						:aria-selected="opt.value === value"
						class="vlf-option"
						:data-active="idx === activeIndex ? 'true' : undefined"
						@mouseenter="activeIndex = idx"
						@mousedown.prevent="selectOption(opt)"
					>
						<div class="vlf-option-main">
							<span>{{ opt.label }}</span>
							<span v-if="opt.description" class="vlf-option-desc">{{ opt.description }}</span>
						</div>
						<span v-if="opt.value === value" class="vlf-check">✓</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
