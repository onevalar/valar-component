<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { Input as ValarInput } from "@valar/vue-ui/input";
import { Kbd as ValarKbd } from "@valar/vue-ui/kbd";
import { commandKey, firstEnabledIndex, paletteShortcut } from "../../../groups/fields/command-keys";
import {
	ASYNC_COMMAND_RESULTS,
	groupByKey,
	matchesFuzzyQuery,
	type CommandItemData,
} from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		items: CommandItemData[];
		defaultOpen?: boolean;
		placeholder?: string;
		emptyMessage?: string;
	}>(),
	{
		defaultOpen: false,
		placeholder: "搜索命令或输入 val…",
		emptyMessage: "未找到匹配命令",
	}
);

const emit = defineEmits<{
	openChange: [open: boolean];
	select: [item: CommandItemData];
	navigate: [href: string, item: CommandItemData];
}>();

const id = useId();
const listId = `${id}-list`;
const headRef = ref<HTMLDivElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);

function getInputEl(): HTMLInputElement | null {
	return headRef.value?.querySelector("input") ?? null;
}

const open = ref(props.defaultOpen);
const query = ref("");
const recent = ref<CommandItemData[]>([]);
const asyncItems = ref<CommandItemData[]>([]);
const loading = ref(false);
const activeIndex = ref(0);
let searchTimer: ReturnType<typeof setTimeout> | undefined;

function setOpenState(next: boolean) {
	if (next) activeIndex.value = firstEnabledIndex(flat.value);
	open.value = next;
	emit("openChange", next);
	if (!next) {
		query.value = "";
		nextTick(() => triggerRef.value?.focus());
	}
}

function onGlobalKeyDown(e: KeyboardEvent) {
	paletteShortcut(e, getInputEl(), setOpenState);
}

onMounted(() => {
	window.addEventListener("keydown", onGlobalKeyDown);
	if (open.value) nextTick(() => getInputEl()?.focus());
});

onBeforeUnmount(() => {
	window.removeEventListener("keydown", onGlobalKeyDown);
	clearTimeout(searchTimer);
});

watch(open, async (isOpen) => {
	if (isOpen) {
		await nextTick();
		getInputEl()?.focus();
	}
});

watch([open, query], ([isOpen, q]) => {
	clearTimeout(searchTimer);
	if (!isOpen || !q.trim() || props.items.length === 0) {
		asyncItems.value = [];
		loading.value = false;
		return;
	}
	loading.value = true;
	searchTimer = setTimeout(() => {
		asyncItems.value = ASYNC_COMMAND_RESULTS.filter((r) =>
			matchesFuzzyQuery(q, r.label, r.description, ...(r.keywords ?? []))
		);
		loading.value = false;
	}, 120);
});

const sections = computed(() => {
	const result: Array<{ group: string; items: CommandItemData[] }> = [];
	const q = query.value.trim();
	if (!q && recent.value.length) {
		result.push({ group: "最近使用", items: recent.value });
	}
	const matched = props.items.filter((item) =>
		(q || !recent.value.some((r) => r.id === item.id)) &&
		matchesFuzzyQuery(q, item.label, item.description, item.group, ...(item.keywords ?? []))
	);
	for (const g of groupByKey(matched, (i) => i.group)) {
		result.push({ group: g.group ?? "命令", items: g.items });
	}
	if (asyncItems.value.length) {
		result.push({ group: "检索结果", items: asyncItems.value });
	}
	return result;
});

const flat = computed(() => sections.value.flatMap((s) => s.items));

watch(
	flat,
	(list) => {
		const item = list[activeIndex.value];
		if (!item || item.disabled) activeIndex.value = firstEnabledIndex(list);
	},
	{ immediate: true }
);

function runItem(item: CommandItemData) {
	if (item.disabled) return;
	recent.value = [item, ...recent.value.filter((r) => r.id !== item.id)].slice(0, 3);
	if (item.href) emit("navigate", item.href, item);
	emit("select", item);
	setOpenState(false);
}

function onKeyDown(e: KeyboardEvent) {
	if (!loading.value) activeIndex.value = commandKey(e, flat.value, activeIndex.value, listId, runItem);
}
</script>

<template>
	<div class="vlf-stage" style="align-items: center">
		<button
			ref="triggerRef"
			type="button"
			class="vlf-trigger"
			style="max-width: 260px"
			aria-haspopup="dialog"
			:aria-expanded="open"
			@click="setOpenState(true)"
		>
			<span>打开命令面板</span>
			<ValarKbd appearance="compact">⌘K</ValarKbd>
		</button>

		<div v-if="open" class="vlf-cmd-backdrop" @mousedown.self="setOpenState(false)">
			<div class="vlf-cmd-dialog" role="dialog" aria-modal="true" aria-label="命令面板">
				<div ref="headRef" class="vlf-cmd-head">
					<ValarInput
						type="text"
						role="combobox"
						aria-label="搜索命令"
						aria-autocomplete="list"
						aria-haspopup="listbox"
						aria-expanded="true"
						:aria-controls="listId"
						:aria-activedescendant="activeIndex >= 0 && flat[activeIndex] && !flat[activeIndex].disabled ? `${listId}-opt-${activeIndex}` : undefined"
						class="vlf-input"
						:placeholder="placeholder"
						:model-value="query"
						@update:model-value="
							(next) => {
								query = String(next ?? '');
								activeIndex = 0;
							}
						"
						@keydown="onKeyDown"
					/>
					<button
						type="button"
						class="vlf-icon-btn"
						aria-label="关闭命令面板"
						@click="setOpenState(false)"
					>
						×
					</button>
				</div>

				<div :id="listId" class="vlf-list" role="listbox" aria-label="命令列表" :aria-busy="loading || undefined">
					<div v-if="loading" class="vlf-empty" role="status">检索中…</div>
					<div v-else-if="flat.length === 0" class="vlf-empty" role="status">{{ emptyMessage }}</div>
					<template v-else>
						<div v-for="sec in sections" :key="sec.group" role="group" :aria-label="sec.group">
							<div class="vlf-group-label">{{ sec.group }}</div>
							<div
								v-for="item in sec.items"
								:key="`${sec.group}-${item.id}`"
								:id="`${listId}-opt-${flat.indexOf(item)}`"
								role="option"
								:aria-selected="flat.indexOf(item) === activeIndex && !item.disabled"
								:aria-disabled="item.disabled || undefined"
								class="vlf-option"
								:data-active="flat.indexOf(item) === activeIndex && !item.disabled ? 'true' : undefined"
								@mousemove="!item.disabled && (activeIndex = flat.indexOf(item))"
								@mousedown.prevent="runItem(item)"
							>
								<div class="vlf-option-main">
									<span>{{ item.label }}</span>
									<span v-if="item.description" class="vlf-option-desc">{{ item.description }}</span>
								</div>
								<ValarKbd v-if="item.shortcut" appearance="compact">{{ item.shortcut }}</ValarKbd>
							</div>
						</div>
					</template>
				</div>

				<div class="vlf-cmd-foot">
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">↑↓</ValarKbd>移动</span>
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">↵</ValarKbd>执行</span>
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">esc</ValarKbd>关闭</span>
				</div>
			</div>
		</div>
	</div>
</template>
