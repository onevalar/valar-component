<script setup lang="ts">
import { computed, h, ref, watch } from "vue";
import {
	collectAllBranchIds,
	treeLabels,
	styles,
	flattenVisibleTree,
	getSearchExpandIds,
	resolveFileIconKind,
	updateTreeSelection,
	type FileTreeNode,
} from "./model";
import { Button } from "../button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "../empty";
import { Input } from "../input";

const TreeStyles = () => h("style", { innerHTML: styles });

const props = withDefaults(
	defineProps<{
		items: FileTreeNode[];
		locale?: string;
		defaultExpandedIds?: string[];
		defaultSelectedIds?: string[];
		selectionMode?: "single" | "multiple";
		initialQuery?: string;
	}>(),
	{
		defaultExpandedIds: () => [],
		defaultSelectedIds: () => [],
		selectionMode: "single",
		initialQuery: "",
	}
);

const emit = defineEmits<{
	expand: [id: string, expanded: boolean];
	selectChange: [ids: string[]];
	search: [query: string];
}>();

const text = computed(() => treeLabels(props.locale));
const boxRef = ref<HTMLDivElement | null>(null);
const query = ref(props.initialQuery);
const expanded = ref<Set<string>>(new Set(props.defaultExpandedIds));
const selected = ref<Set<string>>(new Set(props.defaultSelectedIds));
const focusedId = ref<string | null>(props.defaultSelectedIds[0] ?? null);
const anchor = { current: focusedId.value };
const highlight = ref<{ top: number; left: number; width: number; height: number } | null>(null);

watch(
	[() => props.items, query],
	([items, q]) => {
		if (!q.trim()) return;
		const toExpand = getSearchExpandIds(items, q);
		if (toExpand.length === 0) return;
		let changed = false;
		const next = new Set(expanded.value);
		for (const id of toExpand) {
			if (!next.has(id)) {
				next.add(id);
				changed = true;
			}
		}
		if (changed) expanded.value = next;
	},
	{ immediate: true }
);

const visible = computed(() => flattenVisibleTree(props.items, expanded.value, query.value));
const enabledVisible = computed(() => visible.value.filter((n) => !n.disabled));
const visibleIds = computed(() => enabledVisible.value.map((n) => n.id));
const activeTabId = computed(() =>
	focusedId.value && enabledVisible.value.some((n) => n.id === focusedId.value)
		? focusedId.value
		: (enabledVisible.value[0]?.id ?? null)
);

function moveHighlight(el: HTMLElement | null) {
	const container = boxRef.value;
	if (!el || !container) return;
	const cr = container.getBoundingClientRect();
	const er = el.getBoundingClientRect();
	highlight.value = {
		top: er.top - cr.top + container.scrollTop,
		left: er.left - cr.left + container.scrollLeft,
		width: er.width,
		height: er.height,
	};
}

function focusNodeById(id: string) {
	focusedId.value = id;
	const btn = boxRef.value?.querySelector<HTMLButtonElement>(
		`button[data-node-id="${CSS.escape(id)}"]`
	);
	if (btn) {
		btn.focus();
		moveHighlight(btn);
	}
}

function toggleBranch(id: string, force?: boolean) {
	const next = new Set(expanded.value);
	const was = next.has(id);
	const want = force ?? !was;
	if (want) next.add(id);
	else next.delete(id);
	expanded.value = next;
	if (want !== was) emit("expand", id, want);
}

function activateNode(
	id: string,
	isBranch: boolean,
	opts: { additive?: boolean; range?: boolean }
) {
	if (isBranch && !opts.additive && !opts.range) {
		toggleBranch(id);
	}
	const next = updateTreeSelection(
		selected.value,
		id,
		visibleIds.value,
		anchor.current,
		props.selectionMode,
		opts
	);
	selected.value = next;
	if (!opts.range) anchor.current = id;
	focusedId.value = id;
	emit("selectChange", [...next]);
}

function handleKeyDown(e: KeyboardEvent, node: (typeof visible.value)[number]) {
	const isOpen = expanded.value.has(node.id);
	const idx = enabledVisible.value.findIndex((n) => n.id === node.id);
	if (e.key === "ArrowDown") {
		e.preventDefault();
		const next = enabledVisible.value[Math.min(enabledVisible.value.length - 1, idx + 1)];
		if (next) focusNodeById(next.id);
	} else if (e.key === "ArrowUp") {
		e.preventDefault();
		const prev = enabledVisible.value[Math.max(0, idx - 1)];
		if (prev) focusNodeById(prev.id);
	} else if (e.key === "Home") {
		e.preventDefault();
		if (enabledVisible.value[0]) focusNodeById(enabledVisible.value[0].id);
	} else if (e.key === "End") {
		e.preventDefault();
		const last = enabledVisible.value[enabledVisible.value.length - 1];
		if (last) focusNodeById(last.id);
	} else if (e.key === "ArrowRight") {
		e.preventDefault();
		if (!node.isBranch) return;
		if (!isOpen) toggleBranch(node.id, true);
		else if (enabledVisible.value[idx + 1]?.parentId === node.id)
			focusNodeById(enabledVisible.value[idx + 1].id);
	} else if (e.key === "ArrowLeft") {
		e.preventDefault();
		if (node.isBranch && isOpen) toggleBranch(node.id, false);
		else if (node.parentId) focusNodeById(node.parentId);
	} else if (e.key === "*") {
		e.preventDefault();
		const siblingBranches = visible.value
			.filter((n) => n.parentId === node.parentId && n.isBranch)
			.map((n) => n.id);
		expanded.value = new Set([...expanded.value, ...siblingBranches]);
	}
}

function onQueryUpdate(val: string | number) {
	const text = String(val);
	query.value = text;
	emit("search", text);
}
</script>

<template>
	<TreeStyles />
	<div class="valar-file-tree-root">
		<div class="valar-file-tree-toolbar">
			<Input
				type="search"
				class="h-7 flex-1 basis-[120px] text-xs"
				:placeholder="text.placeholder"
				:aria-label="text.filter"
				:model-value="query"
				@update:model-value="onQueryUpdate"
			/>
			<div class="valar-file-tree-btn-group">
				<Button size="xs" variant="outline" @click="expanded = new Set(collectAllBranchIds(items))">
					{{ text.expand }}
				</Button>
				<Button size="xs" variant="outline" @click="expanded = new Set()">{{
					text.collapse
				}}</Button>
			</div>
		</div>

		<div ref="boxRef" class="valar-file-tree-tree-box" @mouseleave="highlight = null">
			<div
				v-if="highlight"
				class="valar-file-tree-tree-highlight"
				aria-hidden="true"
				:style="{
					top: `${highlight.top}px`,
					left: `${highlight.left}px`,
					width: `${highlight.width}px`,
					height: `${highlight.height}px`,
				}"
			/>

			<Empty
				v-if="visible.length === 0"
				class="valar-file-tree-empty valar-file-tree-empty-compact"
				role="status"
			>
				<EmptyHeader>
					<EmptyTitle class="valar-file-tree-empty-title">{{
						items.length ? text.noMatch : text.empty
					}}</EmptyTitle>
					<EmptyDescription v-if="items.length" class="valar-file-tree-empty-desc">{{
						text.hint
					}}</EmptyDescription>
				</EmptyHeader>
			</Empty>

			<div
				v-else
				class="valar-file-tree-tree-list"
				role="tree"
				:aria-label="text.tree"
				:aria-multiselectable="selectionMode === 'multiple' ? 'true' : undefined"
			>
				<button
					v-for="node in visible"
					:key="node.id"
					type="button"
					class="valar-file-tree-tree-btn"
					:data-node-id="node.id"
					role="treeitem"
					:aria-level="node.level"
					:aria-posinset="node.siblingIndex + 1"
					:aria-setsize="node.siblingCount"
					:aria-expanded="node.isBranch ? expanded.has(node.id) : undefined"
					:aria-selected="selected.has(node.id)"
					:disabled="node.disabled"
					:tabindex="node.disabled ? -1 : node.id === activeTabId ? 0 : -1"
					:style="{ paddingInlineStart: `${8 + (node.level - 1) * 16}px` }"
					@mouseenter="moveHighlight($event.currentTarget as HTMLElement)"
					@focus="
						focusedId = node.id;
						moveHighlight($event.currentTarget as HTMLElement);
					"
					@click="
						activateNode(node.id, node.isBranch, {
							additive: selectionMode === 'multiple' && ($event.ctrlKey || $event.metaKey),
							range: selectionMode === 'multiple' && $event.shiftKey,
						})
					"
					@keydown="handleKeyDown($event, node)"
				>
					<span class="valar-file-tree-tree-icon">
						<svg
							v-if="node.isBranch"
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							aria-hidden="true"
						>
							<path
								v-if="expanded.has(node.id)"
								d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Zm0 3h18l-1.5 8a2 2 0 0 1-2 1.5h-11a2 2 0 0 1-2-1.5L3 10Z"
							/>
							<path
								v-else
								d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
							/>
						</svg>
						<svg
							v-else
							width="14"
							height="14"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="1.8"
							aria-hidden="true"
						>
							<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
							<path d="M14 2v6h6" />
							<path
								v-if="resolveFileIconKind(node.label) === 'code'"
								d="m10 13-2 2 2 2m4-4 2 2-2 2"
							/>
							<path
								v-else-if="resolveFileIconKind(node.label) === 'json'"
								d="M10 12c-1 0-1 1-1 2s0 2 1 2m4-4c1 0 1 1 1 2s0 2-1 2"
							/>
							<path v-else-if="resolveFileIconKind(node.label) === 'text'" d="M8 13h8M8 17h5" />
							<circle
								v-else-if="resolveFileIconKind(node.label) === 'config'"
								cx="12"
								cy="15"
								r="2"
							/>
						</svg>
					</span>
					<span
						:class="
							node.highlight
								? 'valar-file-tree-tree-label valar-file-tree-tree-label-hi'
								: 'valar-file-tree-tree-label'
						"
						:title="node.label"
					>
						{{ node.label }}
					</span>
				</button>
			</div>
		</div>
	</div>
</template>
