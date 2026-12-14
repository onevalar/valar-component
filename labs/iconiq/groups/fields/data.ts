export interface AutocompleteOption {
	value: string;
	label: string;
	group: string;
	hint?: string;
}

export interface ComboboxOptionItem {
	value: string;
	label: string;
	description?: string;
}

export interface SelectOptionItem {
	value: string;
	label: string;
	group?: string;
	badge?: string;
}

export interface CommandItemData {
	id: string;
	label: string;
	description?: string;
	group: string;
	shortcut?: string;
	keywords?: string[];
	href?: string;
	disabled?: boolean;
}

export const AUTOCOMPLETE_OPTIONS: AutocompleteOption[] = [
	{ value: "linear-issue", label: "Issue 详情页", group: "工作区", hint: "核心页面" },
	{ value: "linear-cycle", label: "Cycle 周期燃尽", group: "工作区", hint: "规划" },
	{ value: "linear-roadmap", label: "Roadmap 路线图", group: "工作区", hint: "规划" },
	{ value: "token-surface", label: "Surface 语义色", group: "设计系统", hint: "Token" },
	{ value: "token-motion", label: "Motion 动效曲线", group: "设计系统", hint: "Token" },
	{ value: "token-focus", label: "Focus 内描边规范", group: "设计系统", hint: "无障碍" },
];

export const COMBOBOX_OPTIONS: ComboboxOptionItem[] = [
	{ value: "svelte", label: "Svelte 5", description: "Runes 细粒度响应式运行时" },
	{ value: "react", label: "React 19", description: "Hooks 与并发渲染模型" },
	{ value: "vue", label: "Vue 3.5", description: "Composition API 组合式系统" },
	{ value: "tailwind", label: "Tailwind CSS 4", description: "语义 Token 与原子工具类" },
	{ value: "bits-ui", label: "Bits UI", description: "无头键盘与无障碍交互原语" },
	{ value: "reka-ui", label: "Reka UI", description: "Vue 生态无头交互原语" },
];

export const SELECT_OPTIONS: SelectOptionItem[] = [
	{ value: "urgent", label: "紧急 · Urgent", group: "优先级", badge: "P0" },
	{ value: "high", label: "高 · High", group: "优先级", badge: "P1" },
	{ value: "medium", label: "中 · Medium", group: "优先级", badge: "P2" },
	{ value: "low", label: "低 · Low", group: "优先级", badge: "P3" },
	{ value: "backlog", label: "待排期 · Backlog", group: "状态", badge: "BL" },
	{ value: "in-progress", label: "进行中 · In Progress", group: "状态", badge: "IP" },
	{ value: "done", label: "已完成 · Done", group: "状态", badge: "OK" },
];

export const COLOR_PRESETS = [
	"#3B82F6",
	"#10B981",
	"#F59E0B",
	"#EF4444",
	"#8B5CF6",
	"#EC4899",
	"#06B6D4",
	"#18181B",
];

export const COMMAND_ITEMS: CommandItemData[] = [
	{
		id: "new-issue",
		label: "新建 Issue",
		description: "在当前团队创建一条待办事项",
		group: "快捷操作",
		shortcut: "C",
		keywords: ["create", "task", "issue", "新建"],
	},
	{
		id: "assign-me",
		label: "指派给我",
		description: "将选中事项分配给当前成员",
		group: "快捷操作",
		shortcut: "I",
		keywords: ["assign", "owner", "指派"],
	},
	{
		id: "copy-link",
		label: "复制事项链接",
		description: "将当前页面短链接写入剪贴板",
		group: "快捷操作",
		shortcut: "⌘L",
		keywords: ["copy", "url", "share", "链接"],
	},
	{
		id: "go-inbox",
		label: "前往收件箱",
		description: "查看未读通知与提及",
		group: "导航",
		shortcut: "G I",
		href: "#inbox",
		keywords: ["inbox", "notifications", "收件箱"],
	},
	{
		id: "go-projects",
		label: "前往项目总览",
		description: "按状态与里程碑浏览项目",
		group: "导航",
		shortcut: "G P",
		href: "#projects",
		keywords: ["projects", "roadmap", "项目"],
	},
	{
		id: "archive-done",
		label: "归档已完成事项",
		description: "当前无权限执行批量归档",
		group: "工作区",
		disabled: true,
		keywords: ["archive", "归档"],
	},
];

export const ASYNC_COMMAND_RESULTS: CommandItemData[] = [
	{
		id: "async-valar-42",
		label: "VAL-42 修复窄屏焦点裁切",
		description: "远程检索结果 · 状态：进行中",
		group: "检索结果",
		keywords: ["val", "42", "focus", "焦点", "窄屏"],
	},
	{
		id: "async-valar-88",
		label: "VAL-88 统一取色器 OKLCH 精度",
		description: "远程检索结果 · 状态：待评审",
		group: "检索结果",
		keywords: ["val", "88", "color", "oklch", "取色"],
	},
];

export function getCaseParam(): string {
	return new URLSearchParams(location.search).get("case") || "default";
}

export function isReducedMotion(): boolean {
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

// Fuzzy multi-token matcher matching Iconiq Combobox SearchParts behavior
export function matchesFuzzyQuery(
	query: string,
	...fields: Array<string | undefined>
): boolean {
	const trimmed = query.trim().toLowerCase();
	if (!trimmed) return true;
	const haystack = fields.filter(Boolean).join(" ").toLowerCase();
	const compactHaystack = haystack.replace(/[\s_-]+/g, "");
	const compactQuery = trimmed.replace(/[\s_-]+/g, "");
	if (haystack.includes(trimmed) || compactHaystack.includes(compactQuery)) {
		return true;
	}
	const tokens = trimmed.split(/\s+/).filter(Boolean);
	return tokens.every((tok) => haystack.includes(tok));
}

export function filterAutocompleteOptions(
	options: AutocompleteOption[],
	query: string
): AutocompleteOption[] {
	return options.filter((o) => matchesFuzzyQuery(query, o.label, o.value, o.group, o.hint));
}

export function groupByKey<T>(
	items: T[],
	getGroup: (item: T) => string | undefined
): Array<{ group?: string; items: T[] }> {
	const map = new Map<string, { group?: string; items: T[] }>();
	for (const item of items) {
		const g = getGroup(item);
		const key = g ?? "__default__";
		let entry = map.get(key);
		if (!entry) {
			entry = { group: g, items: [] };
			map.set(key, entry);
		}
		entry.items.push(item);
	}
	return [...map.values()];
}

export function sanitizeOtpDigits(raw: string, maxLength: number): string {
	return raw.replace(/\D/g, "").slice(0, maxLength);
}

// ===== Color Math (HEX / RGB / HSL / OKLCH / HSV) =====

export type ColorFormat = "HEX" | "RGB" | "HSL" | "OKLCH";

export interface RgbColor {
	r: number;
	g: number;
	b: number;
}

export interface HsvColor {
	h: number; // 0..360
	s: number; // 0..100
	v: number; // 0..100
}

export interface ColorDetail {
	hex: string;
	rgb: string;
	hsl: string;
	oklch: string;
	alpha: number; // 0..100
}

export function clamp(n: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
}

export function parseHex(input: string): { r: number; g: number; b: number; alpha?: number } | null {
	const clean = input.trim().replace(/^#/, "");
	if (/^[0-9a-fA-F]{3}$/.test(clean)) {
		return {
			r: parseInt(clean[0] + clean[0], 16),
			g: parseInt(clean[1] + clean[1], 16),
			b: parseInt(clean[2] + clean[2], 16),
		};
	}
	if (/^[0-9a-fA-F]{6}$/.test(clean)) {
		return {
			r: parseInt(clean.slice(0, 2), 16),
			g: parseInt(clean.slice(2, 4), 16),
			b: parseInt(clean.slice(4, 6), 16),
		};
	}
	if (/^[0-9a-fA-F]{8}$/.test(clean)) {
		return {
			r: parseInt(clean.slice(0, 2), 16),
			g: parseInt(clean.slice(2, 4), 16),
			b: parseInt(clean.slice(4, 6), 16),
			alpha: Math.round((parseInt(clean.slice(6, 8), 16) / 255) * 100),
		};
	}
	return null;
}

function toHexByte(n: number): string {
	return clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0").toUpperCase();
}

export function rgbToHex(rgb: RgbColor, alpha = 100): string {
	const base = `#${toHexByte(rgb.r)}${toHexByte(rgb.g)}${toHexByte(rgb.b)}`;
	const a = clamp(Math.round(alpha), 0, 100);
	if (a < 100) {
		return `${base}${toHexByte((a / 100) * 255)}`;
	}
	return base;
}

export function rgbToHsv({ r, g, b }: RgbColor): HsvColor {
	const rn = clamp(r, 0, 255) / 255;
	const gn = clamp(g, 0, 255) / 255;
	const bn = clamp(b, 0, 255) / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const d = max - min;
	let h = 0;
	if (d !== 0) {
		if (max === rn) h = ((gn - bn) / d) % 6;
		else if (max === gn) h = (bn - rn) / d + 2;
		else h = (rn - gn) / d + 4;
		h = h * 60;
		if (h < 0) h += 360;
	}
	const s = max === 0 ? 0 : (d / max) * 100;
	const v = max * 100;
	return { h, s, v };
}

export function hsvToRgb({ h, s, v }: HsvColor): RgbColor {
	const hn = ((h % 360) + 360) % 360;
	const sn = clamp(s, 0, 100) / 100;
	const vn = clamp(v, 0, 100) / 100;
	const c = vn * sn;
	const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
	const m = vn - c;
	let r1 = 0,
		g1 = 0,
		b1 = 0;
	if (hn < 60) [r1, g1, b1] = [c, x, 0];
	else if (hn < 120) [r1, g1, b1] = [x, c, 0];
	else if (hn < 180) [r1, g1, b1] = [0, c, x];
	else if (hn < 240) [r1, g1, b1] = [0, x, c];
	else if (hn < 300) [r1, g1, b1] = [x, 0, c];
	else [r1, g1, b1] = [c, 0, x];
	return {
		r: Math.round((r1 + m) * 255),
		g: Math.round((g1 + m) * 255),
		b: Math.round((b1 + m) * 255),
	};
}

export function rgbToHsl({ r, g, b }: RgbColor): { h: number; s: number; l: number } {
	const rn = clamp(r, 0, 255) / 255;
	const gn = clamp(g, 0, 255) / 255;
	const bn = clamp(b, 0, 255) / 255;
	const max = Math.max(rn, gn, bn);
	const min = Math.min(rn, gn, bn);
	const l = (max + min) / 2;
	let h = 0;
	let s = 0;
	if (max !== min) {
		const d = max - min;
		s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
		if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
		else if (max === gn) h = (bn - rn) / d + 2;
		else h = (rn - gn) / d + 4;
		h *= 60;
	}
	return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb(h: number, s: number, l: number): RgbColor {
	const hn = ((h % 360) + 360) % 360;
	const sn = clamp(s, 0, 100) / 100;
	const ln = clamp(l, 0, 100) / 100;
	const c = (1 - Math.abs(2 * ln - 1)) * sn;
	const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
	const m = ln - c / 2;
	let r1 = 0,
		g1 = 0,
		b1 = 0;
	if (hn < 60) [r1, g1, b1] = [c, x, 0];
	else if (hn < 120) [r1, g1, b1] = [x, c, 0];
	else if (hn < 180) [r1, g1, b1] = [0, c, x];
	else if (hn < 240) [r1, g1, b1] = [0, x, c];
	else if (hn < 300) [r1, g1, b1] = [x, 0, c];
	else [r1, g1, b1] = [c, 0, x];
	return {
		r: Math.round((r1 + m) * 255),
		g: Math.round((g1 + m) * 255),
		b: Math.round((b1 + m) * 255),
	};
}

function srgbToLinear(c: number): number {
	return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c: number): number {
	const v = clamp(c, 0, 1);
	return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

export function rgbToOklch({ r, g, b }: RgbColor): { l: number; c: number; h: number } {
	const rl = srgbToLinear(clamp(r, 0, 255) / 255);
	const gl = srgbToLinear(clamp(g, 0, 255) / 255);
	const bl = srgbToLinear(clamp(b, 0, 255) / 255);

	const l_ = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
	const m_ = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
	const s_ = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);

	const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
	const A = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
	const B = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

	const C = Math.sqrt(A * A + B * B);
	let H = (Math.atan2(B, A) * 180) / Math.PI;
	if (H < 0) H += 360;
	return {
		l: Math.round(L * 1000) / 1000,
		c: Math.round(C * 1000) / 1000,
		h: C < 0.0005 ? 0 : Math.round(H),
	};
}

export function oklchToRgb(L: number, C: number, H: number): RgbColor {
	const hr = (H * Math.PI) / 180;
	const a = C * Math.cos(hr);
	const b = C * Math.sin(hr);
	const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
	const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
	const s_ = L - 0.0894841775 * a - 1.291485548 * b;

	const l3 = l_ * l_ * l_;
	const m3 = m_ * m_ * m_;
	const s3 = s_ * s_ * s_;

	const rl = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
	const gl = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
	const bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

	return {
		r: Math.round(linearToSrgb(rl) * 255),
		g: Math.round(linearToSrgb(gl) * 255),
		b: Math.round(linearToSrgb(bl) * 255),
	};
}

export function buildColorDetail(rgb: RgbColor, alpha: number): ColorDetail {
	const a = clamp(Math.round(alpha), 0, 100);
	const hex = rgbToHex(rgb, a);
	const hsl = rgbToHsl(rgb);
	const oklch = rgbToOklch(rgb);
	const rgbStr =
		a < 100
			? `rgb(${rgb.r} ${rgb.g} ${rgb.b} / ${a}%)`
			: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
	const hslStr =
		a < 100
			? `hsl(${hsl.h} ${hsl.s}% ${hsl.l}% / ${a}%)`
			: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
	const oklchStr =
		a < 100
			? `oklch(${oklch.l} ${oklch.c} ${oklch.h} / ${a}%)`
			: `oklch(${oklch.l} ${oklch.c} ${oklch.h})`;
	return { hex, rgb: rgbStr, hsl: hslStr, oklch: oklchStr, alpha: a };
}

export function formatColorByMode(detail: ColorDetail, format: ColorFormat): string {
	switch (format) {
		case "HEX":
			return detail.hex;
		case "RGB":
			return detail.rgb;
		case "HSL":
			return detail.hsl;
		case "OKLCH":
			return detail.oklch;
	}
}
