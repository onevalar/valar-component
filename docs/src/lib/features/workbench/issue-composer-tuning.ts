import { z } from "zod";
import { composerFields, composerVariable, composerDesign } from "./design/composer.js";
import { frameTokensSchema } from "./tuner-frame.js";
import {
	RADIUS_LABELS,
	radiusCss,
	STYLE_VALUE,
	type TunerValues,
	type PlaygroundSpec,
} from "./tuner.js";

const radii = ["md", "lg", "xl", "2xl", "3xl", "4xl"] as const;
const valuesSchema = z
	.object({
		...composerDesign.shape,
		width: z.number().int().min(420).max(820).multipleOf(10),
		padding: z.number().int().min(12).max(32),
		editorGap: z.number().int().min(0).max(16),
		optionsGap: z.number().int().min(4).max(16),
		radius: z.enum([STYLE_VALUE, ...radii]),
	})
	.strict();
export type ComposerValues = z.infer<typeof valuesSchema> & TunerValues;
export const composerDefaults: ComposerValues = {
	...composerDesign.defaults,
	width: 750,
	padding: 19,
	editorGap: 6,
	optionsGap: 6,
	radius: STYLE_VALUE,
};

export const composerPreviewSchema = z
	.object({
		type: z.literal("valar-issue-composer-preview"),
		action: z.literal("update"),
		revision: z.number().int().positive(),
		style: z.literal("style-valar"),
		dark: z.boolean(),
		overrides: valuesSchema.partial(),
		tokens: frameTokensSchema,
	})
	.strict();

function declarations(patch: Partial<ComposerValues>) {
	const parsed: Partial<ComposerValues> = valuesSchema.partial().parse(patch);
	const { width, padding, editorGap, optionsGap, radius } = parsed;
	const vars: Record<string, string> = {};
	if (width !== undefined) vars["--issue-composer-width"] = width + "px";
	if (padding !== undefined) vars["--issue-composer-padding"] = padding + "px";
	if (editorGap !== undefined) vars["--issue-composer-editor-gap"] = editorGap + "px";
	if (optionsGap !== undefined) vars["--issue-composer-options-gap"] = optionsGap + "px";
	if (radius && radius !== STYLE_VALUE) vars["--issue-composer-radius"] = radiusCss(radius);
	for (const field of composerFields) {
		const value = parsed[field.key];
		if (value === undefined || value === field.initial) continue;
		const css = field.format(value);
		if (css) vars[composerVariable(field.key)] = css;
	}
	return Object.entries(vars);
}
export function composerStyle(patch: Partial<ComposerValues>) {
	return declarations(patch)
		.map(([key, value]) => key + ":" + value + ";")
		.join("");
}
export const ISSUE_COMPOSER_SPEC: PlaygroundSpec<ComposerValues, null> = {
	component: "issue-composer",
	title: "Issue Composer",
	storageKey: "valar.issue-composer-styles.v2",
	group: "弹窗布局",
	description: "调整问题编辑区与属性按钮的间距，展开模式和窄屏仍自适应。",
	parameters: [
		{ kind: "number", key: "padding", label: "编辑区留白（px）", min: 12, max: 32 },
		{ kind: "number", key: "editorGap", label: "标题与描述间距（px）", min: 0, max: 16 },
		{ kind: "number", key: "optionsGap", label: "属性按钮间距（px）", min: 4, max: 16 },
		{ kind: "number", key: "width", label: "收起时最大宽度（px）", min: 420, max: 820, step: 10 },
		{
			kind: "select",
			key: "radius",
			label: "圆角档位",
			options: [
				{ value: STYLE_VALUE, label: "样式自带" },
				...radii.map((value) => ({ value, label: RADIUS_LABELS[value] })),
			],
		},
		...composerFields,
	],
	extensionDefaults: composerDesign.defaults,
	tokens: [
		["--radius", "圆角基数"],
		["--primary", "品牌主色"],
		["--card", "卡片背景"],
		["--border", "边框色"],
		["--text-sm", "小号字"],
		["--foreground", "文字色"],
		["--muted-foreground", "次要文字与图标"],
	],
	valuesSchema,
	async readBaseline() {
		return { values: { ...composerDefaults }, context: null };
	},
	previewCss: (scope, patch) => `${scope} { ${composerStyle(patch)} }`,
	usage(values) {
		const props = declarations(values).map(([key, value]) => `  ${key}="${value}"`);
		return ["<IssueComposer", "  bind:open", "  {onCreate}", ...props, "/>"].join("\n");
	},
};
