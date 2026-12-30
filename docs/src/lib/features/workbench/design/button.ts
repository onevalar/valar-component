import {
	duration,
	easing,
	elevation,
	focusTone,
	ink,
	line,
	lineWidth,
	numeric,
	select,
	style,
	surface,
	tracking,
	typeScale,
	weight,
	type Label,
	type Menu,
} from "./fields.js";
import { rule, styleDesign, type Target } from "./styles.js";

export const buttonSizes = [
	{ id: "xs", label: "特小", en: "Extra small", icon: "icon-xs", glyph: 12, inset: 6 },
	{ id: "sm", label: "小", en: "Small", icon: "icon-sm", glyph: 14, inset: 6 },
	{ id: "default", label: "默认", en: "Default", icon: "icon", glyph: 16, inset: 8 },
	{ id: "lg", label: "大", en: "Large", icon: "icon-lg", glyph: 16, inset: 8 },
] as const;
export const buttonVariants = [
	{ id: "default", zh: "默认", en: "Default" },
	{ id: "outline", zh: "描边", en: "Outline" },
	{ id: "secondary", zh: "次要", en: "Secondary" },
	{ id: "ghost", zh: "幽灵", en: "Ghost" },
	{ id: "destructive", zh: "危险", en: "Destructive" },
	{ id: "link", zh: "链接", en: "Link" },
] as const;

const root = { slot: "button" };
const type: Label = ["文字与图标", "Text and icons"];
const feedback: Label = ["交互与动效", "Feedback and motion"];
const motion = { ...root, motion: true };
const stateTarget = (suffix: string) => ({ ...root, suffix });
const inactive = ":is(:disabled,[aria-disabled=true]):not([data-loading])";
const enabled = ":not(:disabled):not([aria-disabled=true])";
const pressed = ":is(:active,[aria-pressed=true],[aria-expanded=true])";
const typeFields = buttonSizes.flatMap(({ id, label, en, icon, glyph, inset }) => {
	const target = (size: string, suffix = ""): Target => ({
		slot: "button",
		className: "cn-button-size-" + size,
		match: `[data-size="${size}"]`,
		suffix,
	});
	const name = (zh: string, english: string): Label => [label + " · " + zh, en + " · " + english];
	const option = (key: string, name: Label, menu: Menu, prop: string) =>
		rule(select(type, id + "." + key, name, menu), target(id), prop);
	return [
		option("textSize", name("字号", "Type size"), typeScale, "font-size"),
		option("weight", name("字重", "Weight"), weight, "font-weight"),
		option("tracking", name("字距", "Letter spacing"), tracking, "letter-spacing"),
		rule(
			numeric(
				type,
				id + ".iconSize",
				name("图标大小", "Icon size"),
				glyph,
				8,
				Math.min(24, glyph + 6)
			),
			[target(id, " svg"), target(icon, " svg")],
			["width", "height"]
		),
		rule(
			numeric(type, id + ".iconInset", name("图标侧留白", "Icon side padding"), inset, 0, 32),
			target(id, ":has([data-icon=inline-start])"),
			"padding-inline-start"
		),
		rule(
			numeric(
				type,
				id + ".trailingInset",
				name("尾部图标留白", "Trailing icon padding"),
				inset,
				0,
				32
			),
			target(id, ":has([data-icon=inline-end])"),
			"padding-inline-end"
		),
	];
});
const variantFields = buttonVariants.flatMap(({ id, zh, en }) => {
	const name = (name: Label): Label => [zh + " · " + name[0], en + " · " + name[1]];
	const target = (suffix = ""): Target => ({
		slot: "button",
		className: "cn-button-variant-" + id,
		match: `[data-variant="${id}"]`,
		suffix,
	});
	const option = (group: Label, key: string, label: Label, menu: Menu, prop: string, suffix = "") =>
		rule(select(name(group), "variant." + id + "." + key, name(label), menu), target(suffix), prop);
	const tone = (group: Label, key: string, state: Label, suffix: string) => [
		option(
			group,
			key + "Surface",
			[state[0] + "底色", state[1] + " background"],
			surface,
			"background-color",
			suffix
		),
		option(group, key + "Ink", [state[0] + "文字色", state[1] + " text"], ink, "color", suffix),
		option(
			group,
			key + "Line",
			[state[0] + "边框色", state[1] + " border"],
			line,
			"border-color",
			suffix
		),
	];
	const normal: Label = ["外观", "Appearance"];
	const actions: Label = ["悬停与按下", "Hover and press"];
	const disabled: Label = ["禁用与加载", "Disabled and loading"];
	const hover = enabled + ":hover:not(:active,[aria-pressed=true],[aria-expanded=true])";
	return [
		...tone(normal, "base", ["常态", "Rest"], ""),
		option(
			normal,
			"shadow",
			["阴影", "Shadow"],
			elevation,
			"box-shadow",
			":not(:focus-visible,[aria-invalid=true])"
		),
		option(
			normal,
			"decoration",
			["文字装饰", "Text decoration"],
			{
				...style,
				none: ["无", "None", "none"],
				underline: ["下划线", "Underline", "underline"],
			},
			"text-decoration-line"
		),
		...tone(actions, "hover", ["悬停", "Hover"], hover),
		...tone(actions, "pressed", ["按下或选中", "Pressed or selected"], enabled + pressed),
		...tone(disabled, "disabled", ["禁用", "Disabled"], inactive),
		...tone(disabled, "loading", ["加载", "Loading"], "[data-loading]"),
	];
});
export const buttonDesign = styleDesign([
	...typeFields,
	rule(
		select(feedback, "borderWidth", ["按钮边框宽度", "Border width"], lineWidth),
		root,
		"border-width"
	),
	rule(
		select(feedback, "focusColor", ["键盘焦点内描边", "Keyboard focus inset"], focusTone),
		stateTarget(":focus-visible:not([aria-invalid=true])"),
		["--tw-ring-color", "border-color"]
	),
	rule(
		select(feedback, "invalidColor", ["校验失败内描边", "Invalid inset"], focusTone),
		stateTarget("[aria-invalid=true]"),
		["--tw-ring-color", "border-color"]
	),
	rule(
		numeric(feedback, "disabledOpacity", ["禁用不透明度", "Disabled opacity"], 60, 20, 100, 1, "%"),
		stateTarget(inactive),
		"opacity"
	),
	rule(
		numeric(feedback, "busyOpacity", ["加载不透明度", "Loading opacity"], 100, 30, 100, 1, "%"),
		stateTarget("[data-loading]"),
		"opacity"
	),
	rule(
		numeric(feedback, "pressOpacity", ["按下不透明度", "Pressed opacity"], 100, 40, 100, 1, "%"),
		stateTarget(enabled + pressed),
		"opacity"
	),
	rule(
		select(feedback, "duration", ["反馈时长", "Transition duration"], duration),
		motion,
		"transition-duration"
	),
	rule(
		select(feedback, "ease", ["反馈曲线", "Transition easing"], easing),
		motion,
		"transition-timing-function"
	),
	...variantFields,
]);
