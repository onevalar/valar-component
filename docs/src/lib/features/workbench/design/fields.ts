import { z } from "zod";
import {
	MOTION_DURATION_DEFAULTS,
	MOTION_EASE_DEFAULTS,
	TYPE_SCALE_DEFAULTS,
} from "../token-overrides.js";
import type { TunerParameter, TunerValues } from "../tuner.js";

export type Label = readonly [zh: string, en: string];
export type DesignField = TunerParameter & {
	initial: string | number;
	format: (value: string | number) => string;
};
export type Menu = Record<string, readonly [zh: string, en: string, css: string, swatch?: string]>;

export const style = { style: ["样式自带", "Style default", ""] } as const;
export const onOff = { off: ["关闭", "Off", "off"], on: ["开启", "On", "on"] } as const;

export function select(
	section: Label,
	key: string,
	label: Label,
	choices: Menu,
	initial = "style"
): DesignField {
	return {
		section: section[0],
		sectionEn: section[1],
		key,
		label: label[0],
		en: label[1],
		kind: "select",
		initial,
		options: Object.entries(choices).map(([value, [label, en, , swatch]]) => ({
			value,
			label,
			en,
			swatch,
		})),
		format: (value) => choices[value]![2],
	};
}
export function numeric(
	section: Label,
	key: string,
	label: Label,
	initial: number,
	min: number,
	max: number,
	step = 1,
	unit = "px"
): DesignField {
	return {
		section: section[0],
		sectionEn: section[1],
		key,
		label: label[0] + (unit ? `（${unit}）` : ""),
		en: label[1] + (unit ? ` (${unit})` : ""),
		initial,
		kind: "number",
		min,
		max,
		step,
		format: (value) => String(value) + unit,
	};
}
export function hint(field: DesignField, [note, noteEn]: Label): DesignField {
	return { ...field, note, noteEn };
}
export function when(field: DesignField, key: string, ...values: string[]): DesignField {
	return { ...field, when: [key, ...values] };
}

/** A single set of constraints for slides, numeric input, JSON and generated declarations. */
export function designFields(fields: readonly DesignField[]) {
	const defaults: TunerValues = {};
	const shape: Record<string, z.ZodType<string | number>> = {};
	for (const p of fields) {
		if (Object.hasOwn(shape, p.key)) throw new Error("Duplicate design field " + p.key);
		const validator =
			p.kind === "select"
				? z.enum(p.options.map((o) => o.value))
				: z
						.number()
						.min(p.min)
						.max(p.max)
						.multipleOf(p.step ?? 1);
		shape[p.key] = validator;
		defaults[p.key] = validator.parse(p.initial);
	}
	return { defaults, shape };
}

export const typeScale: Menu = {
	...style,
	...Object.fromEntries(
		Object.entries(TYPE_SCALE_DEFAULTS).map(([key, size]) => {
			const id = key.slice(5);
			return [id, [id, id, `var(--${key},${size})`] as const];
		})
	),
};
export const weight: Menu = {
	...style,
	normal: ["常规 · 400", "Regular · 400", "400"],
	book: ["书籍 · 450", "Book · 450", "450"],
	medium: ["中等 · 500", "Medium · 500", "500"],
	semibold: ["半粗 · 600", "Semibold · 600", "600"],
	bold: ["粗体 · 700", "Bold · 700", "700"],
};
export const leading: Menu = {
	...style,
	tight: ["紧凑 · 1.2", "Tight · 1.2", "1.2"],
	snug: ["适中 · 1.375", "Snug · 1.375", "1.375"],
	normal: ["常规 · 1.5", "Normal · 1.5", "1.5"],
	relaxed: ["宽松 · 1.625", "Relaxed · 1.625", "1.625"],
};
export const tracking: Menu = {
	...style,
	tight: ["紧凑", "Tight", "-0.025em"],
	normal: ["常规", "Regular", "0em"],
	wide: ["宽松", "Wide", "0.025em"],
};
export const alignment: Menu = {
	...style,
	start: ["起始", "Start", "start"],
	center: ["居中", "Center", "center"],
	end: ["末尾", "End", "end"],
};
export const justify: Menu = {
	...style,
	start: ["左对齐", "Start", "flex-start"],
	center: ["居中", "Center", "center"],
	end: ["右对齐", "End", "flex-end"],
	between: ["两端对齐", "Space between", "space-between"],
};
export const lineWidth: Menu = {
	...style,
	none: ["无", "None", "0px"],
	fine: ["细线 · 0.5 px", "Hairline · 0.5 px", "0.5px"],
	theme: ["跟随全局", "Theme width", "var(--border-width,1px)"],
	bold: ["加粗 · 2 倍", "Double", "calc(2 * var(--border-width,1px))"],
};
const shadow = (shift: number, scale: number) =>
	`0 ${shift}px calc(${scale} * var(--shadow-blur,6px)) rgb(0 0 0 / calc(${scale} * var(--shadow-opacity,4%)))`;
export const elevation: Menu = {
	...style,
	none: ["无阴影", "None", "none"],
	subtle: ["轻微", "Subtle", shadow(1, 0.5)],
	base: ["标准", "Regular", shadow(2, 1)],
	raised: ["悬浮", "Raised", shadow(4, 2)],
	dialog: ["弹窗", "Dialog", shadow(10, 4)],
};
export const duration: Menu = {
	...style,
	none: ["无过渡", "None", "0ms"],
	...Object.fromEntries(
		(
			[
				["fast", "快速", "Fast"],
				["interaction", "交互", "Interaction"],
				["normal", "常规", "Normal"],
				["slow", "慢速", "Slow"],
			] as const
		).map(([name, zh, en]) => [
			name,
			[
				zh,
				en,
				`var(--motion-duration-${name},${MOTION_DURATION_DEFAULTS[`motion-duration-${name}`]})`,
			] as const,
		])
	),
};
export const easing: Menu = {
	...style,
	...Object.fromEntries(
		(
			[
				["standard", "标准", "Standard"],
				["enter", "进入", "Enter"],
				["exit", "退出", "Exit"],
			] as const
		).map(([id, zh, en]) => [
			id,
			[zh, en, `var(--motion-ease-${id},${MOTION_EASE_DEFAULTS[`motion-ease-${id}`]})`] as const,
		])
	),
};
const colors: Record<string, Label> = {
	background: ["页面背景", "Background"],
	foreground: ["正文", "Foreground"],
	card: ["卡片", "Card"],
	"card-foreground": ["卡片文字", "Card text"],
	popover: ["浮层", "Popover"],
	primary: ["主色", "Primary"],
	"primary-foreground": ["主色上文字", "On primary"],
	secondary: ["次要", "Secondary"],
	"secondary-foreground": ["次要文字", "On secondary"],
	muted: ["弱化背景", "Muted"],
	"muted-foreground": ["辅助文字", "Muted text"],
	accent: ["强调背景", "Accent"],
	"accent-foreground": ["强调文字", "On accent"],
	destructive: ["危险", "Destructive"],
	border: ["边框", "Border"],
	input: ["输入框边框", "Input border"],
	ring: ["焦点", "Focus"],
};
function semantic(names: string[], transparent = false): Menu {
	const result: Menu = { ...style };
	if (transparent) result.transparent = ["透明", "Transparent", "transparent"];
	for (const id of names) {
		const [zh, en] = colors[id]!;
		result[id] = [zh, en, `var(--${id})`, `--${id}`];
	}
	return result;
}
export const surface = semantic(
	["background", "card", "muted", "secondary", "accent", "popover", "primary", "destructive"],
	true
);
export const ink = semantic([
	"foreground",
	"card-foreground",
	"muted-foreground",
	"accent-foreground",
	"primary",
	"primary-foreground",
	"secondary-foreground",
	"destructive",
	"background",
]);
export const line = semantic(
	["border", "input", "muted", "foreground", "primary", "destructive", "ring"],
	true
);
export const focusTone = semantic([
	"ring",
	"primary",
	"foreground",
	"destructive",
	"primary-foreground",
]);
export const spacingMenu: Menu = {
	...style,
	...Object.fromEntries(
		[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 36, 40, 44, 48].map((n) => [
			String(n) + "px",
			[n + " px", n + " px", n + "px"] as const,
		])
	),
};
