<!-- DialKit inspector panel for global design tokens, grouped into collapsible folders. -->
<script lang="ts">
	import { createDialKit, DialRoot, type DialConfig } from "dialkit/svelte";
	import { untrack } from "svelte";
	import { wb } from "./copy.js";
	import {
		DURATION_TOKENS,
		EASE_TOKENS,
		TYPE_TOKENS,
		oklchToHex,
		type ColorToken,
		type TypeToken,
	} from "./token-overrides.js";

	export type TokenDraft = {
		light: Record<string, string>;
		dark: Record<string, string>;
		theme: Record<string, string>;
	};

	let {
		draft,
		scheme,
		theme,
		onRadiusChange,
		onBorderWidthChange,
		onTypeChange,
		onDurationChange,
		onEaseChange,
		onColorChange,
	}: {
		draft: TokenDraft;
		scheme: "light" | "dark";
		theme: "light" | "dark";
		onRadiusChange: (px: number) => void;
		onBorderWidthChange: (px: number) => void;
		onTypeChange: (token: TypeToken, px: number) => void;
		onDurationChange: (token: (typeof DURATION_TOKENS)[number], ms: number) => void;
		onEaseChange: (token: (typeof EASE_TOKENS)[number], value: string) => void;
		onColorChange: (token: ColorToken, value: string) => void;
	} = $props();

	const toPx = (value: string | undefined) => Math.round(Number.parseFloat(value ?? "0") * 16);
	const toMs = (value: string | undefined) => Number.parseInt(value ?? "0", 10);

	const COLOR_LABELS: Record<ColorToken, [string, string]> = {
		background: ["页面主背景", "Page background"],
		foreground: ["默认主文字", "Primary text"],
		card: ["卡片表面", "Card surface"],
		"card-foreground": ["卡片文字", "Card text"],
		popover: ["浮层表面", "Popover surface"],
		"popover-foreground": ["浮层文字", "Popover text"],
		primary: ["品牌主色", "Primary accent"],
		"primary-foreground": ["主色文字", "Primary text"],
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
		blue: ["Linear 蓝", "Linear blue"],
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
		"text-xs": ["极小字 xs（px）", "XS text (px)"],
		"text-sm": ["小号字 sm（px）", "SM text (px)"],
		"text-base": ["正文 base（px）", "Base text (px)"],
		"text-lg": ["大号字 lg（px）", "LG text (px)"],
		"text-xl": ["标题 xl（px）", "XL text (px)"],
	};

	const DURATION_LABELS: Record<(typeof DURATION_TOKENS)[number], [string, string]> = {
		"motion-duration-fast": ["快 · 菜单与弹窗（ms）", "Fast: menus & dialogs (ms)"],
		"motion-duration-normal": ["中 · 面板与展开（ms）", "Normal: panels & expand (ms)"],
		"motion-duration-slow": ["慢 · 大范围位移（ms）", "Slow: large motion (ms)"],
		"motion-duration-interaction": ["交互反馈 · 悬停按下（ms）", "Interaction: hover/press (ms)"],
	};

	const EASE_LABELS: Record<(typeof EASE_TOKENS)[number], [string, string]> = {
		"motion-ease-enter": ["进入曲线", "Enter curve"],
		"motion-ease-exit": ["退出曲线", "Exit curve"],
		"motion-ease-standard": ["标准曲线", "Standard curve"],
	};

	const EASE_OPTIONS = [
		{ value: "cubic-bezier(0.22, 1, 0.36, 1)", label: wb("快出慢停（默认进入）", "Fast out, slow in") },
		{ value: "cubic-bezier(0.16, 1, 0.3, 1)", label: wb("更柔和的快出慢停", "Gentler ease-out") },
		{ value: "cubic-bezier(0.34, 1.56, 0.64, 1)", label: wb("轻微回弹", "Subtle overshoot") },
		{ value: "cubic-bezier(0.7, 0, 0.84, 0)", label: wb("慢起快走（默认退出）", "Slow start, fast exit") },
		{ value: "cubic-bezier(0.4, 0, 1, 1)", label: wb("加速离开", "Accelerate out") },
		{ value: "cubic-bezier(0.4, 0, 0.2, 1)", label: wb("标准（默认）", "Standard") },
		{ value: "linear", label: wb("匀速", "Linear") },
	];

	const COLOR_FOLDERS: readonly {
		key: string;
		label: [string, string];
		collapsed: boolean;
		tokens: readonly ColorToken[];
	}[] = [
		{
			key: "surface",
			label: ["色彩 · 页面与表面", "Colors · Surfaces"],
			collapsed: false,
			tokens: [
				"background",
				"foreground",
				"card",
				"card-foreground",
				"popover",
				"popover-foreground",
			],
		},
		{
			key: "brand",
			label: ["色彩 · 主次与强调", "Colors · Primary & Neutral"],
			collapsed: true,
			tokens: [
				"primary",
				"primary-foreground",
				"secondary",
				"secondary-foreground",
				"muted",
				"muted-foreground",
				"accent",
				"accent-foreground",
			],
		},
		{
			key: "semantic",
			label: ["色彩 · 语义状态反馈", "Colors · Semantic Feedback"],
			collapsed: true,
			tokens: [
				"info",
				"info-foreground",
				"success",
				"success-foreground",
				"warning",
				"warning-foreground",
				"destructive",
				"destructive-foreground",
			],
		},
		{
			key: "spectrum",
			label: ["色彩 · Linear 标签色板", "Colors · Linear Spectrum"],
			collapsed: true,
			tokens: ["blue", "teal", "green", "yellow", "orange", "red", "indigo", "pink", "slate"],
		},
		{
			key: "chrome",
			label: ["色彩 · 边框、侧栏与图表", "Colors · Borders, Sidebar & Charts"],
			collapsed: true,
			tokens: [
				"border",
				"input",
				"ring",
				"sidebar",
				"sidebar-foreground",
				"sidebar-primary",
				"sidebar-primary-foreground",
				"sidebar-accent",
				"sidebar-accent-foreground",
				"sidebar-border",
				"sidebar-ring",
				"chart-1",
				"chart-2",
				"chart-3",
				"chart-4",
				"chart-5",
			],
		},
	];

	const start = untrack(() => ({
		draft,
		scheme,
	}));

	const sizingFolder = wb("尺寸与字号", "Sizing & Type");
	const motionFolder = wb("动效与曲线", "Motion & Easing");
	const radiusLabel = wb("基础圆角（px）", "Base radius (px)");
	const borderLabel = wb("边框粗细（px）", "Border thickness (px)");

	const initialRadius = toPx(start.draft.light.radius);
	const initialBorder = Number.parseFloat(start.draft.light["border-width"] ?? "1");
	const initialType: Record<string, number> = {};
	const initialDuration: Record<string, number> = {};
	const initialEase: Record<string, string> = {};
	const initialColors: Record<string, string> = {};

	const sizingConfig: DialConfig = {
		_collapsed: false,
		[radiusLabel]: [initialRadius, 0, 32, 1],
		[borderLabel]: [initialBorder, 0, 4, 0.5],
	};
	for (const token of TYPE_TOKENS) {
		const label = wb(TYPE_LABELS[token][0], TYPE_LABELS[token][1]);
		const px = toPx(start.draft.theme[token]);
		initialType[token] = px;
		sizingConfig[label] = [px, 8, 32, 1];
	}

	const motionConfig: DialConfig = { _collapsed: true };
	for (const token of DURATION_TOKENS) {
		const label = wb(DURATION_LABELS[token][0], DURATION_LABELS[token][1]);
		const ms = toMs(start.draft.light[token]);
		initialDuration[token] = ms;
		motionConfig[label] = [ms, 0, 1000, 10];
	}
	for (const token of EASE_TOKENS) {
		const label = wb(EASE_LABELS[token][0], EASE_LABELS[token][1]);
		const current = start.draft.light[token] ?? "";
		initialEase[token] = current;
		const options = EASE_OPTIONS.some((o) => o.value === current)
			? EASE_OPTIONS
			: [{ value: current, label: current }, ...EASE_OPTIONS];
		motionConfig[label] = { type: "select", default: current, options };
	}

	const config: DialConfig = {
		[sizingFolder]: sizingConfig,
		[motionFolder]: motionConfig,
	};

	const colorFolderLabels = COLOR_FOLDERS.map((folder) => ({
		...folder,
		title: wb(folder.label[0], folder.label[1]),
	}));

	for (const folder of colorFolderLabels) {
		const groupConfig: DialConfig = { _collapsed: folder.collapsed };
		for (const token of folder.tokens) {
			const label = wb(COLOR_LABELS[token][0], COLOR_LABELS[token][1]);
			const hex = oklchToHex(start.draft[start.scheme][token] ?? "") ?? "#000000";
			initialColors[token] = hex.toLowerCase();
			groupConfig[label] = { type: "color", default: hex };
		}
		config[folder.title] = groupConfig;
	}

	const rootTitle =
		start.scheme === "dark"
			? wb("全局规范 · 深色模式", "Global tokens · Dark")
			: wb("全局规范 · 浅色模式", "Global tokens · Light");

	const values = createDialKit(rootTitle, config);

	const prev = {
		radius: initialRadius,
		border: initialBorder,
		type: { ...initialType },
		duration: { ...initialDuration },
		ease: { ...initialEase },
		colors: { ...initialColors },
	};

	$effect(() => {
		const sizing = values[sizingFolder] as Record<string, number>;
		const nextRadius = Math.round(Number(sizing[radiusLabel]));
		if (nextRadius !== prev.radius) {
			prev.radius = nextRadius;
			onRadiusChange(nextRadius);
		}
		const nextBorder = Math.round(Number(sizing[borderLabel]) * 2) / 2;
		if (nextBorder !== prev.border) {
			prev.border = nextBorder;
			onBorderWidthChange(nextBorder);
		}
		for (const token of TYPE_TOKENS) {
			const label = wb(TYPE_LABELS[token][0], TYPE_LABELS[token][1]);
			const nextPx = Math.round(Number(sizing[label]));
			if (nextPx !== prev.type[token]) {
				prev.type[token] = nextPx;
				onTypeChange(token, nextPx);
			}
		}

		const motion = values[motionFolder] as Record<string, number | string>;
		for (const token of DURATION_TOKENS) {
			const label = wb(DURATION_LABELS[token][0], DURATION_LABELS[token][1]);
			const nextMs = Math.round(Number(motion[label]) / 10) * 10;
			if (nextMs !== prev.duration[token]) {
				prev.duration[token] = nextMs;
				onDurationChange(token, nextMs);
			}
		}
		for (const token of EASE_TOKENS) {
			const label = wb(EASE_LABELS[token][0], EASE_LABELS[token][1]);
			const nextEase = String(motion[label]);
			if (nextEase !== prev.ease[token]) {
				prev.ease[token] = nextEase;
				onEaseChange(token, nextEase);
			}
		}

		for (const folder of colorFolderLabels) {
			const folderValues = values[folder.title] as Record<string, string>;
			for (const token of folder.tokens) {
				const label = wb(COLOR_LABELS[token][0], COLOR_LABELS[token][1]);
				const nextColor = String(folderValues[label] ?? "").trim();
				if (nextColor && nextColor.toLowerCase() !== prev.colors[token]) {
					prev.colors[token] = nextColor.toLowerCase();
					onColorChange(token, nextColor);
				}
			}
		}
	});
</script>

<div data-testid="global-token-dials" data-valar-dials>
	<DialRoot
		mode="inline"
		{theme}
		productionEnabled
		valueInputLabel={(label) => wb(`${label}数值`, `${label} value`)}
	/>
</div>

<style>
	[data-valar-dials] :global(.dialkit-panel-toolbar),
	[data-valar-dials] :global(.dialkit-versions-host) {
		display: none !important;
	}

	[data-valar-dials] :global(.dialkit-panel-inline) {
		background: transparent !important;
		border: 0 !important;
		border-radius: 0 !important;
		padding: 0 !important;
		box-shadow: none !important;
		backdrop-filter: none !important;
		-webkit-backdrop-filter: none !important;
	}

	[data-valar-dials] :global(.dialkit-panel-inline > .dialkit-folder-root > .dialkit-panel-header) {
		position: static !important;
		background: transparent !important;
		padding: 0 0 10px 0 !important;
		margin-bottom: 8px !important;
		border-bottom: 0.5px solid var(--border) !important;
		cursor: default;
	}

	[data-valar-dials]
		:global(.dialkit-panel-inline > .dialkit-folder-root > .dialkit-panel-header::before) {
		display: none !important;
	}

	[data-valar-dials] :global(.dialkit-folder-header-top) {
		padding: 0 !important;
	}

	[data-valar-dials] :global(.dialkit-folder-title-root) {
		font-size: 12px !important;
		font-weight: 500 !important;
		color: var(--muted-foreground) !important;
		letter-spacing: 0 !important;
	}
</style>
