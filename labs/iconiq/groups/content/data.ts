export const currentCase = new URLSearchParams(location.search).get("case") || "default";

export interface AccordionEntry {
	id: string;
	title: string;
	content: string;
}

export const accordionItems: AccordionEntry[] = [
	{
		id: "tokens",
		title: "为什么只复用语义 Token？",
		content: "语义 Token 让浅色、深色与高对比主题保持一致，避免外部色板覆盖宿主界面。",
	},
	{
		id: "keyboard",
		title: "键盘如何快速浏览条目？",
		content: "聚焦任一标题后可用 ↑ ↓ 移动焦点，Home/End 跳至首尾，Enter 或 Space 展开。",
	},
	{
		id: "motion",
		title: "开启减少动态效果会怎样？",
		content: "系统减动或勾选页面减动后，面板直接切换结果，仍保留状态与事件记录。",
	},
];

export const collapsibleItem = {
	title: "交付前检查清单（3 项）",
	summary: "包含类型检查、三端独立构建与浏览器交互验收。",
	points: [
		"浅色与深色模式均通过对比度与边界核对",
		"280 px 窄栏无横向溢出，焦点保持在边界内",
		"无外部网络请求，全部示例使用本地数据",
	],
};

export interface FaqEntry {
	id: string;
	question: string;
	answer: string;
	keywords?: string[];
	disabled?: boolean;
}

export const faqItems: FaqEntry[] = [
	{
		id: "faq-token",
		question: "组件如何适配深色主题？",
		answer: "所有表面、边框与文字都读取 theme.css 的语义 token，切换深色自动生效。",
		keywords: ["dark", "theme", "token", "深色"],
	},
	{
		id: "faq-keyboard",
		question: "搜索框支持哪些快捷键？",
		answer: "输入多个词以空格分隔执行与查询；按 Esc 或点击清除按钮可立即清空并还原展开项。",
		keywords: ["escape", "keyboard", "键盘", "快捷键"],
	},
	{
		id: "faq-offline",
		question: "示例会发起外部网络请求吗？",
		answer: "不会。所有文案、图标与卡片插画均使用本地数据，可在离线环境稳定运行。",
		keywords: ["local", "offline", "离线", "本地"],
	},
	{
		id: "faq-locked",
		question: "已归档条目（禁用示例）",
		answer: "禁用条目无法展开，且在搜索自动展开首条时会被跳过。",
		keywords: ["disabled", "禁用"],
		disabled: true,
	},
];

export const cardCoverSvg =
	"data:image/svg+xml," +
	encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">` +
			`<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">` +
			`<stop offset="0%" stop-color="#1e293b"/><stop offset="55%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/>` +
			`</linearGradient></defs>` +
			`<rect width="640" height="360" fill="url(#g)"/>` +
			`<circle cx="510" cy="96" r="88" fill="#38bdf8" fill-opacity="0.22"/>` +
			`<circle cx="145" cy="275" r="110" fill="#818cf8" fill-opacity="0.18"/>` +
			`<rect x="44" y="44" width="160" height="14" rx="7" fill="#f8fafc" fill-opacity="0.28"/>` +
			`<rect x="44" y="72" width="248" height="10" rx="5" fill="#cbd5e1" fill-opacity="0.2"/>` +
			`<rect x="44" y="254" width="112" height="32" rx="8" fill="#f8fafc" fill-opacity="0.14" stroke="#f8fafc" stroke-opacity="0.24"/>` +
			`</svg>`,
	);

export const cardSample = {
	title: "Valar 设计基线",
	description: "统一浅深语义与内嵌焦点，支持悬停轻浮反馈。",
	badge: "Labs",
	body: "支持内嵌媒体框（inset）与全宽媒体（flush），减动模式下保持静止定位。",
	meta: "本地 SVG · 0 外链",
	actionLabel: "查看",
};

export interface CarouselSlide {
	id: string;
	kicker: string;
	title: string;
	caption: string;
	accent: string;
}

export const carouselSlides: CarouselSlide[] = [
	{
		id: "slide-1",
		kicker: "01 / 04",
		title: "语义色板",
		caption: "自动跟随浅色与深色宿主变量，无硬编码色值。",
		accent: "#0ea5e9",
	},
	{
		id: "slide-2",
		kicker: "02 / 04",
		title: "键盘与拖拽",
		caption: "支持 ← → 方向键、按钮步进以及指针滑动切换。",
		accent: "#8b5cf6",
	},
	{
		id: "slide-3",
		kicker: "03 / 04",
		title: "自动轮播暂停",
		caption: "手动操作后暂停自动切页，减动模式下自动停播。",
		accent: "#10b981",
	},
	{
		id: "slide-4",
		kicker: "04 / 04",
		title: "窄屏自适应",
		caption: "280 px 下保持完整点击区与清晰页码反馈。",
		accent: "#f59e0b",
	},
];

export const ribbonItems = [
	"Valar Labs · 统一语义 Token",
	"支持浅深主题与 RTL",
	"悬停或聚焦自动暂停",
	"遵循系统减少动态效果",
];

export interface LogoEntry {
	id: string;
	name: string;
	mark: string;
}

export const logoEntries: LogoEntry[] = [
	{ id: "vortex", name: "Vortex", mark: "◈" },
	{ id: "linear", name: "Linus", mark: "◇" },
	{ id: "prism", name: "Prism", mark: "△" },
	{ id: "orbit", name: "Orbit", mark: "◎" },
	{ id: "pulse", name: "Pulse", mark: "✦" },
	{ id: "kestrel", name: "Kestrel", mark: "❖" },
];

export interface TestimonialEntry {
	id: string;
	name: string;
	title: string;
	quote: string;
	avatar?: string;
}

function makeAvatarSvg(bg: string, label: string) {
	return (
		"data:image/svg+xml," +
		encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">` +
				`<rect width="40" height="40" rx="20" fill="${bg}"/>` +
				`<text x="20" y="25" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" font-weight="600" fill="#ffffff">${label}</text>` +
				`</svg>`,
		)
	);
}

export const testimonialItems: TestimonialEntry[] = [
	{
		id: "t1",
		name: "Lin Chen",
		title: "Design Systems",
		quote: "三栏实时对比让我们一眼看清焦点、间距与减动差异。",
		avatar: makeAvatarSvg("#0284c7", "LC"),
	},
	{
		id: "t2",
		name: "Maya Patel",
		title: "Frontend Lead",
		quote: "用纯 CSS :has() 同步淡化其他证言，悬停时完全没有逐项延迟感。",
	},
	{
		id: "t3",
		name: "Sora Takahashi",
		title: "Product Engineer",
		quote: "键盘 Tab 也能逐句高亮并浮现作者署名，段落不会发生回流跳动。",
		avatar: makeAvatarSvg("#7c3aed", "ST"),
	},
];

// Shared pure helpers
const QUERY_SPLIT_RE = /\s+/;
const ESCAPE_RE = /[.*+?^${}()|[\]\\]/g;

export function getQueryTerms(query: string): string[] {
	return query.trim().toLowerCase().split(QUERY_SPLIT_RE).filter(Boolean);
}

export function matchesFaqQuery(item: FaqEntry, query: string): boolean {
	const terms = getQueryTerms(query);
	if (terms.length === 0) return true;
	const haystack = [item.question, item.answer, ...(item.keywords ?? [])].join(" ").toLowerCase();
	return terms.every((term) => haystack.includes(term));
}

export function getInitialFaqOpenId(
	items: FaqEntry[],
	defaultValue: string | null | undefined,
	defaultOpenId: string | undefined,
	defaultOpenFirst: boolean,
): string | null {
	if (defaultValue !== undefined) {
		return defaultValue;
	}
	if (defaultOpenId && items.some((item) => item.id === defaultOpenId && !item.disabled)) {
		return defaultOpenId;
	}
	if (defaultOpenFirst) {
		return items.find((item) => !item.disabled)?.id ?? null;
	}
	return null;
}

export function isFaqOpenIdVisible(openId: string | null, visibleItems: FaqEntry[]): boolean {
	return openId !== null && visibleItems.some((item) => item.id === openId && !item.disabled);
}

export function resolveFaqOpenId(
	openId: string | null,
	visibleItems: FaqEntry[],
	searchActive: boolean,
	isControlled: boolean,
): string | null {
	if (isFaqOpenIdVisible(openId, visibleItems)) {
		return openId;
	}
	if (!isControlled && searchActive) {
		return visibleItems.find((item) => !item.disabled)?.id ?? null;
	}
	return null;
}

export interface HighlightSegment {
	text: string;
	match: boolean;
}

export function splitHighlight(text: string, query: string): HighlightSegment[] {
	const terms = getQueryTerms(query);
	if (terms.length === 0) return [{ text, match: false }];
	const pattern = new RegExp(`(${terms.map((t) => t.replace(ESCAPE_RE, "\\$&")).join("|")})`, "gi");
	return text
		.split(pattern)
		.filter((part) => part.length > 0)
		.map((part) => ({
			text: part,
			match: terms.some((term) => part.toLowerCase() === term),
		}));
}

export function distributeIntoColumns<T>(items: T[], columnCount: number): T[][] {
	const n = Math.max(1, Math.min(columnCount, items.length));
	const cols: T[][] = Array.from({ length: n }, () => []);
	items.forEach((item, i) => {
		cols[i % n].push(item);
	});
	return cols;
}

export function getInitials(name: string): string {
	const parts = name.trim().split(QUERY_SPLIT_RE);
	const first = parts[0]?.[0] ?? "";
	const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
	return `${first}${last}`.toUpperCase();
}

export function isReducedMotion(): boolean {
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}
