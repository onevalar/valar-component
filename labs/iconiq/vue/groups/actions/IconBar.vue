<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from "vue";
import { Toggle } from "@valar/vue-ui/toggle";
import {
	firstEnabledIndex,
	isRtl,
	lastEnabledIndex,
	nextEnabledIndex,
	type IconBarEntry,
} from "../../../groups/actions/data";
import ActionIcon from "./ActionIcon.vue";

const props = withDefaults(
	defineProps<{
		items: IconBarEntry[];
		value: string | null;
		disabled?: boolean;
	}>(),
	{ disabled: false },
);

const emit = defineEmits<{ change: [value: string | null] }>();
const rootEl = ref<HTMLDivElement | null>(null);
const preview = reactive<Record<string, boolean>>({});
const widths = reactive<Record<string, number>>({});
const measureMap: Record<string, HTMLSpanElement | null> = {};
let ro: ResizeObserver | null = null;

function measureAll() {
	for (const item of props.items) {
		const el = measureMap[item.value];
		if (el) widths[item.value] = Math.ceil(el.getBoundingClientRect().width);
	}
}

onMounted(() => {
	measureAll();
	ro = new ResizeObserver(measureAll);
	for (const item of props.items) {
		const el = measureMap[item.value];
		if (el) ro.observe(el);
	}
});

onBeforeUnmount(() => {
	ro?.disconnect();
});

function isItemDisabled(item: IconBarEntry) {
	return props.disabled || Boolean(item.disabled);
}

function isExpanded(item: IconBarEntry) {
	return !isItemDisabled(item) && (props.value === item.value || Boolean(preview[item.value]));
}

function onSelect(item: IconBarEntry) {
	if (isItemDisabled(item)) return;
	emit("change", props.value === item.value ? null : item.value);
}

function onKeyDown(e: KeyboardEvent, idx: number) {
	const rtl = isRtl(rootEl.value);
	const normalized = props.items.map((it) => ({ disabled: isItemDisabled(it) }));
	let nextIdx = -1;
	if (e.key === "ArrowRight") nextIdx = nextEnabledIndex(normalized, idx, rtl ? -1 : 1);
	else if (e.key === "ArrowLeft") nextIdx = nextEnabledIndex(normalized, idx, rtl ? 1 : -1);
	else if (e.key === "Home") nextIdx = firstEnabledIndex(normalized);
	else if (e.key === "End") nextIdx = lastEnabledIndex(normalized);
	else return;
	e.preventDefault();
	if (nextIdx >= 0) {
		rootEl.value?.querySelectorAll<HTMLButtonElement>('[data-slot="toggle"]')[nextIdx]?.focus();
	}
}

function onFocus(e: FocusEvent, item: IconBarEntry) {
	const el = e.currentTarget as HTMLElement | null;
	if (!isItemDisabled(item) && el?.matches(":focus-visible")) {
		preview[item.value] = true;
	}
}
</script>

<template>
	<div ref="rootEl" role="toolbar" aria-label="快捷图标栏" aria-orientation="horizontal" class="act-iconbar">
		<Toggle
			v-for="(item, idx) in items"
			:key="item.value"
			variant="outline"
			size="default"
			class="act-iconbar-item"
			:aria-label="item.label"
			:model-value="value === item.value"
			:aria-expanded="isExpanded(item)"
			:disabled="isItemDisabled(item)"
			@update:model-value="onSelect(item)"
			@keydown="(e: KeyboardEvent) => onKeyDown(e, idx)"
			@mouseenter="() => { if (!isItemDisabled(item)) preview[item.value] = true; }"
			@mouseleave="preview[item.value] = false"
			@focus="(e: FocusEvent) => onFocus(e, item)"
			@blur="preview[item.value] = false"
		>
			<span class="act-iconbar-cell"><ActionIcon :name="item.icon" /></span>
			<span class="act-iconbar-label-clip" :style="{ width: `${isExpanded(item) ? widths[item.value] || 0 : 0}px` }">
				<span class="act-iconbar-label">{{ item.label }}</span>
			</span>
			<span
				:ref="(el) => { measureMap[item.value] = el as HTMLSpanElement | null; }"
				class="act-iconbar-measure"
				aria-hidden="true"
			>
				{{ item.label }}
			</span>
		</Toggle>
	</div>
</template>
