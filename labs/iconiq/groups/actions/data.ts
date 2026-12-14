export const caseName =
	typeof location !== "undefined" ? new URLSearchParams(location.search).get("case") || "default" : "default";

export function isReducedMotion(): boolean {
	if (typeof window === "undefined") return false;
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function isRtl(node?: HTMLElement | null): boolean {
	if (typeof window === "undefined") return false;
	const target = node ?? document.documentElement;
	return getComputedStyle(target).direction === "rtl";
}

export function getCoverDiameter(width: number, height: number, x: number, y: number): number {
	return Math.ceil(
		2 *
			Math.max(
				Math.hypot(x, y),
				Math.hypot(width - x, y),
				Math.hypot(x, height - y),
				Math.hypot(width - x, height - y),
			),
	);
}

export function nextEnabledIndex<T extends { disabled?: boolean }>(
	items: readonly T[],
	startIndex: number,
	step: 1 | -1,
): number {
	const len = items.length;
	if (len === 0) return -1;
	for (let offset = 1; offset <= len; offset++) {
		const idx = (startIndex + step * offset + len) % len;
		if (!items[idx]?.disabled) return idx;
	}
	return -1;
}

export function firstEnabledIndex<T extends { disabled?: boolean }>(items: readonly T[]): number {
	return items.findIndex((item) => !item.disabled);
}

export function lastEnabledIndex<T extends { disabled?: boolean }>(items: readonly T[]): number {
	for (let i = items.length - 1; i >= 0; i--) {
		if (!items[i]?.disabled) return i;
	}
	return -1;
}

export type SegmentedOption = {
	value: string;
	label: string;
	disabled?: boolean;
};

export const segmentedOptions: SegmentedOption[] = [
	{ value: "day", label: "按日" },
	{ value: "week", label: "按周" },
	{ value: "month", label: "按月", disabled: true },
	{ value: "quarter", label: "按季" },
];

export const buttonGroupActions = [
	{ id: "copy", label: "复制" },
	{ id: "share", label: "分享" },
	{ id: "archive", label: "归档" },
] as const;

export type IconName =
	| "home"
	| "search"
	| "bell"
	| "settings"
	| "check"
	| "spark"
	| "folder"
	| "file"
	| "layers"
	| "sun"
	| "moon"
	| "chevronRight"
	| "ellipsis"
	| "loader";

export type IconBarEntry = {
	value: string;
	label: string;
	icon: IconName;
	disabled?: boolean;
};

export const iconBarItems: IconBarEntry[] = [
	{ value: "home", label: "主页", icon: "home" },
	{ value: "search", label: "搜索", icon: "search" },
	{ value: "inbox", label: "通知", icon: "bell" },
	{ value: "settings", label: "设置", icon: "settings", disabled: true },
];

export type TabItem = {
	value: string;
	label: string;
	icon: IconName;
	badge?: string;
	disabled?: boolean;
	title: string;
	body: string;
};

export const tabItems: TabItem[] = [
	{
		value: "overview",
		label: "概览",
		icon: "layers",
		badge: "3",
		title: "项目概览",
		body: "展示核心状态与近期变更，支持胶囊和下划线两种指示器。",
	},
	{
		value: "activity",
		label: "动态",
		icon: "bell",
		badge: "12",
		title: "实时动态",
		body: "按时间顺序记录最近操作，键盘方向键可快速切换面板。",
	},
	{
		value: "disabled-tab",
		label: "归档",
		icon: "folder",
		disabled: true,
		title: "已归档",
		body: "该标签已禁用。",
	},
	{
		value: "settings",
		label: "设置",
		icon: "settings",
		title: "偏好设置",
		body: "可配置通知频率、紧凑模式与键盘快捷键。",
	},
];

export type CrumbItem = {
	id: string;
	label: string;
	href?: string;
	icon?: IconName;
};

export const defaultBreadcrumbTrail: CrumbItem[] = [
	{ id: "home", label: "工作区", href: "#workspace", icon: "home" },
	{ id: "design", label: "设计系统", href: "#design", icon: "folder" },
	{ id: "components", label: "基础组件库", href: "#components", icon: "layers" },
	{ id: "actions", label: "操作与导航", href: "#actions", icon: "folder" },
	{ id: "breadcrumbs", label: "Breadcrumbs 折叠路径与长标题示例", icon: "file" },
];

export function collapseBreadcrumbs<T>(items: readonly T[], maxItems?: number) {
	if (typeof maxItems !== "number" || maxItems < 2 || items.length <= maxItems) {
		return {
			leading: items.slice(),
			collapsed: [] as T[],
			trailing: [] as T[],
		};
	}
	const trailingCount = Math.max(1, maxItems - 2);
	return {
		leading: items.slice(0, 1),
		collapsed: items.slice(1, items.length - trailingCount),
		trailing: items.slice(items.length - trailingCount),
	};
}

export function buildBreadcrumbJsonLd(items: readonly CrumbItem[], siteUrl = "https://valar.local") {
	const itemListElement = items.map((item, idx) => ({
		"@type": "ListItem",
		position: idx + 1,
		name: item.label,
		item: `${siteUrl}/${item.id}`,
	}));
	if (itemListElement.length < 2) return "";
	return JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement,
	});
}

export function wait(ms: number): Promise<void> {
	return new Promise((resolve) => window.setTimeout(resolve, ms));
}
