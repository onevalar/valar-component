<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@valar/vue-ui/tabs";
import type { TabItem } from "../../../groups/actions/data";
import ActionIcon from "./ActionIcon.vue";

const props = withDefaults(
	defineProps<{
		items: TabItem[];
		value: string;
		variant?: "pill" | "underline";
		orientation?: "horizontal" | "vertical";
		disabled?: boolean;
	}>(),
	{
		variant: "pill",
		orientation: "horizontal",
		disabled: false,
	},
);

const emit = defineEmits<{ change: [value: string] }>();
const rootEl = ref<HTMLDivElement | null>(null);
const rect = ref<{ left: number; top: number; width: number; height: number } | null>(null);
let ro: ResizeObserver | null = null;

function measure() {
	const list = rootEl.value?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
	const active = list?.querySelector<HTMLElement>('[data-slot="tabs-trigger"][aria-selected="true"]');
	if (!list || !active) {
		rect.value = null;
		return;
	}
	rect.value = {
		left: active.offsetLeft,
		top: active.offsetTop,
		width: active.offsetWidth,
		height: active.offsetHeight,
	};
}

onMounted(() => {
	measure();
	const list = rootEl.value?.querySelector<HTMLElement>('[data-slot="tabs-list"]');
	if (list) {
		ro = new ResizeObserver(measure);
		ro.observe(list);
	}
});

onBeforeUnmount(() => {
	ro?.disconnect();
});

watch(
	() => [props.value, props.variant, props.orientation],
	() => {
		nextTick(measure);
	},
);

const listVariant = computed(() => (props.variant === "underline" ? "line" : "default"));

const indicatorStyle = computed(() => {
	if (!rect.value) return null;
	if (props.variant === "pill") {
		return {
			left: `${rect.value.left}px`,
			top: `${rect.value.top}px`,
			width: `${rect.value.width}px`,
			height: `${rect.value.height}px`,
		};
	}
	if (props.orientation === "vertical") {
		return {
			right: "0px",
			top: `${rect.value.top}px`,
			width: "2px",
			height: `${rect.value.height}px`,
		};
	}
	return {
		left: `${rect.value.left}px`,
		bottom: "0px",
		width: `${rect.value.width}px`,
		height: "2px",
	};
});
</script>

<template>
	<div ref="rootEl" style="width: 100%">
		<Tabs
			:model-value="value"
			:orientation="orientation"
			:disabled="disabled"
			:loop="true"
			class="act-tabs"
			@update:model-value="(next) => emit('change', String(next))"
		>
			<TabsList :variant="listVariant" class="act-tabs-list">
				<span
					v-if="indicatorStyle"
					aria-hidden="true"
					class="act-tabs-indicator"
					:data-variant="variant"
					:style="indicatorStyle"
				/>
				<TabsTrigger
					v-for="tab in items"
					:key="tab.value"
					:value="tab.value"
					:disabled="disabled || Boolean(tab.disabled)"
					class="act-tabs-trigger"
				>
					<ActionIcon :name="tab.icon" />
					<span>{{ tab.label }}</span>
					<span v-if="tab.badge" class="act-tabs-badge">{{ tab.badge }}</span>
				</TabsTrigger>
			</TabsList>
			<TabsContent v-for="tab in items" :key="tab.value" :value="tab.value">
				<div :key="value === tab.value ? `${tab.value}-active` : tab.value" class="act-tabs-panel">
					<p class="act-tabs-panel-title">{{ tab.title }}</p>
					<p class="act-tabs-panel-body">{{ tab.body }}</p>
				</div>
			</TabsContent>
		</Tabs>
	</div>
</template>
