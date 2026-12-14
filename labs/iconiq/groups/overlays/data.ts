export type OverlaySlug =
	| "alert-dialog"
	| "context-menu"
	| "dialog"
	| "drawer"
	| "dropdown"
	| "hover-card"
	| "popover"
	| "tooltip";

export type Side = "top" | "bottom" | "left" | "right";
export type Align = "start" | "center" | "end";

export interface ContextItemData {
	id: string;
	label: string;
	shortcut?: string;
	disabled?: boolean;
	destructive?: boolean;
	separatorAfter?: boolean;
}

export interface DropdownOptionData {
	value: string;
	label: string;
	group: string;
	disabled?: boolean;
	destructive?: boolean;
}

export const caseName = new URLSearchParams(location.search).get("case") || "default";

export const contextItems: ContextItemData[] =
	caseName === "empty"
		? []
		: [
				{ id: "open", label: "打开预览", shortcut: "↵" },
				{ id: "copy", label: "复制链接", shortcut: "⌘C" },
				{ id: "rename", label: "重命名", shortcut: "F2", separatorAfter: true },
				{ id: "archive", label: "归档（不可用）", disabled: true },
				{ id: "delete", label: "删除项目", shortcut: "⌫", destructive: true },
			];

export const selectOptions: DropdownOptionData[] = [
	{ value: "backlog", label: "待规划", group: "状态" },
	{ value: "in-progress", label: "进行中", group: "状态" },
	{ value: "review", label: "评审中", group: "状态" },
	{ value: "blocked", label: "已阻塞（锁定）", group: "状态", disabled: true },
	{ value: "done", label: "已完成", group: "归档" },
];

export const actionOptions: DropdownOptionData[] = [
	{ value: "duplicate", label: "创建副本", group: "编辑" },
	{ value: "export", label: "导出 JSON", group: "编辑" },
	{ value: "lock", label: "锁定版本（只读）", group: "编辑", disabled: true },
	{ value: "remove", label: "移除草稿", group: "危险操作", destructive: true },
];

export const drawerSteps = [
	{ title: "1. 语义令牌映射", desc: "使用 Valar 当前框架主题变量，不复制外部主题色。" },
	{ title: "2. 拖拽与键盘关闭", desc: "支持顶部把手下滑关闭、点击遮罩与 Esc 归焦。" },
	{ title: "3. 减少动态效果", desc: "开启系统减动或试验开关后直接呈现终态。" },
	{ title: "4. 内部滚动隔离", desc: "主体区域支持局部滚动并阻止穿透父级页面。" },
];

export const tooltipSides: Array<{ side: Side; label: string; tip: string }> = [
	{ side: "top", label: "上方", tip: "快捷键 ⌘K 打开命令" },
	{ side: "bottom", label: "下方", tip: "显示在按钮下方" },
	{ side: "left", label: "左侧", tip: "左侧提示" },
	{ side: "right", label: "右侧", tip: "右侧提示" },
];

export function isReducedMotion(): boolean {
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function getFocusable(root: HTMLElement | null): HTMLElement[] {
	if (!root) return [];
	return Array.from(
		root.querySelectorAll<HTMLElement>(
			'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
		),
	).filter((el) => el.offsetParent !== null);
}

export function trapFocusKeydown(e: KeyboardEvent, root: HTMLElement | null) {
	if (e.key !== "Tab" || !root) return;
	const focusable = getFocusable(root);
	if (!focusable.length) {
		e.preventDefault();
		return;
	}
	const first = focusable[0];
	const last = focusable[focusable.length - 1];
	if (e.shiftKey && document.activeElement === first) {
		e.preventDefault();
		last.focus();
	} else if (!e.shiftKey && document.activeElement === last) {
		e.preventDefault();
		first.focus();
	}
}
