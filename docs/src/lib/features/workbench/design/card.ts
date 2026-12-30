import {
	alignment,
	duration,
	easing,
	elevation,
	ink,
	justify,
	leading,
	line,
	lineWidth,
	numeric,
	select,
	spacingMenu,
	style,
	surface,
	tracking,
	typeScale,
	weight,
	type Label,
	type Menu,
} from "./fields.js";
import { rule, styleDesign, type Target } from "./styles.js";

const shell = { slot: "card" };
// A hover treatment must outrank the base surface even when utilities are sorted by Tailwind.
const standard = { slot: "card", suffix: ":where(:not([data-size=settings]))" };
const settings = { slot: "card", className: "cn-card-settings", match: '[data-size="settings"]' };
const header = { slot: "card-header" };
const content = { slot: "card-content" };
const footer = { slot: "card-footer" };
const cover = { slot: "card", suffix: ">img:first-child" };
const appearance: Label = ["外观与边框", "Surface and border"];
const layout: Label = ["分区与内边距", "Section spacing"];
const head: Label = ["标题栏与操作", "Header and action"];
const image: Label = ["封面图片", "Cover image"];
const foot: Label = ["底部操作栏", "Footer"];
const settingsLayout: Label = ["设置卡片", "Settings layout"];
const feedback: Label = ["交互反馈", "Interaction"];
function typography(slot: Target, prefix: string, [zh, en]: Label) {
	const group: Label = [zh + "排版", en + " type"];
	const make = (key: string, subtitle: Label, options: Menu, prop: string) =>
		rule(
			select(group, prefix + key, [zh + subtitle[0], en + " " + subtitle[1]], options),
			slot,
			prop
		);
	return [
		make("Size", ["字号", "size"], typeScale, "font-size"),
		make("Weight", ["字重", "weight"], weight, "font-weight"),
		make("Leading", ["行高", "line height"], leading, "line-height"),
		make("Tracking", ["字距", "letter spacing"], tracking, "letter-spacing"),
		make("Color", ["文字色", "color"], ink, "color"),
		make("Align", ["对齐", "alignment"], alignment, "text-align"),
	];
}
export const cardDesign = styleDesign([
	rule(
		select(appearance, "surface", ["卡片底色", "Surface"], surface),
		standard,
		"background-color"
	),
	rule(select(appearance, "foreground", ["默认文字色", "Base text"], ink), shell, "color"),
	rule(
		select(appearance, "borderWidth", ["边框宽度", "Border width"], lineWidth),
		shell,
		"border-width"
	),
	rule(
		select(appearance, "borderColor", ["边框颜色", "Border color"], line),
		shell,
		"border-color"
	),
	rule(select(appearance, "shadow", ["卡片阴影", "Shadow"], elevation), shell, "box-shadow"),
	rule(
		numeric(appearance, "opacity", ["整体不透明度", "Opacity"], 100, 40, 100, 1, "%"),
		shell,
		"opacity"
	),
	rule(select(layout, "sectionGap", ["分区间距", "Section gap"], spacingMenu), standard, "row-gap"),
	rule(
		select(layout, "topPadding", ["顶部留白", "Top padding"], spacingMenu),
		{ ...shell, suffix: ":not([data-size=settings]):not(:has(>img:first-child))" },
		"padding-top"
	),
	rule(
		select(layout, "bottomPadding", ["无操作栏底部留白", "Bottom without footer"], spacingMenu),
		{ ...shell, suffix: ":not([data-size=settings]):not(:has(>[data-slot=card-footer]))" },
		"padding-bottom"
	),
	rule(
		select(layout, "bodyPadding", ["内容水平留白", "Content sides"], spacingMenu),
		content,
		"padding-inline"
	),
	rule(
		select(layout, "bodyBlock", ["内容垂直留白", "Content vertical"], spacingMenu),
		content,
		"padding-block"
	),
	rule(
		select(layout, "bodyBg", ["内容底色", "Content background"], surface),
		content,
		"background-color"
	),
	rule(
		select(head, "headerPadding", ["标题栏水平留白", "Header sides"], spacingMenu),
		header,
		"padding-inline"
	),
	rule(
		select(head, "headerBlock", ["标题栏垂直留白", "Header vertical"], spacingMenu),
		header,
		"padding-block"
	),
	rule(
		numeric(head, "actionGap", ["标题与操作间距", "Action gap"], 12, 0, 40),
		header,
		"column-gap"
	),
	rule(
		select(head, "actionAlign", ["操作垂直对齐", "Action position"], alignment),
		{ slot: "card-action" },
		"align-self"
	),
	rule(
		select(head, "headerBg", ["标题栏底色", "Header background"], surface),
		header,
		"background-color"
	),
	rule(
		select(head, "headerRule", ["标题栏分隔线", "Header divider"], lineWidth),
		header,
		"border-bottom-width"
	),
	rule(
		select(head, "headerLine", ["标题栏分隔线颜色", "Header divider color"], line),
		header,
		"border-bottom-color"
	),
	...typography({ slot: "card-title" }, "title", ["标题", "Title"]),
	...typography({ slot: "card-description" }, "description", ["描述", "Description"]),
	...typography(content, "body", ["内容", "Content"]),
	rule(
		select(foot, "footerBg", ["操作栏底色", "Footer surface"], surface),
		footer,
		"background-color"
	),
	rule(
		select(foot, "footerRule", ["操作栏分隔线", "Footer divider"], lineWidth),
		footer,
		"border-top-width"
	),
	rule(
		select(foot, "footerLine", ["操作栏分隔线颜色", "Footer divider color"], line),
		footer,
		"border-top-color"
	),
	rule(
		select(foot, "footerX", ["操作栏水平留白", "Footer sides"], spacingMenu),
		footer,
		"padding-inline"
	),
	rule(
		select(foot, "footerY", ["操作栏垂直留白", "Footer vertical"], spacingMenu),
		footer,
		"padding-block"
	),
	rule(select(foot, "footerGap", ["操作项间距", "Footer gap"], spacingMenu), footer, "gap"),
	rule(
		select(foot, "footerAlign", ["操作项对齐", "Footer alignment"], justify),
		footer,
		"justify-content"
	),
	rule(
		numeric(image, "coverHeight", ["封面高度", "Cover height"], 96, 56, 320, 4),
		cover,
		"height"
	),
	rule(select(image, "coverBg", ["封面底色", "Cover surface"], surface), cover, "background-color"),
	rule(
		select(image, "coverFit", ["封面适配", "Image fit"], {
			...style,
			cover: ["填满", "Cover", "cover"],
			contain: ["完整显示", "Contain", "contain"],
			scale: ["仅缩小", "Scale down", "scale-down"],
		}),
		cover,
		"object-fit"
	),
	rule(
		select(image, "coverAlign", ["封面位置", "Image position"], {
			...style,
			start: ["靠左", "Left", "left"],
			center: ["居中", "Center", "center"],
			end: ["靠右", "Right", "right"],
		}),
		cover,
		"object-position"
	),
	rule(numeric(image, "coverPadding", ["封面内缩", "Cover inset"], 16, 0, 24), cover, "padding"),
	rule(
		select(settingsLayout, "settingsSurface", ["设置卡片底色", "Settings surface"], surface),
		settings,
		"background-color"
	),
	rule(
		numeric(settingsLayout, "settingsGap", ["设置分区间距", "Settings section gap"], 0, 0, 32),
		settings,
		"gap"
	),
	rule(
		numeric(settingsLayout, "settingsX", ["设置水平留白", "Settings sides"], 0, 0, 32),
		settings,
		"padding-inline"
	),
	rule(
		numeric(settingsLayout, "settingsY", ["设置垂直留白", "Settings vertical"], 0, 0, 32),
		settings,
		"padding-block"
	),
	rule(
		select(feedback, "hoverSurface", ["悬停底色", "Hover background"], surface),
		{ ...shell, suffix: ":hover" },
		"background-color"
	),
	rule(
		select(feedback, "hoverShadow", ["悬停阴影", "Hover shadow"], elevation),
		{ ...shell, suffix: ":hover" },
		"box-shadow"
	),
	rule(
		select(feedback, "focusBorder", ["内部聚焦时边框色", "Focus within border"], line),
		{ ...shell, suffix: ":focus-within" },
		"border-color"
	),
	rule(
		select(feedback, "duration", ["过渡时长", "Transition duration"], duration),
		{ ...shell, motion: true },
		"transition-duration"
	),
	rule(
		select(feedback, "ease", ["过渡曲线", "Transition easing"], easing),
		{ ...shell, motion: true },
		"transition-timing-function"
	),
]);
