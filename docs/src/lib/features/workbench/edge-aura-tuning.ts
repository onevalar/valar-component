import { z } from "zod";
import {
	EDGE_AURA_DEFAULTS as defaults,
	type EdgeAuraOptions,
	type EdgeAuraPaletteStops,
} from "$lib/registry/ui/edge-aura/engine.js";
import {
	EDGE_AURA_PALETTES,
	type EdgeAuraPaletteName,
} from "$lib/registry/ui/edge-aura/palettes.js";
import { auraFields, auraDesign } from "./design/aura.js";
import { oklchToHex } from "./token-overrides.js";
import { frameTokensSchema } from "./tuner-frame.js";
import type { PlaygroundSpec, TunerValues, PreviewTheme } from "./tuner.js";

const palettes = Object.keys(EDGE_AURA_PALETTES) as EdgeAuraPaletteName[];
const valuesSchema = z
	.object({
		...auraDesign.shape,
		palette: z.enum([...palettes, "theme"] as const),
		band: z.number().int().min(8).max(160),
		pastel: z.number().int().min(0).max(100),
		idle: z.number().min(0.5).max(40).multipleOf(0.5),
		typing: z.number().min(0.5).max(20).multipleOf(0.5),
	})
	.strict();
export type AuraValues = z.infer<typeof valuesSchema> & TunerValues;
export const auraDefaults: AuraValues = {
	...auraDesign.defaults,
	palette: "valar",
	band: defaults.geometry.band,
	pastel: Math.round(defaults.palette.pastel * 100),
	idle: defaults.motion.rotateIdleS,
	typing: defaults.motion.rotateTypingS,
};
export const auraPreviewSchema = z
	.object({
		type: z.literal("valar-edge-aura-preview"),
		action: z.literal("update"),
		revision: z.number().int().positive(),
		style: z.literal("style-valar"),
		dark: z.boolean(),
		overrides: valuesSchema.partial(),
		tokens: frameTokensSchema,
	})
	.strict();

export function auraPalette(
	values: AuraValues,
	tokens: PreviewTheme["tokens"]
): EdgeAuraPaletteName | EdgeAuraPaletteStops {
	if (values.palette !== "theme") return values.palette;
	const stop = (i: number): [number, number, number] => {
		const name = "--" + values["stop" + i];
		const value = tokens?.find((t) => t.name === name)?.value || "";
		const hex = oklchToHex(value) ?? value;
		if (/^#[a-f0-9]{6,8}$/i.test(hex)) {
			return [
				parseInt(hex.slice(1, 3), 16),
				parseInt(hex.slice(3, 5), 16),
				parseInt(hex.slice(5, 7), 16),
			];
		}
		// Custom hosts can use rgb(), lch() or short hex rather than the library’s OKLCH.
		if (value && typeof document !== "undefined" && CSS.supports("color", value)) {
			const ctx = document.createElement("canvas").getContext("2d");
			if (ctx) {
				ctx.fillStyle = value;
				ctx.fillRect(0, 0, 1, 1);
				const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
				return [r!, g!, b!];
			}
		}
		return EDGE_AURA_PALETTES.valar[i]![1];
	};
	const first = stop(0);
	return [
		[0, first],
		[Number(values.stop1At) / 100, stop(1)],
		[Number(values.stop2At) / 100, stop(2)],
		[Number(values.stop3At) / 100, stop(3)],
		[1, first],
	];
}
export function auraOrigin(values: AuraValues) {
	return values.originMode === "fixed"
		? { x: Number(values.originX), y: Number(values.originY) }
		: null;
}

export function auraOptions(values: AuraValues, dark: boolean): EdgeAuraOptions {
	const v: AuraValues = valuesSchema.parse(values);
	const n = (key: string) => Number(v[key]);
	const { band, pastel, idle, typing } = v;
	const background =
		v.background === "auto" ? (dark ? "dark" : "light") : (v.background as "light" | "dark");
	return {
		...(v.seedMode === "fixed" ? { seed: n("seed") } : {}),
		geometry: {
			band,
			inset: n("inset"),
			cornerRadius: n("cornerRadius"),
			topEdgeFade: n("topEdgeFade"),
			topCornerFade: n("topCornerFade"),
			cornerFill: v.cornerFill === "on",
			coreSigmaBase: n("coreSigmaBase"),
			coreSigmaVar: n("coreSigmaVar"),
			innerSoftBase: n("innerSoftBase"),
			innerSoftVar: n("innerSoftVar"),
			innerSigmaMax: n("innerSigmaMax"),
		},
		palette: {
			pastel: pastel / 100,
			background,
			...(v.whitenMode === "manual" ? { coreWhiten: n("coreWhiten") / 100 } : {}),
			ringAlpha: n("ringAlpha") / 100,
			normalize: v.normalize !== "off",
			...(v.normalize === "manual" ? { normalizeTarget: n("normalizeTarget") / 100 } : {}),
			interpolation: v.interpolation === "srgb" ? "srgb" : "oklab",
			darkAlphaGamma: n("darkAlphaGamma"),
			darkChroma: n("darkChroma"),
			blendMode: v.blendMode as "screen" | "source-over" | "plus-lighter",
		},
		motion: {
			rotateIdleS: idle,
			rotateTypingS: typing,
			decay: n("decay"),
			keyDecay: n("keyDecay"),
			energyCap: n("energyCap"),
			kindleDurS: n("kindleDurS"),
			kindleSoftPx: n("kindleSoftPx"),
			hueDriftDeg: n("hueDriftDeg"),
			hueDriftPeriodS: n("hueDriftPeriodS"),
			...(v.highlight === "on"
				? {
						highlight: {
							arcDeg: n("highlightArc"),
							periodS: n("highlightPeriod"),
							min: n("highlightMin") / 100,
						},
					}
				: {}),
		},
		input: {
			keySigma: n("keySigma"),
			tapSigma: n("tapSigma"),
			keyEnergy: n("keyEnergy"),
			tapEnergy: n("tapEnergy"),
			savedPulseEnergy: n("savedPulseEnergy"),
			keyXMin: n("keyXMin") / 100,
			keyXSpan: Math.min(n("keyXSpan"), 100 - n("keyXMin")) / 100,
		},
	};
}

export const EDGE_AURA_SPEC: PlaygroundSpec<AuraValues, null> = {
	component: "edge-aura",
	title: "Edge Aura",
	storageKey: "valar.edge-aura-styles.v2",
	group: "流光效果",
	description: "调整流光配色、宽度与旋转周期，播放状态只用于预览。",
	parameters: [
		{
			kind: "select",
			key: "palette",
			label: "流光色板",
			options: [
				...palettes.map((value) => ({
					value,
					label: value.charAt(0).toUpperCase() + value.slice(1),
				})),
				{ value: "theme", label: "自定义 · 主题色标", en: "Custom · Theme stops" },
			],
		},
		{ kind: "number", key: "band", label: "光带宽度（px）", min: 8, max: 160 },
		{ kind: "number", key: "pastel", label: "柔和度（%）", min: 0, max: 100 },
		{ kind: "number", key: "idle", label: "静置周期（s）", min: 0.5, max: 40, step: 0.5 },
		{ kind: "number", key: "typing", label: "输入周期（s）", min: 0.5, max: 20, step: 0.5 },
		...auraFields,
	],
	tokens: [
		["--card", "卡片背景"],
		["--card-foreground", "卡片文字"],
		["--radius", "圆角基数"],
		["--primary", "主色"],
		["--foreground", "文字色"],
		["--muted", "弱化背景"],
		["--destructive", "危险色"],
		...Array.from({ length: 5 }, (_, i) => ["--chart-" + (i + 1), "Chart " + (i + 1)] as const),
	],
	extensionDefaults: auraDesign.defaults,
	valuesSchema,
	async readBaseline() {
		return { values: { ...auraDefaults }, context: null };
	},
	previewCss: () => "",
	usage(values, theme) {
		const v: AuraValues = valuesSchema.parse(values);
		const palette = auraPalette(v, theme?.tokens);
		const options = auraOptions(v, theme?.dark ?? false);
		const origin = auraOrigin(v);
		// Keep examples short while preserving every override and the live color response.
		const lines: string[] = [];
		if (options.seed !== undefined) lines.push(`seed: ${options.seed}`);
		for (const group of ["geometry", "palette", "motion", "input"] as const) {
			const base: Record<string, unknown> = defaults[group];
			const entries = Object.entries(options[group]!).filter(
				([key, value]) =>
					[
						"band",
						"pastel",
						"rotateTypingS",
						"rotateIdleS",
						"coreWhiten",
						"normalizeTarget",
					].includes(key) ||
					(key === "background" && value === "dark") ||
					(key !== "background" && base[key] !== value)
			);
			if (entries.length)
				lines.push(
					group +
						": { " +
						entries.map(([key, value]) => key + ": " + JSON.stringify(value)).join(", ") +
						" }"
				);
		}
		return [
			"<EdgeAura",
			`  mode="${v.mode}"`,
			typeof palette === "string"
				? `  palette="${palette}"`
				: `  palette={${JSON.stringify(palette)}}`,
			`  quiescentFps={${v.throttle === "on" ? v.fps : "false"}}`,
			...(origin ? ["  kindleOrigin={" + JSON.stringify(origin) + "}"] : []),
			"  options={{",
			"    " + lines.join(",\n    "),
			"  }}",
			"/>",
		].join("\n");
	},
};
