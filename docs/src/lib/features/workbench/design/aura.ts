import { EDGE_AURA_DEFAULTS } from "$lib/registry/ui/edge-aura/engine.js";
import {
	designFields,
	hint,
	numeric,
	onOff,
	select,
	when,
	type Label,
	type Menu,
} from "./fields.js";

const geometry: Label = ["轮廓与边缘", "Geometry and edges"];
const halo: Label = ["光芯与光晕", "Core and bloom"];
const palette: Label = ["配色与合成", "Color and blending"];
const stops: Label = ["主题色标", "Theme stops"];
const highlights: Label = ["流动高光", "Travelling highlight"];
const movement: Label = ["旋转与入场", "Rotation and entrance"];
const energy: Label = ["能量与衰减", "Energy and decay"];
const input: Label = ["点按与键盘", "Pointer and keyboard"];
const render: Label = ["画布与性能", "Canvas and performance"];
const { geometry: g, palette: p, motion: m, input: i } = EDGE_AURA_DEFAULTS;
const tokens: Menu = {
	primary: ["主色", "Primary", "primary", "--primary"],
	destructive: ["危险", "Destructive", "destructive", "--destructive"],
	foreground: ["正文", "Foreground", "foreground", "--foreground"],
	muted: ["弱化背景", "Muted", "muted", "--muted"],
	...Object.fromEntries(
		[1, 2, 3, 4, 5].map((n) => [
			"chart-" + n,
			["图表 " + n, "Chart " + n, "chart-" + n, "--chart-" + n] as const,
		])
	),
};
const engineDefaults = {
	auto: ["跟随明暗", "Follow theme", "auto"],
	manual: ["自定义", "Custom", "manual"],
} as const;
const useStops = (field: ReturnType<typeof select>) => when(field, "palette", "theme");
export const auraFields = [
	hint(
		{
			...numeric(geometry, "inset", ["边缘内缩", "Edge inset"], g.inset, 0, 30),
			bounds: (values) => ({ max: Math.min(30, Number(values.band) - 5) }),
		},
		["光带内侧至少保留 5 px 渐隐空间。", "Leave at least 5 px for the inner fade."]
	),
	numeric(geometry, "cornerRadius", ["转角半径", "Path radius"], g.cornerRadius, 0, 44),
	select(geometry, "cornerFill", ["填满转角", "Fill corners"], onOff, "off"),
	numeric(geometry, "topEdgeFade", ["顶部渐隐距离", "Top edge fade"], g.topEdgeFade, 0, 180),
	numeric(geometry, "topCornerFade", ["顶角渐隐半径", "Top corner fade"], g.topCornerFade, 0, 220),
	numeric(halo, "coreSigmaBase", ["光芯宽度", "Core width"], g.coreSigmaBase, 0.2, 6, 0.05),
	hint(
		{
			...numeric(
				halo,
				"coreSigmaVar",
				["光芯宽度变化", "Core variation"],
				g.coreSigmaVar,
				0,
				4,
				0.05
			),
			bounds: (values) => ({
				max: Math.min(4, Number((Number(values.coreSigmaBase) - 0.1).toFixed(2))),
			}),
		},
		["波动后光芯最窄为 0.1 px。", "The narrowest core stays at least 0.1 px wide."]
	),
	numeric(
		halo,
		"innerSoftBase",
		["内侧柔化倍率", "Inner softness multiplier"],
		g.innerSoftBase,
		0.1,
		6,
		0.05,
		""
	),
	numeric(halo, "innerSoftVar", ["柔化变化", "Softness variation"], g.innerSoftVar, 0, 4, 0.05, ""),
	numeric(halo, "innerSigmaMax", ["内侧扩散上限", "Bloom depth limit"], g.innerSigmaMax, 1, 50),
	numeric(halo, "ringAlpha", ["光环不透明度", "Ring opacity"], p.ringAlpha * 100, 0, 100, 1, "%"),
	select(halo, "whitenMode", ["光芯提亮", "Core whitening"], engineDefaults, "auto"),
	when(
		numeric(halo, "coreWhiten", ["提亮比例", "White mix"], 20, 0, 100, 1, "%"),
		"whitenMode",
		"manual"
	),
	useStops(
		hint(select(stops, "stop0", ["起止颜色", "Seam color"], tokens, "primary"), [
			"首尾同色以保持闭环。复制用法会取当前主题下的实际色值。",
			"The ends match. Copied code uses the current theme’s RGB values.",
		])
	),
	useStops(select(stops, "stop1", ["第二色标", "Second color"], tokens, "chart-1")),
	useStops(numeric(stops, "stop1At", ["第二色标位置", "Second position"], 25, 1, 33, 1, "%")),
	useStops(select(stops, "stop2", ["第三色标", "Third color"], tokens, "chart-3")),
	useStops(numeric(stops, "stop2At", ["第三色标位置", "Third position"], 50, 34, 66, 1, "%")),
	useStops(select(stops, "stop3", ["第四色标", "Fourth color"], tokens, "chart-5")),
	useStops(numeric(stops, "stop3At", ["第四色标位置", "Fourth position"], 75, 67, 99, 1, "%")),
	select(
		palette,
		"background",
		["背景补偿", "Backdrop response"],
		{
			auto: ["跟随明暗", "Follow theme", "auto"],
			light: ["浅色", "Light", "light"],
			dark: ["深色", "Dark", "dark"],
		},
		"auto"
	),
	select(
		palette,
		"interpolation",
		["色彩插值", "Interpolation"],
		{ srgb: ["sRGB", "sRGB", "srgb"], oklab: ["Oklab", "Oklab", "oklab"] },
		"srgb"
	),
	select(
		palette,
		"blendMode",
		["混合方式", "Blend mode"],
		{
			"source-over": ["正常", "Normal", "source-over"],
			screen: ["滤色", "Screen", "screen"],
			"plus-lighter": ["叠加增亮", "Plus lighter", "plus-lighter"],
		},
		"source-over"
	),
	select(
		palette,
		"normalize",
		["亮度均衡", "Normalize brightness"],
		{ auto: engineDefaults.auto, manual: engineDefaults.manual, off: onOff.off },
		"auto"
	),
	when(
		numeric(palette, "normalizeTarget", ["目标亮度", "Target weight"], 27, 1, 100, 1, "%"),
		"normalize",
		"manual"
	),
	hint(
		numeric(
			palette,
			"darkAlphaGamma",
			["深色亮度曲线", "Dark alpha gamma"],
			p.darkAlphaGamma,
			0.05,
			1,
			0.05,
			""
		),
		[
			"应用于深色补偿。可在顶部切换明暗对比。",
			"Used on dark backgrounds. Switch the preview theme to compare.",
		]
	),
	numeric(palette, "darkChroma", ["深色色度", "Dark chroma"], p.darkChroma, 0, 3, 0.05, ""),
	select(highlights, "highlight", ["流动高光", "Highlight sweep"], onOff, "off"),
	when(
		numeric(highlights, "highlightArc", ["高光弧宽", "Arc width"], 80, 1, 360, 1, "°"),
		"highlight",
		"on"
	),
	when(
		numeric(highlights, "highlightPeriod", ["扫光周期", "Sweep period"], 6, 0.5, 30, 0.1, "s"),
		"highlight",
		"on"
	),
	when(
		numeric(highlights, "highlightMin", ["最低亮度", "Minimum glow"], 35, 0, 100, 1, "%"),
		"highlight",
		"on"
	),
	numeric(movement, "hueDriftDeg", ["色相漂移幅度", "Hue drift"], m.hueDriftDeg, 0, 180, 1, "°"),
	numeric(
		movement,
		"hueDriftPeriodS",
		["色相漂移周期", "Hue drift period"],
		m.hueDriftPeriodS,
		0.5,
		45,
		0.5,
		"s"
	),
	numeric(
		movement,
		"kindleDurS",
		["入场时长", "Entrance duration"],
		m.kindleDurS,
		0.1,
		5,
		0.05,
		"s"
	),
	numeric(movement, "kindleSoftPx", ["入场波前柔化", "Wave softness"], m.kindleSoftPx, 1, 300),
	select(
		movement,
		"originMode",
		["入场起点", "Entrance origin"],
		{
			off: ["不自动入场", "No automatic entrance", "off"],
			fixed: ["指定坐标", "Fixed point", "fixed"],
		},
		"off"
	),
	when(numeric(movement, "originX", ["起点横坐标", "Origin X"], 0, 0, 2048), "originMode", "fixed"),
	when(
		hint(numeric(movement, "originY", ["起点纵坐标", "Origin Y"], 0, 0, 1536), [
			"坐标以画布左上角为原点。点「重播入场」看波前沿边缘展开。",
			"Measured from the top left of the canvas. Use Replay entrance to see the wave.",
		]),
		"originMode",
		"fixed"
	),
	numeric(energy, "energyCap", ["能量上限", "Energy cap"], m.energyCap, 0.1, 4, 0.05, ""),
	numeric(energy, "decay", ["整体衰减", "Global decay"], m.decay, 0.1, 8, 0.1, ""),
	numeric(energy, "keyDecay", ["按键衰减", "Key decay"], m.keyDecay, 0.1, 8, 0.1, ""),
	numeric(
		energy,
		"savedPulseEnergy",
		["保存脉冲强度", "Save pulse energy"],
		i.savedPulseEnergy,
		0,
		3,
		0.05,
		""
	),
	numeric(input, "tapEnergy", ["点按强度", "Tap energy"], i.tapEnergy, 0, 3, 0.05, ""),
	numeric(input, "tapSigma", ["点按扩散半径", "Tap spread"], i.tapSigma, 1, 350),
	numeric(input, "keyEnergy", ["按键强度", "Key energy"], i.keyEnergy, 0, 3, 0.05, ""),
	numeric(input, "keySigma", ["按键扩散半径", "Key spread"], i.keySigma, 1, 350),
	numeric(input, "keyXMin", ["键盘起点", "Keyboard start"], i.keyXMin * 100, 0, 40, 1, "%"),
	hint(
		{
			...numeric(
				input,
				"keyXSpan",
				["键盘跨度", "Keyboard span"],
				i.keyXSpan * 100,
				10,
				100,
				1,
				"%"
			),
			bounds: (values) => ({ max: 100 - Number(values.keyXMin) }),
		},
		["跨度最多延伸到右边缘。", "The span stops at the right edge."]
	),
	select(
		render,
		"mode",
		["覆盖范围", "Coverage"],
		{
			container: ["容器", "Container", "container"],
			viewport: ["整个视口", "Viewport", "viewport"],
		},
		"container"
	),
	select(render, "throttle", ["空闲限帧", "Limit idle FPS"], onOff, "on"),
	when(
		numeric(render, "fps", ["空闲帧率", "Idle frame rate"], 20, 1, 60, 1, "fps"),
		"throttle",
		"on"
	),
	select(
		render,
		"seedMode",
		["噪声相位", "Noise phase"],
		{ random: ["随机", "Random", "random"], fixed: ["固定", "Fixed", "fixed"] },
		"random"
	),
	when(
		numeric(render, "seed", ["随机种子", "Noise seed"], 42, 0, 9999, 1, ""),
		"seedMode",
		"fixed"
	),
];
export const auraDesign = designFields(auraFields);
