// Shared deterministic local fixtures and pure logic for the Iconiq `data` group.
// Zero network requests; reused across original, Svelte, React, and Vue demos.

export function getCase(): string {
	return new URLSearchParams(location.search).get("case") || "default";
}

export function prefersReducedMotion(): boolean {
	if (typeof document !== "undefined" && document.documentElement.classList.contains("reduce")) {
		return true;
	}
	if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
		return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	}
	return false;
}

// ============================================================================
// 1. Charts
// ============================================================================

export type ChartDatum = {
	month: string;
	desktop: number;
	mobile: number;
};

export const CHART_DATA: ChartDatum[] = [
	{ month: "Jan", desktop: 186, mobile: 80 },
	{ month: "Feb", desktop: 305, mobile: 200 },
	{ month: "Mar", desktop: 237, mobile: 120 },
	{ month: "Apr", desktop: 173, mobile: 190 },
	{ month: "May", desktop: 209, mobile: 130 },
	{ month: "Jun", desktop: 264, mobile: 165 },
];

export type ChartSeriesKey = "desktop" | "mobile";

export const CHART_SERIES: { key: ChartSeriesKey; label: string; colorVar: string }[] = [
	{ key: "desktop", label: "Desktop", colorVar: "var(--chart-1)" },
	{ key: "mobile", label: "Mobile", colorVar: "var(--chart-2)" },
];

export function computeChartNiceMax(data: ChartDatum[], visibleKeys: ChartSeriesKey[]): number {
	let max = 0;
	for (const row of data) {
		for (const key of visibleKeys) {
			if (row[key] > max) max = row[key];
		}
	}
	if (max <= 0) return 100;
	return Math.ceil(max / 50) * 50;
}

// ============================================================================
// 2. Contribution Graph
// ============================================================================

export type ContributionActivity = {
	date: string;
	count: number;
	level: 0 | 1 | 2 | 3 | 4;
};

export type ContributionWeek = Array<ContributionActivity | undefined>;

export type ContributionMonthLabel = {
	weekIndex: number;
	label: string;
};

const MONTH_NAMES = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec",
];

function pad2(n: number): string {
	return n < 10 ? `0${n}` : String(n);
}

function formatDateUTC(d: Date): string {
	return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

function parseDateUTC(iso: string): Date {
	const [y, m, d] = iso.split("-").map(Number);
	return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

/** Deterministic 26-week local dataset ending 2026-12-12 (no network fetch). */
export const CONTRIBUTION_DATA: ContributionActivity[] = (() => {
	const start = Date.UTC(2026, 5, 14); // 2026-06-14 (Sunday)
	const days = 26 * 7;
	const list: ContributionActivity[] = [];
	for (let i = 0; i < days; i++) {
		const date = new Date(start + i * 86400000);
		// Deterministic pseudo-random activity curve with weekday bias
		const dow = date.getUTCDay();
		const hash = ((i * 73 + 19) * 31) % 100;
		let count = 0;
		if (dow === 0 || dow === 6) {
			count = hash > 72 ? (hash % 5) + 1 : 0;
		} else if (hash > 22) {
			count = (hash % 14) + 1;
		}
		const level: 0 | 1 | 2 | 3 | 4 =
			count === 0 ? 0 : count <= 3 ? 1 : count <= 6 ? 2 : count <= 10 ? 3 : 4;
		list.push({ date: formatDateUTC(date), count, level });
	}
	return list;
})();

export function formatCommitLabel(count: number): string {
	return `${count} commit${count === 1 ? "" : "s"}`;
}

export function formatActivityDate(iso: string): string {
	const d = parseDateUTC(iso);
	return `${d.getUTCDate()} ${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function revealJitter(weekIndex: number, dayIndex: number): number {
	return Math.round(((((weekIndex * 7 + dayIndex) * 137) % 97) / 97) * 110);
}

export function buildContributionGrid(data: ContributionActivity[], weekStart = 0): {
	weeks: ContributionWeek[];
	monthLabels: ContributionMonthLabel[];
	totalCount: number;
	year: number;
} {
	if (data.length === 0) {
		return { weeks: [], monthLabels: [], totalCount: 0, year: 2026 };
	}

	const sorted = [...data].sort((a, b) => a.date.localeCompare(b.date));
	const byDate = new Map(sorted.map((item) => [item.date, item]));
	const first = parseDateUTC(sorted[0].date);
	const last = parseDateUTC(sorted[sorted.length - 1].date);

	const filled: ContributionActivity[] = [];
	for (let t = first.getTime(); t <= last.getTime(); t += 86400000) {
		const iso = formatDateUTC(new Date(t));
		filled.push(byDate.get(iso) ?? { date: iso, count: 0, level: 0 });
	}

	const firstDow = first.getUTCDay();
	const padCount = (firstDow - weekStart + 7) % 7;
	const padded: Array<ContributionActivity | undefined> = [
		...new Array<undefined>(padCount).fill(undefined),
		...filled,
	];

	const weeks: ContributionWeek[] = [];
	for (let i = 0; i < padded.length; i += 7) {
		weeks.push(padded.slice(i, i + 7));
	}

	const rawMonths: ContributionMonthLabel[] = [];
	for (let wi = 0; wi < weeks.length; wi++) {
		const firstAct = weeks[wi].find((a) => a !== undefined);
		if (!firstAct) continue;
		const label = MONTH_NAMES[parseDateUTC(firstAct.date).getUTCMonth()];
		const prev = rawMonths[rawMonths.length - 1];
		if (!prev || prev.label !== label) {
			rawMonths.push({ weekIndex: wi, label });
		}
	}

	const monthLabels = rawMonths.filter(({ weekIndex }, index, arr) => {
		const minWeeks = 3;
		if (index === 0) return arr[1] ? arr[1].weekIndex - weekIndex >= minWeeks : true;
		if (index === arr.length - 1) return weeks.length - weekIndex >= minWeeks;
		return true;
	});

	const totalCount = filled.reduce((sum, a) => sum + a.count, 0);
	const year = last.getUTCFullYear();

	return { weeks, monthLabels, totalCount, year };
}

export function getWaffleSummary(data: ContributionActivity[]) {
	const counts = [0, 0, 0, 0, 0];
	for (const item of data) counts[item.level] += 1;
	return [
		{ key: "l0", value: counts[0], color: "var(--muted)" },
		{ key: "l1", value: counts[1], color: "var(--chart-2)" },
		{ key: "l2", value: counts[2], color: "var(--chart-5)" },
		{ key: "l3", value: counts[3], color: "var(--chart-1)" },
		{ key: "l4", value: counts[4], color: "var(--chart-3)" },
	].filter((c) => c.value > 0);
}

// ============================================================================
// 3. Table
// ============================================================================

export type InvoiceRow = {
	id: string;
	customer: string;
	status: "Paid" | "Pending" | "Overdue";
	amount: number;
};

export const TABLE_ROWS: InvoiceRow[] = [
	{ id: "INV-101", customer: "Linear Labs", status: "Paid", amount: 1240 },
	{ id: "INV-102", customer: "Vercel Cloud", status: "Pending", amount: 890 },
	{ id: "INV-103", customer: "Stripe Billing", status: "Paid", amount: 2450 },
	{ id: "INV-104", customer: "Raycast Studio", status: "Overdue", amount: 420 },
	{ id: "INV-105", customer: "Figma Teams", status: "Paid", amount: 1680 },
	{ id: "INV-106", customer: "Supabase Inc", status: "Pending", amount: 610 },
	{ id: "INV-107", customer: "Cloudflare Edge", status: "Paid", amount: 3120 },
	{ id: "INV-108", customer: "Resend Mail", status: "Paid", amount: 295 },
];

export type TableSortKey = "customer" | "amount";
export type TableSortDir = "asc" | "desc";

export function sortTableRows(
	rows: InvoiceRow[],
	sortKey: TableSortKey | null,
	sortDir: TableSortDir,
): InvoiceRow[] {
	if (!sortKey) return rows;
	const mul = sortDir === "asc" ? 1 : -1;
	return [...rows].sort((a, b) => {
		if (sortKey === "amount") return (a.amount - b.amount) * mul;
		return a.customer.localeCompare(b.customer) * mul;
	});
}

export function formatUSD(amount: number): string {
	return `$${amount.toLocaleString("en-US")}`;
}

// ============================================================================
// 4. File Tree
// ============================================================================

export type FileTreeNode = {
	id: string;
	label: string;
	disabled?: boolean;
	highlight?: boolean;
	children?: FileTreeNode[];
};

export const FILE_TREE_DATA: FileTreeNode[] = [
	{
		id: "src",
		label: "src",
		children: [
			{
				id: "src/components",
				label: "components",
				children: [
					{ id: "src/components/Button.tsx", label: "Button.tsx", highlight: true },
					{ id: "src/components/Table.tsx", label: "Table.tsx" },
				],
			},
			{
				id: "src/styles",
				label: "styles",
				children: [{ id: "src/styles/theme.css", label: "theme.css" }],
			},
		],
	},
	{ id: "package.json", label: "package.json" },
	{ id: "README.md", label: "README.md" },
	{ id: ".env", label: ".env", disabled: true },
];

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
	query: string,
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
	if (lower === ".env" || lower === ".gitignore" || lower.endsWith(".toml") || lower.endsWith(".yaml")) {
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
	opts?: { additive?: boolean; range?: boolean },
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

// ============================================================================
// 5. Code Block
// ============================================================================

export type CodeTokenKind =
	| "call"
	| "comment"
	| "keyword"
	| "number"
	| "operator"
	| "plain"
	| "property"
	| "punctuation"
	| "string"
	| "tag"
	| "type";

export type CodeToken = {
	kind: CodeTokenKind;
	value: string;
};

const CODE_KEYWORDS = new Set([
	"abstract", "as", "async", "await", "break", "case", "catch", "class", "const",
	"continue", "def", "default", "delete", "do", "elif", "else", "enum", "export",
	"extends", "false", "finally", "fn", "for", "from", "function", "if", "implements",
	"import", "in", "instanceof", "interface", "let", "match", "new", "None", "not",
	"null", "of", "pass", "private", "protected", "public", "readonly", "return",
	"satisfies", "static", "struct", "switch", "this", "throw", "true", "try", "type",
	"typeof", "undefined", "var", "void", "while", "yield",
]);

const STATIC_MATCHERS: { kind: CodeTokenKind; regex: RegExp }[] = [
	{ kind: "plain", regex: /^\s+/ },
	{ kind: "comment", regex: /^\/\*[\s\S]*?(?:\*\/|$)/ },
	{ kind: "comment", regex: /^(?:\/\/|#)[^\n]*/ },
	{ kind: "string", regex: /^`(?:\\.|[\s\S])*?`/ },
	{ kind: "string", regex: /^"(?:\\.|[^"\\])*"/ },
	{ kind: "string", regex: /^'(?:\\.|[^'\\])*'/ },
	{ kind: "tag", regex: /^<\/?[A-Za-z][\w.-]*|^\/?>/ },
	{ kind: "property", regex: /^[A-Za-z_$][\w$-]*(?==)/ },
	{ kind: "property", regex: /^[A-Za-z_$][\w$-]*(?=\s*:)/ },
	{ kind: "number", regex: /^-?\d+(?:\.\d+)?/ },
	{ kind: "operator", regex: /^(?:=>|===|!==|==|!=|<=|>=|\+\+|--|\|\||&&|\?\?|\.\.\.|[=<>+\-*/%!?&|])/ },
	{ kind: "punctuation", regex: /^[{}()[\],.;:]/ },
];

export function tokenizeCodeLine(line: string): CodeToken[] {
	const tokens: CodeToken[] = [];
	let cursor = 0;
	while (cursor < line.length) {
		const source = line.slice(cursor);
		let matched: CodeToken | null = null;
		for (const matcher of STATIC_MATCHERS) {
			const val = matcher.regex.exec(source)?.[0];
			if (val) {
				matched = { kind: matcher.kind, value: val };
				break;
			}
		}
		if (!matched) {
			const id = /^[A-Za-z_$][\w$]*/.exec(source)?.[0];
			if (id) {
				const kind: CodeTokenKind = CODE_KEYWORDS.has(id)
					? "keyword"
					: /^[A-Z]/.test(id)
						? "type"
						: source.startsWith(`${id}(`)
							? "call"
							: "plain";
				matched = { kind, value: id };
			} else {
				matched = { kind: "plain", value: source[0] ?? "" };
			}
		}
		tokens.push(matched);
		cursor += matched.value.length;
	}
	return tokens;
}

export function tokenizeCode(code: string): CodeToken[][] {
	const trimmed = code.replace(/^\n+|\s+$/g, "");
	if (!trimmed) return [];
	return trimmed.split("\n").map(tokenizeCodeLine);
}

export async function copyToClipboard(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		const textarea = document.createElement("textarea");
		textarea.value = text;
		textarea.setAttribute("readonly", "");
		textarea.style.position = "fixed";
		textarea.style.opacity = "0";
		document.body.appendChild(textarea);
		textarea.select();
		const ok = document.execCommand("copy");
		textarea.remove();
		return ok;
	}
}

export const SAMPLE_CODE = `// Compute normalized scroll ratio for a container
export function getScrollRatio(el: HTMLElement | null): number {
  if (!el) return 0;
  const scrollable = el.scrollHeight - el.clientHeight;
  const clampedRatio = scrollable <= 0 ? 0 : Math.min(1, Math.max(0, el.scrollTop / scrollable));
  return Math.round(clampedRatio * 100);
}`;

// ============================================================================
// 6. Scroll Progress
// ============================================================================

export function computeScrollPercent(el: HTMLElement | null): number {
	if (!el) return 0;
	const scrollable = el.scrollHeight - el.clientHeight;
	if (scrollable <= 0) return 0;
	return Math.min(100, Math.max(0, (el.scrollTop / scrollable) * 100));
}

export const SCROLL_SECTIONS = [
	{
		heading: "1. Design Tokens",
		body: "Semantic surface, foreground, and border tokens keep light and dark themes aligned across Svelte, React, and Vue without duplicating visual parameters.",
	},
	{
		heading: "2. Focus Discipline",
		body: "Interactive controls render inset focus indicators inside component boundaries so tight layouts never clip outlines or overlap neighboring controls.",
	},
	{
		heading: "3. Reduced Motion",
		body: "When system reduced motion or the Labs reduce toggle is enabled, transitions snap immediately while preserving state updates, focus, and event logs.",
	},
	{
		heading: "4. Keyboard Parity",
		body: "Data tables, file trees, charts, and heatmaps expose predictable arrow-key and Home/End navigation alongside pointer interactions.",
	},
	{
		heading: "5. Container Scoped",
		body: "Scroll progress tracks the local article container rather than hijacking the iframe document, keeping the bottom event log visible at all times.",
	},
];
