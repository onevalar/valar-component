<script lang="ts">
	import { untrack } from "svelte";
	import { Button } from "$lib/registry/ui/button/index.js";
	import {
		Empty,
		EmptyDescription,
		EmptyHeader,
		EmptyTitle,
	} from "$lib/registry/ui/empty/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import {
		collectAllBranchIds,
		treeLabels,
		styles,
		flattenVisibleTree,
		getSearchExpandIds,
		resolveFileIconKind,
		updateTreeSelection,
		type FileTreeNode,
	} from "./model.js";

	let {
		items,
		locale,
		defaultExpandedIds = [],
		defaultSelectedIds = [],
		selectionMode = "single",
		initialQuery = "",
		onExpand,
		onSelectChange,
		onSearch,
	}: {
		items: FileTreeNode[];
		locale?: string;
		defaultExpandedIds?: string[];
		defaultSelectedIds?: string[];
		selectionMode?: "single" | "multiple";
		initialQuery?: string;
		onExpand?: (id: string, expanded: boolean) => void;
		onSelectChange?: (ids: string[]) => void;
		onSearch?: (query: string) => void;
	} = $props();

	const text = $derived(treeLabels(locale));
	let boxEl = $state<HTMLDivElement | null>(null);
	let query = $state(untrack(() => initialQuery));
	let expanded = $state<Set<string>>(new Set(untrack(() => defaultExpandedIds)));
	let selected = $state<Set<string>>(new Set(untrack(() => defaultSelectedIds)));
	let focusedId = $state<string | null>(untrack(() => defaultSelectedIds[0] ?? null));
	const anchor = { current: untrack(() => focusedId) };
	let highlight = $state<{ top: number; left: number; width: number; height: number } | null>(null);

	$effect(() => {
		if (!query.trim()) return;
		const toExpand = getSearchExpandIds(items, query);
		if (toExpand.length === 0) return;
		let changed = false;
		const next = new Set(expanded);
		for (const id of toExpand) {
			if (!next.has(id)) {
				next.add(id);
				changed = true;
			}
		}
		if (changed) expanded = next;
	});

	const visible = $derived(flattenVisibleTree(items, expanded, query));
	const enabledVisible = $derived(visible.filter((n) => !n.disabled));
	const visibleIds = $derived(enabledVisible.map((n) => n.id));
	const activeTabId = $derived(
		focusedId && enabledVisible.some((n) => n.id === focusedId)
			? focusedId
			: (enabledVisible[0]?.id ?? null)
	);

	function moveHighlight(el: HTMLElement | null) {
		if (!el || !boxEl) return;
		const cr = boxEl.getBoundingClientRect();
		const er = el.getBoundingClientRect();
		highlight = {
			top: er.top - cr.top + boxEl.scrollTop,
			left: er.left - cr.left + boxEl.scrollLeft,
			width: er.width,
			height: er.height,
		};
	}

	function focusNodeById(id: string) {
		focusedId = id;
		const btn = boxEl?.querySelector<HTMLButtonElement>(`button[data-node-id="${CSS.escape(id)}"]`);
		if (btn) {
			btn.focus();
			moveHighlight(btn);
		}
	}

	function toggleBranch(id: string, force?: boolean) {
		const next = new Set(expanded);
		const was = next.has(id);
		const want = force ?? !was;
		if (want) next.add(id);
		else next.delete(id);
		expanded = next;
		if (want !== was) onExpand?.(id, want);
	}

	function activateNode(
		id: string,
		isBranch: boolean,
		opts: { additive?: boolean; range?: boolean }
	) {
		if (isBranch && !opts.additive && !opts.range) {
			toggleBranch(id);
		}
		const next = updateTreeSelection(selected, id, visibleIds, anchor.current, selectionMode, opts);
		selected = next;
		if (!opts.range) anchor.current = id;
		focusedId = id;
		onSelectChange?.([...next]);
	}

	function handleKeyDown(e: KeyboardEvent, node: (typeof visible)[number]) {
		const isOpen = expanded.has(node.id);
		const idx = enabledVisible.findIndex((n) => n.id === node.id);
		if (e.key === "ArrowDown") {
			e.preventDefault();
			const next = enabledVisible[Math.min(enabledVisible.length - 1, idx + 1)];
			if (next) focusNodeById(next.id);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			const prev = enabledVisible[Math.max(0, idx - 1)];
			if (prev) focusNodeById(prev.id);
		} else if (e.key === "Home") {
			e.preventDefault();
			if (enabledVisible[0]) focusNodeById(enabledVisible[0].id);
		} else if (e.key === "End") {
			e.preventDefault();
			const last = enabledVisible[enabledVisible.length - 1];
			if (last) focusNodeById(last.id);
		} else if (e.key === "ArrowRight") {
			e.preventDefault();
			if (!node.isBranch) return;
			if (!isOpen) toggleBranch(node.id, true);
			else if (enabledVisible[idx + 1]?.parentId === node.id)
				focusNodeById(enabledVisible[idx + 1].id);
		} else if (e.key === "ArrowLeft") {
			e.preventDefault();
			if (node.isBranch && isOpen) toggleBranch(node.id, false);
			else if (node.parentId) focusNodeById(node.parentId);
		} else if (e.key === "*") {
			e.preventDefault();
			const siblingBranches = visible
				.filter((n) => n.parentId === node.parentId && n.isBranch)
				.map((n) => n.id);
			expanded = new Set([...expanded, ...siblingBranches]);
		}
	}
</script>

<svelte:element this={"style"}>{styles}</svelte:element>

<div class="valar-file-tree-root">
	<div class="valar-file-tree-toolbar">
		<Input
			type="search"
			class="h-7 flex-1 basis-[120px] text-xs"
			placeholder={text.placeholder}
			aria-label={text.filter}
			bind:value={query}
			oninput={(e) => onSearch?.((e.currentTarget as HTMLInputElement).value)}
		/>
		<div class="valar-file-tree-btn-group">
			<Button
				size="xs"
				variant="outline"
				onclick={() => (expanded = new Set(collectAllBranchIds(items)))}
			>
				{text.expand}
			</Button>
			<Button size="xs" variant="outline" onclick={() => (expanded = new Set())}
				>{text.collapse}</Button
			>
		</div>
	</div>

	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div bind:this={boxEl} class="valar-file-tree-tree-box" onmouseleave={() => (highlight = null)}>
		{#if highlight}
			<div
				class="valar-file-tree-tree-highlight"
				aria-hidden="true"
				style="top: {highlight.top}px; left: {highlight.left}px; width: {highlight.width}px; height: {highlight.height}px"
			></div>
		{/if}

		{#if visible.length === 0}
			<Empty class="valar-file-tree-empty valar-file-tree-empty-compact" role="status">
				<EmptyHeader>
					<EmptyTitle class="valar-file-tree-empty-title"
						>{items.length ? text.noMatch : text.empty}</EmptyTitle
					>
					{#if items.length}<EmptyDescription class="valar-file-tree-empty-desc"
							>{text.hint}</EmptyDescription
						>{/if}
				</EmptyHeader>
			</Empty>
		{:else}
			<div
				class="valar-file-tree-tree-list"
				role="tree"
				aria-label={text.tree}
				aria-multiselectable={selectionMode === "multiple" ? true : undefined}
			>
				{#each visible as node (node.id)}
					{@const isOpen = expanded.has(node.id)}
					{@const isSelected = selected.has(node.id)}
					{@const iconKind = resolveFileIconKind(node.label)}
					<button
						type="button"
						class="valar-file-tree-tree-btn"
						data-node-id={node.id}
						role="treeitem"
						aria-level={node.level}
						aria-posinset={node.siblingIndex + 1}
						aria-setsize={node.siblingCount}
						aria-expanded={node.isBranch ? isOpen : undefined}
						aria-selected={isSelected}
						disabled={node.disabled}
						tabindex={node.disabled ? -1 : node.id === activeTabId ? 0 : -1}
						style="padding-inline-start: {8 + (node.level - 1) * 16}px"
						onmouseenter={(e) => moveHighlight(e.currentTarget)}
						onfocus={(e) => {
							focusedId = node.id;
							moveHighlight(e.currentTarget);
						}}
						onclick={(e) =>
							activateNode(node.id, node.isBranch, {
								additive: selectionMode === "multiple" && (e.ctrlKey || e.metaKey),
								range: selectionMode === "multiple" && e.shiftKey,
							})}
						onkeydown={(e) => handleKeyDown(e, node)}
					>
						<span class="valar-file-tree-tree-icon">
							{#if node.isBranch}
								<svg
									width="14"
									height="14"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="1.8"
									aria-hidden="true"
								>
									{#if isOpen}
										<path
											d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Zm0 3h18l-1.5 8a2 2 0 0 1-2 1.5h-11a2 2 0 0 1-2-1.5L3 10Z"
										/>
									{:else}
										<path
											d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
										/>
									{/if}
								</svg>
							{:else}
								<svg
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
									{#if iconKind === "code"}
										<path d="m10 13-2 2 2 2m4-4 2 2-2 2" />
									{:else if iconKind === "json"}
										<path d="M10 12c-1 0-1 1-1 2s0 2 1 2m4-4c1 0 1 1 1 2s0 2-1 2" />
									{:else if iconKind === "text"}
										<path d="M8 13h8M8 17h5" />
									{:else if iconKind === "config"}
										<circle cx="12" cy="15" r="2" />
									{/if}
								</svg>
							{/if}
						</span>
						<span
							class={node.highlight
								? "valar-file-tree-tree-label valar-file-tree-tree-label-hi"
								: "valar-file-tree-tree-label"}
							title={node.label}
						>
							{node.label}
						</span>
					</button>
				{/each}
			</div>
		{/if}
	</div>
</div>
