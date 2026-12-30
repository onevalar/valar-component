import { z } from "zod";
import { BASE_THEMES, DEFAULT_BASE_THEMES } from "../../../registry/themes.js";
import {
	createParameters,
	changes,
	type ParameterDefinition,
	type ParameterState,
} from "../parameter-engine.js";
import {
	BASE_THEME_NAMES,
	COLOR_TOKENS,
	DURATION_TOKENS,
	EASE_TOKENS,
	FONT_STACKS,
	TYPE_TOKENS,
	TYPE_SCALE_DEFAULTS,
	STUDIO_DEFAULTS,
	globalTokenBridgeCss,
	tokenOverrideSchema,
	parseOklch,
	hexToOklch,
	oklchToHex,
	type ColorToken,
	type TokenOverride,
	type TypeToken,
} from "../token-overrides.js";

export type Base = (typeof BASE_THEME_NAMES)[number];
export type Scheme = "light" | "dark";
export type Values = Record<string, string>;
export type ThemeSession = ParameterState<Values>;
export type Caption = readonly [string, string];
export type Field = ParameterDefinition & {
	title: Caption;
	token: string;
	mode?: Scheme;
	optionsByLocale?: readonly { value: string; title: Caption }[];
};
export const groups = {
	colors: ["基础色彩", "Essentials"],
	geometry: ["尺寸与间距", "Size & spacing"],
	type: ["字体与排版", "Typography"],
	surface: ["表面与边框", "Surfaces & borders"],
	feedback: ["状态与反馈", "Status & feedback"],
	shadow: ["阴影与材质", "Shadows & material"],
	motion: ["动效与曲线", "Motion & easing"],
	sidebar: ["侧边栏", "Sidebar"],
	chart: ["图表与标签", "Charts & labels"],
	scroll: ["悬浮滚动条", "Scrollbars"],
} as const;
export type Group = keyof typeof groups;
const colorGroups: Partial<Record<Group, ColorToken[]>> = {
	colors: ["primary", "primary-foreground", "background", "foreground", "card", "card-foreground"],
	surface: [
		"border",
		"input",
		"ring",
		"secondary",
		"secondary-foreground",
		"muted",
		"muted-foreground",
		"accent",
		"accent-foreground",
		"popover",
		"popover-foreground",
	],
	feedback: [
		"info",
		"info-foreground",
		"success",
		"success-foreground",
		"warning",
		"warning-foreground",
		"destructive",
		"destructive-foreground",
	],
	sidebar: COLOR_TOKENS.filter((key) => key.startsWith("sidebar")),
	chart: [
		"chart-1",
		"chart-2",
		"chart-3",
		"chart-4",
		"chart-5",
		"blue",
		"teal",
		"green",
		"yellow",
		"orange",
		"red",
		"indigo",
		"pink",
		"slate",
	],
};

const COLOR_LABELS: Record<ColorToken, [string, string]> = {
	background: ["页面主背景", "Page background"],
	foreground: ["默认主文字", "Primary text"],
	card: ["卡片表面", "Card surface"],
	"card-foreground": ["卡片文字", "Card text"],
	popover: ["浮层表面", "Popover surface"],
	"popover-foreground": ["浮层文字", "Popover text"],
	primary: ["品牌主色", "Primary accent"],
	"primary-foreground": ["主色文字", "On primary"],
	secondary: ["次级表面", "Secondary surface"],
	"secondary-foreground": ["次级文字", "Secondary text"],
	muted: ["弱化底色", "Muted surface"],
	"muted-foreground": ["辅助说明文字", "Muted text"],
	accent: ["悬停高亮底色", "Hover & accent"],
	"accent-foreground": ["高亮文字", "Accent text"],
	info: ["信息提示", "Info"],
	"info-foreground": ["信息文字", "Info text"],
	success: ["成功状态", "Success"],
	"success-foreground": ["成功文字", "Success text"],
	warning: ["警告状态", "Warning"],
	"warning-foreground": ["警告文字", "Warning text"],
	destructive: ["危险与错误", "Destructive"],
	"destructive-foreground": ["危险文字", "Destructive text"],
	blue: ["蓝色", "Blue"],
	teal: ["青蓝", "Teal"],
	green: ["翠绿", "Green"],
	yellow: ["明黄", "Yellow"],
	orange: ["暖橙", "Orange"],
	red: ["珊瑚红", "Red"],
	indigo: ["经典靛紫", "Indigo"],
	pink: ["柔粉", "Pink"],
	slate: ["蓝灰", "Slate"],
	border: ["分隔描边", "Border stroke"],
	input: ["输入框描边", "Input stroke"],
	ring: ["内嵌焦点框", "Focus ring"],
	sidebar: ["侧边栏底色", "Sidebar surface"],
	"sidebar-foreground": ["侧边栏文字", "Sidebar text"],
	"sidebar-primary": ["侧边栏主强调", "Sidebar primary"],
	"sidebar-primary-foreground": ["侧边栏强调文字", "Sidebar primary text"],
	"sidebar-accent": ["侧边栏选中底色", "Sidebar active"],
	"sidebar-accent-foreground": ["侧边栏选中文字", "Sidebar active text"],
	"sidebar-border": ["侧边栏边框", "Sidebar border"],
	"sidebar-ring": ["侧边栏焦点", "Sidebar ring"],
	"chart-1": ["图表序列 1", "Chart 1"],
	"chart-2": ["图表序列 2", "Chart 2"],
	"chart-3": ["图表序列 3", "Chart 3"],
	"chart-4": ["图表序列 4", "Chart 4"],
	"chart-5": ["图表序列 5", "Chart 5"],
};

const TYPE_LABELS: Record<TypeToken, [string, string]> = {
	"text-xs": ["极小字 xs", "XS text"],
	"text-sm": ["小号字 sm", "SM text"],
	"text-base": ["正文 base", "Base text"],
	"text-lg": ["大号字 lg", "LG text"],
	"text-xl": ["标题 xl", "XL text"],
};

const DURATION_LABELS: Record<(typeof DURATION_TOKENS)[number], [string, string]> = {
	"motion-duration-fast": ["快 · 菜单与弹窗", "Fast: menus & dialogs"],
	"motion-duration-normal": ["中 · 面板与展开", "Normal: panels & expand"],
	"motion-duration-slow": ["慢 · 大范围位移", "Slow: large motion"],
	"motion-duration-interaction": ["交互反馈 · 悬停按下", "Interaction: hover/press"],
};

const EASE_LABELS: Record<(typeof EASE_TOKENS)[number], [string, string]> = {
	"motion-ease-enter": ["进入曲线", "Enter curve"],
	"motion-ease-exit": ["退出曲线", "Exit curve"],
	"motion-ease-standard": ["标准曲线", "Standard curve"],
};

const easeOptions = [
	{ value: "cubic-bezier(0.22, 1, 0.36, 1)", title: ["快出慢停", "Ease out"] },
	{ value: "cubic-bezier(0.16, 1, 0.3, 1)", title: ["柔和减速", "Soft ease out"] },
	{ value: "cubic-bezier(0.34, 1.56, 0.64, 1)", title: ["轻微回弹", "Overshoot"] },
	{ value: "cubic-bezier(0.7, 0, 0.84, 0)", title: ["慢起快走", "Ease in"] },
	{ value: "cubic-bezier(0.4, 0, 1, 1)", title: ["加速离开", "Accelerate"] },
	{ value: "cubic-bezier(0.4, 0, 0.2, 1)", title: ["标准", "Standard"] },
	{ value: "linear", title: ["匀速", "Linear"] },
] as const;
const fonts: Caption[] = [
	["Inter", "Inter"],
	["Geist", "Geist"],
	["系统字体", "System UI"],
	["等宽字体", "Monospace"],
];
function choice(
	group: Group,
	token: string,
	title: Caption,
	choices: NonNullable<Field["optionsByLocale"]>
): Field {
	return {
		key: "light." + token,
		kind: "select",
		group,
		token,
		title,
		optionsByLocale: choices,
		options: choices.map((o) => ({ value: o.value, label: o.title[1] })),
	};
}
function numeric(
	group: Group,
	token: string,
	title: Caption,
	min: number,
	max: number,
	step = 1,
	unit = "px"
): Field {
	return {
		key: (token.startsWith("text-") ? "theme." : "light.") + token,
		kind: "number",
		group,
		token,
		title,
		min,
		max,
		step,
		unit,
	};
}
export const fields: Field[] = [
	...Object.entries(colorGroups).flatMap(([group, tokens]) =>
		tokens.flatMap((token) =>
			(["light", "dark"] as const).map((mode) => ({
				key: mode + "." + token,
				kind: "color" as const,
				title: COLOR_LABELS[token],
				group,
				token,
				mode,
			}))
		)
	),
	numeric("geometry", "radius", ["基础圆角", "Base radius"], 0, 32),
	numeric("geometry", "border-width", ["边框粗细", "Border thickness"], 0, 4, 0.5),
	numeric("geometry", "spacing", ["间距基数", "Spacing unit"], 3, 5, 0.5),
	numeric("geometry", "control-height", ["默认控件高度", "Control height"], 28, 48),
	numeric("geometry", "icon-size", ["操作图标", "Action icons"], 12, 22),
	choice(
		"type",
		"font-sans",
		["字体", "Font family"],
		FONT_STACKS.map((value, i) => ({ value, title: fonts[i]! }))
	),
	...TYPE_TOKENS.map((token) => numeric("type", token, TYPE_LABELS[token], 8, 48)),
	numeric("shadow", "shadow-blur", ["阴影模糊", "Shadow blur"], 0, 48),
	numeric("shadow", "shadow-opacity", ["阴影浓度", "Shadow opacity"], 0, 40, 1, "%"),
	numeric("shadow", "surface-opacity", ["浮层不透明度", "Overlay opacity"], 50, 100, 1, "%"),
	numeric("shadow", "surface-blur", ["浮层背景模糊", "Backdrop blur"], 0, 32),
	...DURATION_TOKENS.map((token) =>
		numeric("motion", token, DURATION_LABELS[token], 0, 2000, 10, "ms")
	),
	...EASE_TOKENS.map((token) => choice("motion", token, EASE_LABELS[token], easeOptions)),
	numeric("scroll", "scrollbar-size", ["滚动条宽度", "Scrollbar width"], 6, 18),
	numeric("scroll", "scrollbar-opacity", ["滑块不透明度", "Thumb opacity"], 20, 100, 1, "%"),
];
export const byKey = new Map(fields.map((field) => [field.key, field]));

const sections = ["light", "dark", "theme"] as const;
export function flatten(override: TokenOverride): Values {
	const flat: Values = {};
	for (const section of sections) {
		for (const [token, value] of Object.entries(override[section] ?? {})) {
			if (typeof value === "string") flat[section + "." + token] = value;
		}
	}
	return flat;
}
export function sectionsOf(values: Values): TokenOverride {
	const result = { light: {} as Values, dark: {} as Values, theme: {} as Values };
	for (const [key, value] of Object.entries(values)) {
		const field = byKey.get(key);
		if (!field) throw new Error("Unknown token: " + key);
		result[key.split(".")[0] as keyof typeof result][field.token] = value;
	}
	return tokenOverrideSchema.parse(result);
}

export function readTheme(base: Base, original = false): Values {
	const vars = (original ? DEFAULT_BASE_THEMES : BASE_THEMES).find((theme) => theme.name === base)!
		.cssVars as { light: Values; dark: Values; theme?: Values };
	return flatten(
		tokenOverrideSchema.parse({
			light: { ...STUDIO_DEFAULTS, ...vars.light },
			dark: vars.dark,
			theme: { ...TYPE_SCALE_DEFAULTS, ...vars.theme },
		})
	);
}

export function openTheme(
	base: Base,
	patch: TokenOverride = {},
	locked: string[] = []
): ThemeSession {
	const baseline = readTheme(base);
	return createParameters<Values>(
		{
			scope: { kind: "global", base },
			fields,
			baseline,
			parse(values) {
				sectionsOf(values);
				return values;
			},
		},
		{ ...baseline, ...flatten(tokenOverrideSchema.parse(patch)) },
		locked
	);
}

/** Named presets and source files are both relative to the original base, never to a session. */
export function difference(base: Base, values: Values): TokenOverride {
	return sectionsOf(changes(readTheme(base, true), values) as Values);
}

export function numericValue(value: string) {
	return Number((parseFloat(value) * (value.endsWith("rem") ? 16 : 1)).toFixed(3));
}
export function numericCss(field: Field, value: number) {
	if (field.kind !== "number" || !Number.isFinite(value))
		throw new Error("Expected a finite number");
	const n = Number(
		(field.min + Math.round((value - field.min) / (field.step ?? 1)) * (field.step ?? 1)).toFixed(4)
	);
	const safe = Math.max(field.min, Math.min(n, field.max));
	return ["spacing", "radius"].includes(field.token) || field.token.startsWith("text-")
		? safe / 16 + "rem"
		: safe + (field.unit ?? "");
}

export function pickerValue(css: string) {
	const alpha = parseOklch(css)?.alpha;
	const opacity = alpha ? parseFloat(alpha) / (alpha.endsWith("%") ? 100 : 1) : 1;
	return (
		(oklchToHex(css) ?? "#000000") +
		(opacity === 1
			? ""
			: Math.round(opacity * 255)
					.toString(16)
					.padStart(2, "0"))
	);
}
export function pickerColor(hex: string, previous: string) {
	if (!/^#[a-f0-9]{6}([a-f0-9]{2})?$/i.test(hex)) throw new Error("Invalid color");
	if (hex.toLowerCase() === pickerValue(previous).toLowerCase()) return previous;
	const opacity = hex.length === 9 ? parseInt(hex.slice(-2), 16) : 255;
	return hexToOklch(
		hex,
		opacity === 255 ? undefined : Number((opacity / 255).toFixed(4)).toString()
	);
}

/** Complete variables for export and the isolated canvas, with identical bridge rules. */
export function themeCss(base: Base, values: Values) {
	const all = sectionsOf(values);
	const declarations = (section: object) =>
		Object.entries(section)
			.map(([k, v]) => "  --" + k + ": " + v + ";")
			.join("\n");
	const customized = difference(base, values);
	const bridge = globalTokenBridgeCss(customized, {
		darkSelector: ":root.dark",
		includeVariables: false,
		bindAllColors: base !== "neutral",
	});
	return [
		":root {\n" + declarations({ ...all.light, ...all.theme }) + "\n}",
		":root.dark {\n" + declarations(all.dark!) + "\n}",
		bridge,
	].join("\n");
}

export const presetSchema = z
	.object({
		format: z.literal("valar.theme.v1"),
		name: z.string().trim().min(1).max(60),
		base: z.enum(BASE_THEME_NAMES),
		override: tokenOverrideSchema,
	})
	.strict();
export type Preset = z.infer<typeof presetSchema>;
export const presetList = z.array(presetSchema).max(50);
export const storageKey = "valar.theme-studio.v1";
export const draftSchema = z
	.object({
		base: z.enum(BASE_THEME_NAMES),
		expected: tokenOverrideSchema,
		override: tokenOverrideSchema,
		locked: z.array(z.string().max(80)).max(fields.length),
	})
	.strict();
export function makePreset(name: string, base: Base, values: Values): Preset {
	return presetSchema.parse({
		format: "valar.theme.v1",
		name,
		base,
		override: difference(base, values),
	});
}
export function loadPreset(preset: Preset, base: Base) {
	const data = presetSchema.parse(preset);
	if (data.base !== base) throw new Error("Theme mismatch");
	return { ...readTheme(base, true), ...flatten(data.override) };
}
