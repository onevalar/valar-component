<script setup lang="ts">
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@valar/vue-ui/accordion";
import { Button } from "@valar/vue-ui/button";
import { Input } from "@valar/vue-ui/input";
import { computed, ref, watch } from "vue";
import {
	type FaqEntry,
	getInitialFaqOpenId,
	matchesFaqQuery,
	resolveFaqOpenId,
	splitHighlight,
} from "../../../groups/content/data";

const props = withDefaults(
	defineProps<{
		items: FaqEntry[];
		value?: string | null;
		defaultValue?: string | null;
		defaultOpenId?: string;
		defaultOpenFirst?: boolean;
		filter?: (item: FaqEntry, query: string) => boolean;
		hideSearch?: boolean;
		searchPlaceholder?: string;
		emptyMessage?: string;
		noResultsMessage?: string;
	}>(),
	{
		value: undefined,
		defaultValue: undefined,
		defaultOpenId: undefined,
		defaultOpenFirst: false,
		filter: undefined,
		hideSearch: false,
		searchPlaceholder: "搜索问答（如 token、键盘）…",
		emptyMessage: "暂无问答条目。",
		noResultsMessage: "没有匹配的问答。",
	},
);

const emit = defineEmits<{
	openChange: [openId: string | null];
	queryChange: [query: string];
}>();

const searchEl = ref<HTMLDivElement | null>(null);
const query = ref("");
const isControlled = computed(() => props.value !== undefined);
const uncontrolledOpenId = ref<string | null>(
	getInitialFaqOpenId(props.items, props.defaultValue, props.defaultOpenId, props.defaultOpenFirst),
);
let wasSearching = false;

const openId = computed(() => (isControlled.value ? (props.value ?? null) : uncontrolledOpenId.value));
const searchActive = computed(() => !props.hideSearch && query.value.trim().length > 0);
const visibleItems = computed(() =>
	searchActive.value
		? props.items.filter((item) =>
				props.filter ? props.filter(item, query.value) : matchesFaqQuery(item, query.value),
			)
		: props.items,
);
const accordionOpenId = computed(() =>
	resolveFaqOpenId(openId.value, visibleItems.value, searchActive.value, isControlled.value),
);

watch(
	[
		searchActive,
		accordionOpenId,
		() => props.items,
		() => props.hideSearch,
		() => props.defaultValue,
		() => props.defaultOpenId,
		() => props.defaultOpenFirst,
		isControlled,
	],
	() => {
		if (isControlled.value || props.hideSearch) return;
		if (searchActive.value) {
			wasSearching = true;
			if (accordionOpenId.value !== uncontrolledOpenId.value) {
				uncontrolledOpenId.value = accordionOpenId.value;
				emit("openChange", accordionOpenId.value);
			}
			return;
		}
		if (wasSearching) {
			wasSearching = false;
			const restored = getInitialFaqOpenId(
				props.items,
				props.defaultValue,
				props.defaultOpenId,
				props.defaultOpenFirst,
			);
			uncontrolledOpenId.value = restored;
			emit("openChange", restored);
			return;
		}
		if (
			uncontrolledOpenId.value &&
			!props.items.some((item) => item.id === uncontrolledOpenId.value && !item.disabled)
		) {
			uncontrolledOpenId.value = null;
			emit("openChange", null);
		}
	},
);

function updateQuery(next: string) {
	query.value = next;
	emit("queryChange", next);
}

function handleAccordionChange(next: string | string[] | undefined) {
	const resolved = typeof next === "string" && next ? next : null;
	if (!isControlled.value) {
		uncontrolledOpenId.value = resolved;
	}
	emit("openChange", resolved);
}

function onKeyDown(event: KeyboardEvent) {
	if (event.key === "Escape" && query.value) {
		event.preventDefault();
		updateQuery("");
	}
}

function clearSearch() {
	updateQuery("");
	searchEl.value?.querySelector<HTMLInputElement>("input")?.focus();
}
</script>

<template>
	<div class="vc-faq">
		<div v-if="!hideSearch" ref="searchEl" class="vc-faq-search">
			<Input
				type="search"
				class="vc-faq-input vc-focus"
				:aria-label="searchPlaceholder"
				:placeholder="searchPlaceholder"
				:model-value="query"
				@update:model-value="(v) => updateQuery(String(v))"
				@keydown="onKeyDown"
			/>
			<Button
				v-if="query"
				type="button"
				size="icon-xs"
				variant="ghost"
				class="vc-faq-clear vc-focus"
				aria-label="清空搜索"
				@click="clearSearch"
			>
				×
			</Button>
		</div>

		<output aria-live="polite" class="vc-sr-only">
			{{ searchActive ? `共找到 ${visibleItems.length} 条匹配问答` : "" }}
		</output>

		<div v-if="visibleItems.length === 0" class="vc-faq-empty">
			{{ searchActive ? noResultsMessage : emptyMessage }}
		</div>
		<Accordion
			v-else
			aria-label="常见问题"
			class="vc-faq-list"
			collapsible
			type="single"
			:model-value="accordionOpenId ?? ''"
			@update:model-value="handleAccordionChange"
		>
			<AccordionItem
				v-for="item in visibleItems"
				:key="item.id"
				class="vc-faq-item"
				:disabled="item.disabled"
				:value="item.id"
			>
				<AccordionTrigger class="vc-faq-trigger vc-focus">
					<span>
						<template v-for="(seg, i) in splitHighlight(item.question, query)" :key="i">
							<mark v-if="seg.match" class="vc-faq-mark">{{ seg.text }}</mark>
							<template v-else>{{ seg.text }}</template>
						</template>
					</span>
					<svg
						aria-hidden="true"
						class="vc-faq-chevron"
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						viewBox="0 0 24 24"
					>
						<path d="m6 9 6 6 6-6" />
					</svg>
				</AccordionTrigger>
				<AccordionContent class="vc-faq-answer-text">
					<template v-for="(seg, i) in splitHighlight(item.answer, query)" :key="i">
						<mark v-if="seg.match" class="vc-faq-mark">{{ seg.text }}</mark>
						<template v-else>{{ seg.text }}</template>
					</template>
				</AccordionContent>
			</AccordionItem>
		</Accordion>
	</div>
</template>
