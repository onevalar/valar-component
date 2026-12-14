/*
MIT License

Copyright (c) 2024-2026 Edwin Vakayil

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
export function treeLabels(locale?: string) {
	return locale?.toLowerCase().startsWith("zh")
		? {
				filter: "筛选文件",
				placeholder: "筛选文件…",
				expand: "展开",
				collapse: "折叠",
				tree: "项目文件",
				empty: "暂无文件",
				noMatch: "没有匹配的文件",
				hint: "试试清空筛选条件。",
			}
		: {
				filter: "Filter files",
				placeholder: "Filter files...",
				expand: "Expand",
				collapse: "Collapse",
				tree: "Project files",
				empty: "No files",
				noMatch: "No matching files",
				hint: "Try clearing the filter query.",
			};
}

export type FileTreeNode = {
	id: string;
	label: string;
	disabled?: boolean;
	highlight?: boolean;
	children?: FileTreeNode[];
};

export type FlatTreeItem = {
	id: string;
	label: string;
	level: number;
	parentId: string | null;
	isBranch: boolean;
	disabled: boolean;
	highlight: boolean;
	siblingIndex: number;
	siblingCount: number;
};

export function collectAllBranchIds(nodes: FileTreeNode[]): string[] {
	const ids: string[] = [];
	const visit = (list: FileTreeNode[]) => {
		for (const node of list) {
			if (node.children && node.children.length > 0) {
				ids.push(node.id);
				visit(node.children);
			}
		}
	};
	visit(nodes);
	return ids;
}

export function collectMatchingIds(nodes: FileTreeNode[], query: string): Set<string> | null {
	const trimmed = query.trim().toLowerCase();
	if (!trimmed) return null;
	const matched = new Set<string>();
	const visit = (node: FileTreeNode): boolean => {
		const selfMatch = node.label.toLowerCase().includes(trimmed);
		const childMatches = (node.children ?? []).map(visit);
		const anyMatch = selfMatch || childMatches.some(Boolean);
		if (anyMatch) matched.add(node.id);
		return anyMatch;
	};
	for (const node of nodes) visit(node);
	return matched;
}

export function getSearchExpandIds(nodes: FileTreeNode[], query: string): string[] {
	const matched = collectMatchingIds(nodes, query);
	if (!matched) return [];
	const branches: string[] = [];
	const visit = (list: FileTreeNode[]) => {
		for (const node of list) {
			if (node.children && node.children.length > 0 && matched.has(node.id)) {
				branches.push(node.id);
				visit(node.children);
			}
		}
	};
	visit(nodes);
	return branches;
}

export function flattenVisibleTree(
	nodes: FileTreeNode[],
	expanded: Set<string>,
	query: string
): FlatTreeItem[] {
	const matched = collectMatchingIds(nodes, query);
	const out: FlatTreeItem[] = [];
	const visit = (list: FileTreeNode[], level: number, parentId: string | null) => {
		const filtered = matched ? list.filter((n) => matched.has(n.id)) : list;
		filtered.forEach((node, idx) => {
			const isBranch = Boolean(node.children && node.children.length > 0);
			out.push({
				id: node.id,
				label: node.label,
				level,
				parentId,
				isBranch,
				disabled: Boolean(node.disabled),
				highlight: Boolean(node.highlight),
				siblingIndex: idx,
				siblingCount: filtered.length,
			});
			if (isBranch && expanded.has(node.id)) {
				visit(node.children!, level + 1, node.id);
			}
		});
	};
	visit(nodes, 1, null);
	return out;
}

export function resolveFileIconKind(label: string): "code" | "json" | "text" | "config" | "file" {
	const lower = label.toLowerCase();
	if (
		lower === ".env" ||
		lower === ".gitignore" ||
		lower.endsWith(".toml") ||
		lower.endsWith(".yaml")
	) {
		return "config";
	}
	if (lower.endsWith(".json")) return "json";
	if (lower.endsWith(".md") || lower.endsWith(".mdx")) return "text";
	if (
		lower.endsWith(".ts") ||
		lower.endsWith(".tsx") ||
		lower.endsWith(".js") ||
		lower.endsWith(".jsx") ||
		lower.endsWith(".css") ||
		lower.endsWith(".svelte") ||
		lower.endsWith(".vue")
	) {
		return "code";
	}
	return "file";
}

export function updateTreeSelection(
	previous: Set<string>,
	nodeId: string,
	visibleIds: string[],
	focusedId: string | null,
	mode: "single" | "multiple",
	opts?: { additive?: boolean; range?: boolean }
): Set<string> {
	if (mode === "single") return new Set([nodeId]);
	const next = new Set(previous);
	if (opts?.range && focusedId) {
		const start = visibleIds.indexOf(focusedId);
		const end = visibleIds.indexOf(nodeId);
		if (start !== -1 && end !== -1) {
			const [from, to] = start < end ? [start, end] : [end, start];
			for (const id of visibleIds.slice(from, to + 1)) next.add(id);
			return next;
		}
	}
	if (opts?.additive) {
		if (next.has(nodeId)) next.delete(nodeId);
		else next.add(nodeId);
		return next;
	}
	return new Set([nodeId]);
}

export const styles = `
.valar-file-tree-root {
	width: 100%;
	max-width: 100%;
	display: flex;
	flex-direction: column;
	gap: 10px;
	color: var(--foreground);
}

.valar-file-tree-toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	flex-wrap: wrap;
}

.valar-file-tree-btn-group {
	display: inline-flex;
	align-items: center;
	gap: 4px;
}

.valar-file-tree-muted {
	color: var(--muted-foreground);
	font-size: 12px;
}

.valar-file-tree-empty {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 4px;
	min-height: 150px;
	padding: 20px 14px;
	text-align: center;
	border-radius: var(--radius);
	border: 1px dashed var(--border);
	background: color-mix(in oklab, var(--muted) 40%, transparent);
}

.valar-file-tree-empty-compact {
	min-height: 110px;
	padding: 14px 12px;
}

.valar-file-tree-empty-title {
	margin: 0;
	font-size: 13px;
	font-weight: 500;
	color: var(--foreground);
}

.valar-file-tree-empty-desc {
	margin: 0;
	font-size: 12px;
	color: var(--muted-foreground);
}
.valar-file-tree-tree-box {
	position: relative;
	width: 100%;
	max-height: 256px;
	overflow-y: auto;
	padding: 6px;
	border-radius: var(--radius);
	border: 1px solid var(--border);
	background: var(--background);
}

.valar-file-tree-tree-highlight {
	position: absolute;
	pointer-events: none;
	z-index: 0;
	border-radius: calc(var(--radius) * 0.75);
	background: color-mix(in oklab, var(--accent) 70%, transparent);
	border: 1px solid color-mix(in oklab, var(--border) 80%, transparent);
	transition: top 140ms cubic-bezier(0.22, 1, 0.36, 1),
		left 140ms cubic-bezier(0.22, 1, 0.36, 1),
		width 140ms cubic-bezier(0.22, 1, 0.36, 1),
		height 140ms cubic-bezier(0.22, 1, 0.36, 1),
		opacity 120ms ease;
}

.valar-file-tree-tree-list {
	position: relative;
	z-index: 1;
	display: flex;
	flex-direction: column;
	gap: 1px;
}

.valar-file-tree-tree-btn {
	position: relative;
	z-index: 1;
	display: flex;
	align-items: center;
	gap: 7px;
	width: 100%;
	height: 30px;
	padding-inline: 8px;
	border: none;
	border-radius: calc(var(--radius) * 0.75);
	background: transparent;
	color: var(--foreground);
	font-size: 12.5px;
	text-align: start;
	cursor: pointer;
}

.valar-file-tree-tree-btn[aria-selected="true"] {
	background: color-mix(in oklab, var(--accent) 85%, transparent);
	color: var(--accent-foreground);
	font-weight: 500;
}

.valar-file-tree-tree-btn:disabled {
	opacity: 0.45;
	cursor: not-allowed;
}

.valar-file-tree-tree-icon {
	display: inline-flex;
	flex-shrink: 0;
	color: var(--muted-foreground);
}

.valar-file-tree-tree-label {
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.valar-file-tree-tree-label-hi {
	color: var(--primary);
	font-weight: 550;
}
.valar-file-tree-tree-btn:focus-visible,.valar-file-tree-cg-cell:focus-visible{outline:2px solid var(--ring);outline-offset:-2px} @media(prefers-reduced-motion:reduce){.valar-file-tree-tree-highlight,.valar-file-tree-cg-cell{animation:none;transition:none}}
`;
