import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "./button.tsx";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "./empty.tsx";
import {
	collectAllBranchIds,
	treeLabels,
	styles,
	flattenVisibleTree,
	getSearchExpandIds,
	resolveFileIconKind,
	updateTreeSelection,
	type FileTreeNode,
} from "./file-tree-model.ts";
import { Input } from "./input.tsx";

export type FileTreeProps = {
	items: FileTreeNode[];
	locale?: string;
	defaultExpandedIds?: string[];
	defaultSelectedIds?: string[];
	selectionMode?: "single" | "multiple";
	initialQuery?: string;
	onExpand?: (id: string, expanded: boolean) => void;
	onSelectChange?: (ids: string[]) => void;
	onSearch?: (query: string) => void;
};

type HighlightBox = { top: number; left: number; width: number; height: number };

function NodeIcon({
	isBranch,
	isOpen,
	label,
}: {
	isBranch: boolean;
	isOpen: boolean;
	label: string;
}) {
	if (isBranch) {
		return (
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.8"
				aria-hidden="true"
			>
				{isOpen ? (
					<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3V7Zm0 3h18l-1.5 8a2 2 0 0 1-2 1.5h-11a2 2 0 0 1-2-1.5L3 10Z" />
				) : (
					<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
				)}
			</svg>
		);
	}
	const kind = resolveFileIconKind(label);
	return (
		<svg
			width="14"
			height="14"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			aria-hidden="true"
		>
			<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
			<path d="M14 2v6h6" />
			{kind === "code" && <path d="m10 13-2 2 2 2m4-4 2 2-2 2" />}
			{kind === "json" && <path d="M10 12c-1 0-1 1-1 2s0 2 1 2m4-4c1 0 1 1 1 2s0 2-1 2" />}
			{kind === "text" && <path d="M8 13h8M8 17h5" />}
			{kind === "config" && <circle cx="12" cy="15" r="2" />}
		</svg>
	);
}

export function FileTree({
	items,
	locale,
	defaultExpandedIds = [],
	defaultSelectedIds = [],
	selectionMode = "single",
	initialQuery = "",
	onExpand,
	onSelectChange,
	onSearch,
}: FileTreeProps) {
	const text = treeLabels(locale);
	const anchor = useRef<string | null>(defaultSelectedIds[0] ?? null);
	const boxRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState(initialQuery);
	const [expanded, setExpanded] = useState<Set<string>>(() => new Set(defaultExpandedIds));
	const [selected, setSelected] = useState<Set<string>>(() => new Set(defaultSelectedIds));
	const [focusedId, setFocusedId] = useState<string | null>(defaultSelectedIds[0] ?? null);
	const [highlight, setHighlight] = useState<HighlightBox | null>(null);

	useEffect(() => {
		if (!query.trim()) return;
		const toExpand = getSearchExpandIds(items, query);
		if (toExpand.length === 0) return;
		setExpanded((prev) => {
			let changed = false;
			const next = new Set(prev);
			for (const id of toExpand) {
				if (!next.has(id)) {
					next.add(id);
					changed = true;
				}
			}
			return changed ? next : prev;
		});
	}, [items, query]);

	const visible = useMemo(
		() => flattenVisibleTree(items, expanded, query),
		[items, expanded, query]
	);

	const enabledVisible = useMemo(() => visible.filter((n) => !n.disabled), [visible]);
	const visibleIds = useMemo(() => enabledVisible.map((n) => n.id), [enabledVisible]);

	const moveHighlight = (el: HTMLElement | null) => {
		const container = boxRef.current;
		if (!el || !container) return;
		const cr = container.getBoundingClientRect();
		const er = el.getBoundingClientRect();
		setHighlight({
			top: er.top - cr.top + container.scrollTop,
			left: er.left - cr.left + container.scrollLeft,
			width: er.width,
			height: er.height,
		});
	};

	const focusNodeById = (id: string) => {
		setFocusedId(id);
		const btn = boxRef.current?.querySelector<HTMLButtonElement>(
			`button[data-node-id="${CSS.escape(id)}"]`
		);
		if (btn) {
			btn.focus();
			moveHighlight(btn);
		}
	};

	const toggleBranch = (id: string, force?: boolean) => {
		const prev = expanded;
		const next = new Set(prev);
		const was = next.has(id);
		const want = force ?? !was;
		if (want) next.add(id);
		else next.delete(id);
		if (want !== was) onExpand?.(id, want);
		setExpanded(next);
	};

	const activateNode = (
		id: string,
		isBranch: boolean,
		opts: { additive?: boolean; range?: boolean }
	) => {
		if (isBranch && !opts.additive && !opts.range) {
			toggleBranch(id);
		}
		const next = updateTreeSelection(selected, id, visibleIds, anchor.current, selectionMode, opts);
		setSelected(next);
		if (!opts.range) anchor.current = id;
		setFocusedId(id);
		onSelectChange?.([...next]);
	};

	const activeTabId =
		focusedId && enabledVisible.some((n) => n.id === focusedId)
			? focusedId
			: (enabledVisible[0]?.id ?? null);

	return (
		<div className="valar-file-tree-root">
			<style>{styles}</style>
			<div className="valar-file-tree-toolbar">
				<Input
					type="search"
					className="h-7 flex-1 basis-[120px] text-xs"
					placeholder={text.placeholder}
					aria-label={text.filter}
					value={query}
					onChange={(e) => {
						setQuery(e.target.value);
						onSearch?.(e.target.value);
					}}
				/>
				<div className="valar-file-tree-btn-group">
					<Button
						size="xs"
						variant="outline"
						onClick={() => setExpanded(new Set(collectAllBranchIds(items)))}
					>
						{text.expand}
					</Button>
					<Button size="xs" variant="outline" onClick={() => setExpanded(new Set())}>
						{text.collapse}
					</Button>
				</div>
			</div>

			<div
				ref={boxRef}
				className="valar-file-tree-tree-box"
				onMouseLeave={() => setHighlight(null)}
			>
				{highlight && (
					<div
						className="valar-file-tree-tree-highlight"
						aria-hidden="true"
						style={{
							top: highlight.top,
							left: highlight.left,
							width: highlight.width,
							height: highlight.height,
						}}
					/>
				)}

				{visible.length === 0 ? (
					<Empty className="valar-file-tree-empty valar-file-tree-empty-compact" role="status">
						<EmptyHeader>
							<EmptyTitle className="valar-file-tree-empty-title">
								{items.length ? text.noMatch : text.empty}
							</EmptyTitle>
							{items.length > 0 && (
								<EmptyDescription className="valar-file-tree-empty-desc">
									{text.hint}
								</EmptyDescription>
							)}
						</EmptyHeader>
					</Empty>
				) : (
					<div
						className="valar-file-tree-tree-list"
						role="tree"
						aria-label={text.tree}
						aria-multiselectable={selectionMode === "multiple" || undefined}
					>
						{visible.map((node) => {
							const isOpen = expanded.has(node.id);
							const isSelected = selected.has(node.id);
							return (
								<button
									key={node.id}
									type="button"
									className="valar-file-tree-tree-btn"
									data-node-id={node.id}
									role="treeitem"
									aria-level={node.level}
									aria-posinset={node.siblingIndex + 1}
									aria-setsize={node.siblingCount}
									aria-expanded={node.isBranch ? isOpen : undefined}
									aria-selected={isSelected}
									disabled={node.disabled}
									tabIndex={node.disabled ? -1 : node.id === activeTabId ? 0 : -1}
									style={{ paddingInlineStart: `${8 + (node.level - 1) * 16}px` }}
									onMouseEnter={(e) => moveHighlight(e.currentTarget)}
									onFocus={(e) => {
										setFocusedId(node.id);
										moveHighlight(e.currentTarget);
									}}
									onClick={(e) =>
										activateNode(node.id, node.isBranch, {
											additive: selectionMode === "multiple" && (e.ctrlKey || e.metaKey),
											range: selectionMode === "multiple" && e.shiftKey,
										})
									}
									onKeyDown={(e) => {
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
											setExpanded((prev) => new Set([...prev, ...siblingBranches]));
										}
									}}
								>
									<span className="valar-file-tree-tree-icon">
										<NodeIcon isBranch={node.isBranch} isOpen={isOpen} label={node.label} />
									</span>
									<span
										className={
											node.highlight
												? "valar-file-tree-tree-label valar-file-tree-tree-label-hi"
												: "valar-file-tree-tree-label"
										}
										title={node.label}
									>
										{node.label}
									</span>
								</button>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}
export type { FileTreeNode } from "./file-tree-model.ts";
