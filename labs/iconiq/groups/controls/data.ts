export interface CheckboxGroupOption {
	label: string;
	value: string;
	description?: string;
	disabled?: boolean;
	disabledReason?: string;
	group?: string;
}

export interface CheckboxGroupSection {
	key: string;
	label?: string;
	options: CheckboxGroupOption[];
}

export interface RadioOption {
	value: string;
	label: string;
	description?: string;
}

export interface ToggleOption {
	value: string;
	label: string;
	short: string;
}

export interface SliderMark {
	value: number;
	label?: string;
}

export const caseName =
	typeof location !== "undefined"
		? new URLSearchParams(location.search).get("case") || "default"
		: "default";

export const checkboxLabel = "接收版本更新通知";

export const checkboxGroupOptions: CheckboxGroupOption[] = [
	{
		value: "alerts",
		label: "系统告警",
		description: "服务异常时立即通知",
		group: "通知",
	},
	{
		value: "digest",
		label: "每日摘要",
		description: "上午 9:00 汇总昨日变更",
		group: "通知",
	},
	{
		value: "audit",
		label: "安全审计",
		description: "高危操作留痕与邮件提醒",
		disabled: true,
		disabledReason: "企业版策略强制开启",
		group: "合规",
	},
	{
		value: "release",
		label: "版本发布",
		description: "新版本构建完成时提示",
		group: "研发",
	},
	{
		value: "mentions",
		label: "提及与回复",
		description: "有人在评论中 @ 你时提醒",
		group: "研发",
	},
];

export const checkboxGroupDefaultValue = ["alerts"];

export const radioOptions: RadioOption[] = [
	{
		value: "standard",
		label: "标准同步",
		description: "按分钟批量同步工作区改动",
	},
	{
		value: "realtime",
		label: "实时协同",
		description: "低延迟推送每次编辑与评论",
	},
	{
		value: "manual",
		label: "手动拉取",
		description: "仅在点击刷新时同步远端状态",
	},
];

export const switchLabel = "自动保存草稿";

export const toggleGroupOptions: ToggleOption[] = [
	{ value: "bold", label: "加粗", short: "B" },
	{ value: "italic", label: "斜体", short: "I" },
	{ value: "underline", label: "下划线", short: "U" },
];

export const sliderMarks: SliderMark[] = [
	{ value: 0, label: "0%" },
	{ value: 50, label: "50%" },
	{ value: 100, label: "100%" },
];

export const ratingMax = 5;
export const ratingDefaultValue = 3;

export function buildCheckboxSections(options: CheckboxGroupOption[]): CheckboxGroupSection[] {
	return options.reduce<CheckboxGroupSection[]>((sections, option, index) => {
		const label = option.group?.trim();
		const previous = sections.at(-1);
		if (previous && previous.label === label) {
			previous.options.push(option);
			return sections;
		}
		sections.push({
			key: label ? `${label}-${index}` : `section-${index}`,
			label,
			options: [option],
		});
		return sections;
	}, []);
}

export function getOrderedCheckboxValues(
	options: CheckboxGroupOption[],
	nextSelected: string[]
): string[] {
	const nextSet = new Set(nextSelected);
	const visibleValues = new Set(options.map((o) => o.value));
	const orderedVisible = options.filter((o) => nextSet.has(o.value)).map((o) => o.value);
	const extra = nextSelected.filter((v) => !visibleValues.has(v));
	return [...orderedVisible, ...extra];
}

export function getValidRadioSelection(
	options: RadioOption[],
	candidate?: string
): string | undefined {
	if (candidate === undefined) return options[0]?.value;
	return options.some((o) => o.value === candidate) ? candidate : options[0]?.value;
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(Math.max(value, min), max);
}

function getPrecision(value: number): number {
	if (!Number.isFinite(value)) return 0;
	const normalized = value.toString().toLowerCase();
	if (normalized.includes("e-")) {
		const [base, exp] = normalized.split("e-");
		return (base.split(".")[1]?.length ?? 0) + Number(exp);
	}
	return normalized.split(".")[1]?.length ?? 0;
}

export function snapSliderValue(raw: number, min: number, max: number, step: number): number {
	const safeStep = step > 0 ? step : 1;
	const precision = Math.max(getPrecision(safeStep), getPrecision(min), getPrecision(max));
	const stepped = min + Math.round((raw - min) / safeStep) * safeStep;
	return clamp(Number(stepped.toFixed(precision)), min, max);
}

export function snapSliderRange(
	raw: readonly [number, number],
	min: number,
	max: number,
	step: number
): [number, number] {
	const a = snapSliderValue(raw[0], min, max, step);
	const b = snapSliderValue(raw[1], min, max, step);
	return a <= b ? [a, b] : [b, a];
}

export function sliderValueToPercent(value: number, min: number, max: number): number {
	const span = max - min;
	return span === 0 ? 0 : ((value - min) / span) * 100;
}

export function sliderPointerToValue(
	clientX: number,
	rect: DOMRect,
	min: number,
	max: number,
	step: number,
	inverted: boolean,
	isRtl: boolean
): number {
	let ratio = rect.width === 0 ? 0 : (clientX - rect.left) / rect.width;
	if (isRtl) ratio = 1 - ratio;
	if (inverted) ratio = 1 - ratio;
	const clamped = clamp(ratio, 0, 1);
	return snapSliderValue(min + clamped * (max - min), min, max, step);
}

export function formatSliderValue(
	value: number | [number, number],
	range: boolean,
	decimals = 0,
	formatFn?: (n: number) => string
): string {
	const fmt = (n: number) => (formatFn ? formatFn(n) : n.toFixed(decimals));
	if (range && Array.isArray(value)) {
		return `${fmt(value[0])} – ${fmt(value[1])}`;
	}
	const num = Array.isArray(value) ? (value[0] ?? 0) : value;
	return fmt(num);
}

export function isReducedMotion(): boolean {
	return (
		document.documentElement.classList.contains("reduce") ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

export function isRtlDocument(): boolean {
	return document.documentElement.dir === "rtl";
}

export function ratingKey(
	event: Pick<KeyboardEvent, "key" | "shiftKey" | "metaKey">,
	star: number,
	max: number
) {
	const jump = event.shiftKey || event.metaKey;
	if (event.key === "Backspace" || event.key === "Delete" || event.key === "0") {
		return 0;
	}
	if (/^[1-9]$/.test(event.key)) {
		const num = Number(event.key);
		if (num >= 1 && num <= max) return num;
	}
	switch (event.key) {
		case "Home":
			return 1;
		case "End":
			return max;
		case "ArrowUp":
			return Math.min(max, star + 1);
		case "ArrowDown":
			return Math.max(1, star - 1);
		case "ArrowLeft":
		case "ArrowRight":
			return (event.key === "ArrowRight") !== isRtlDocument()
				? jump
					? max
					: Math.min(max, star + 1)
				: jump
					? 1
					: Math.max(1, star - 1);
	}
}
