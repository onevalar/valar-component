<script lang="ts">
	import { page } from "$app/state";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import PlayIcon from "@lucide/svelte/icons/play";
	import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
	import { mode } from "mode-watcher";
	import { toast } from "svelte-sonner";
	import {
		COLOR_TOKENS,
		DURATION_TOKENS,
		EASE_TOKENS,
		TYPE_SCALE_DEFAULTS,
		VALAR_TOKEN_DEFAULTS,
		oklchToHex,
	} from "$lib/features/workbench/token-overrides.js";
	import { copyText } from "$lib/hooks/use-clipboard.svelte.js";
	import { localeFromPathname, localizeHref } from "$lib/i18n/config.js";
	import { BASE_THEMES } from "$lib/registry/themes.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import { GLOBAL_RULES } from "../../../../packages/cli/src/utils/design-rules-core.js";

	let {
		section = "colors",
	}: {
		section?: "colors" | "sizing" | "motion" | "ai";
	} = $props();

	const locale = $derived(localeFromPathname(page.url.pathname));
	const zh = $derived(locale === "zh");

	const neutralTheme = $derived(BASE_THEMES.find((item) => item.name === "neutral"));
	const lightVars = $derived((neutralTheme?.cssVars?.light ?? {}) as Record<string, string>);
	const darkVars = $derived((neutralTheme?.cssVars?.dark ?? {}) as Record<string, string>);
	const activeVars = $derived(mode.current === "dark" ? darkVars : lightVars);
	const themeVars = $derived(
		((neutralTheme?.cssVars as { theme?: Record<string, string> } | undefined)?.theme ??
			{}) as Record<string, string>
	);

	const COLOR_ROLES: Record<string, { zh: string; en: string }> = {
		background: { zh: "页面主背景", en: "Page background" },
		foreground: { zh: "默认主文字", en: "Primary text" },
		card: { zh: "卡片表面", en: "Card surface" },
		"card-foreground": { zh: "卡片文字", en: "Card text" },
		popover: { zh: "浮层与菜单表面", en: "Popover surface" },
		"popover-foreground": { zh: "浮层文字", en: "Popover text" },
		primary: { zh: "Linear 品牌蓝主色", en: "Linear primary blue" },
		"primary-foreground": { zh: "主色按钮文字", en: "Primary ink" },
		secondary: { zh: "次级控件表面", en: "Secondary surface" },
		"secondary-foreground": { zh: "次级控件文字", en: "Secondary text" },
		muted: { zh: "弱化底色", en: "Muted surface" },
		"muted-foreground": { zh: "辅助说明文字", en: "Muted text" },
		accent: { zh: "悬停与高亮底色", en: "Hover & accent" },
		"accent-foreground": { zh: "高亮文字", en: "Accent text" },
		info: { zh: "信息提示青蓝", en: "Info status" },
		"info-foreground": { zh: "信息底前景字色", en: "Info ink" },
		success: { zh: "完成与正常状态绿", en: "Success status" },
		"success-foreground": { zh: "成功底前景字色", en: "Success ink" },
		warning: { zh: "进行中与风险警告黄", en: "Warning status" },
		"warning-foreground": { zh: "警告底前景字色", en: "Warning ink" },
		destructive: { zh: "危险操作与错误红", en: "Destructive & error" },
		"destructive-foreground": { zh: "危险底前景字色", en: "Destructive ink" },
		blue: { zh: "Linear 蓝（主交互）", en: "Linear blue" },
		teal: { zh: "青蓝标签与提示", en: "Teal label" },
		green: { zh: "翠绿状态与标签", en: "Green label" },
		yellow: { zh: "明黄进行中状态", en: "Yellow label" },
		orange: { zh: "暖橙分诊与积压", en: "Orange triage" },
		red: { zh: "珊瑚红缺陷与阻塞", en: "Red bug label" },
		indigo: { zh: "经典靛紫状态色", en: "Classic indigo" },
		pink: { zh: "柔粉标签色", en: "Pink label" },
		slate: { zh: "蓝灰关闭与取消态", en: "Slate muted state" },
		border: { zh: "细腻分隔线与描边", en: "Subtle borders" },
		input: { zh: "表单输入描边", en: "Input stroke" },
		ring: { zh: "内嵌焦点蓝框", en: "Focus ring blue" },
		sidebar: { zh: "侧边栏导航底色", en: "Sidebar surface" },
		"sidebar-primary": { zh: "侧边栏主强调蓝", en: "Sidebar primary" },
		"sidebar-accent": { zh: "侧边栏当前项底色", en: "Sidebar active" },
		"chart-1": { zh: "图表序列 1 · 品牌蓝", en: "Series 1 · Blue" },
		"chart-2": { zh: "图表序列 2 · 青蓝", en: "Series 2 · Teal" },
		"chart-3": { zh: "图表序列 3 · 翠绿", en: "Series 3 · Green" },
		"chart-4": { zh: "图表序列 4 · 明黄", en: "Series 4 · Yellow" },
		"chart-5": { zh: "图表序列 5 · 靛紫", en: "Series 5 · Indigo" },
	};

	const COLOR_GROUPS = [
		{
			key: "surface",
			zh: "页面与表面",
			en: "Surfaces",
			tokens: ["background", "foreground", "card", "card-foreground", "popover", "popover-foreground"],
		},
		{
			key: "brand",
			zh: "主色与中性层级",
			en: "Primary & Neutral Hierarchy",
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
			zh: "语义状态反馈",
			en: "Semantic Feedback",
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
			zh: "Linear 标签与状态色板",
			en: "Linear Spectrum & Labels",
			tokens: ["blue", "teal", "green", "yellow", "orange", "red", "indigo", "pink", "slate"],
		},
		{
			key: "stroke",
			zh: "边框与焦点",
			en: "Borders & Focus",
			tokens: ["border", "input", "ring"],
		},
		{
			key: "sidebar",
			zh: "侧边栏与五序列图表",
			en: "Sidebar & Charts",
			tokens: [
				"sidebar",
				"sidebar-primary",
				"sidebar-accent",
				"chart-1",
				"chart-2",
				"chart-3",
				"chart-4",
				"chart-5",
			],
		},
	] as const;

	function swatchHex(token: string): string {
		const raw = activeVars[token] ?? lightVars[token] ?? darkVars[token];
		if (!raw) return "";
		return oklchToHex(raw)?.toUpperCase() ?? raw;
	}

	const TYPE_STEPS = [
		{ key: "text-xl", cls: "text-xl", px: "20 px", zh: "页面副标题与大模块标题", en: "Subheadings & major titles" },
		{ key: "text-lg", cls: "text-lg", px: "18 px", zh: "区块标题", en: "Section headings" },
		{ key: "text-base", cls: "text-base", px: "16 px", zh: "卡片标题与强调正文", en: "Card titles & emphasized body" },
		{ key: "text-sm", cls: "text-sm", px: "14 px", zh: "默认正文与表单控件", en: "Default body & form controls" },
		{ key: "text-xs", cls: "text-xs", px: "12 px", zh: "辅助说明、标签与徽标", en: "Captions, labels & badges" },
	] as const;

	const RADIUS_STEPS = [
		{ name: "rounded-sm", expr: "0.6 × 基数", cls: "rounded-sm", usageZh: "键帽、微标签", usageEn: "Keycaps & tiny badges" },
		{ name: "rounded-md", expr: "0.8 × 基数", cls: "rounded-md", usageZh: "输入框、常规控件", usageEn: "Inputs & standard controls" },
		{ name: "rounded-lg", expr: "1.0 × 基数", cls: "rounded-lg", usageZh: "卡片、设置面板", usageEn: "Cards & panels" },
		{ name: "rounded-xl", expr: "1.4 × 基数", cls: "rounded-xl", usageZh: "弹窗、浮层菜单", usageEn: "Dialogs & menus" },
		{ name: "rounded-full", expr: "9999px", cls: "rounded-full", usageZh: "文字按钮、状态胶囊", usageEn: "Text buttons & pills" },
	] as const;

	const HEIGHT_ROWS = [
		{ size: "xs" as const, px: "24 px", usageZh: "紧凑工具栏、表格行内操作", usageEn: "Compact toolbars & inline actions" },
		{ size: "sm" as const, px: "28 px", usageZh: "页头次级操作、导航胶囊", usageEn: "Header actions & compact pills" },
		{ size: "default" as const, px: "32 px", usageZh: "标准按钮与单行输入框", usageEn: "Standard buttons & single-line inputs" },
		{ size: "lg" as const, px: "36 px", usageZh: "主操作按钮与搜索入口", usageEn: "Primary CTAs & search inputs" },
	] as const;

	const globalRuleLines = $derived(
		GLOBAL_RULES.split("\n")
			.map((line) => line.replace(/^- /, "").trim())
			.filter(Boolean)
	);

	let focusSwitch = $state(true);
	let motionPlayed = $state(false);

	async function copyToken(value: string) {
		const res = await copyText(value);
		if (res === "success") {
			toast.success(zh ? `已复制 ${value}` : `Copied ${value}`);
		} else {
			toast.error(zh ? "复制失败" : "Copy failed");
		}
	}

	async function copyAiRules() {
		const content = [
			"# Valar Svelte 全局设计规范",
			"",
			"## 语义 Token 约定",
			`- 颜色变量：${COLOR_TOKENS.map((t) => `--${t}`).join("、")}`,
			`- 基础圆角：--radius (${lightVars.radius ?? "0.625rem"})`,
			`- 字号阶梯：${Object.entries(TYPE_SCALE_DEFAULTS)
				.map(([k, v]) => `${k}=${themeVars[k] ?? v}`)
				.join("、")}`,
			`- 动效档位：${DURATION_TOKENS.map((k) => `${k}=${lightVars[k] ?? VALAR_TOKEN_DEFAULTS[k]}`).join("、")}`,
			`- 缓动曲线：${EASE_TOKENS.map((k) => `${k}=${lightVars[k] ?? VALAR_TOKEN_DEFAULTS[k]}`).join("、")}`,
			"",
			"## 全局设计准则",
			GLOBAL_RULES,
		].join("\n");
		const res = await copyText(content);
		if (res === "success") {
			toast.success(zh ? "已复制全局 AI 设计规范" : "Copied global AI guidelines");
		} else {
			toast.error(zh ? "复制失败" : "Copy failed");
		}
	}
</script>

{#if section === "colors"}
	<div class="flex flex-col gap-8">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<p class="text-sm text-muted-foreground">
				{zh
					? "所有组件统一读取语义色彩变量，随浅深色主题自动切换；点击任意色卡可复制变量名。"
					: "All components read semantic color tokens that adapt to light and dark modes. Click any swatch to copy its variable."}
			</p>
			<Button href={localizeHref("/themes/palette", locale)} variant="outline" size="sm" class="shrink-0">
				{zh ? "Linear 完整色板对照表" : "Full Linear palette"}
				<ArrowRightIcon class="size-3.5" aria-hidden="true" />
			</Button>
		</div>

		{#each COLOR_GROUPS as group (group.key)}
			<section class="flex flex-col gap-3">
				<h2 class="text-sm font-semibold text-foreground">
					{zh ? group.zh : group.en}
				</h2>
				<div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
					{#each group.tokens as token (token)}
						{@const role = COLOR_ROLES[token]}
						<button
							type="button"
							onclick={() => copyToken(`var(--${token})`)}
							class="group flex items-center gap-3 rounded-xl border-[0.5px] border-border bg-card p-3 text-left transition-colors hover:border-foreground/20 hover:bg-accent/40 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
						>
							<span
								aria-hidden="true"
								class="size-8 shrink-0 rounded-lg border-[0.5px] border-black/10 dark:border-white/15"
								style:background-color={`var(--${token})`}
							></span>
							<span class="min-w-0 flex-1">
								<span class="block truncate text-sm font-medium text-foreground">
									{role ? (zh ? role.zh : role.en) : token}
								</span>
								<span class="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
									<span class="truncate">--{token}</span>
									<span aria-hidden="true">·</span>
									<span class="shrink-0 tabular-nums">{swatchHex(token)}</span>
								</span>
							</span>
						</button>
					{/each}
				</div>
			</section>
		{/each}
	</div>
{:else if section === "sizing"}
	<div class="flex flex-col gap-10">
		<section class="flex flex-col gap-4">
			<div>
				<h2 class="text-base font-semibold text-foreground">{zh ? "排版与字号阶梯" : "Typography scale"}</h2>
				<p class="mt-1 text-sm text-muted-foreground">
					{zh
						? "优先使用 Inter Variable 与 Geist Mono Variable；数据列表统一等宽数字对齐，确保信息扫描平稳。"
						: "Inter Variable and Geist Mono Variable with tabular numerals across data-dense surfaces."}
				</p>
			</div>
			<div class="divide-y divide-border overflow-hidden rounded-xl border-[0.5px] border-border bg-card">
				{#each TYPE_STEPS as step (step.key)}
					<div class="flex flex-wrap items-baseline justify-between gap-4 px-5 py-3.5">
						<div class="min-w-0 flex-1">
							<p class="{step.cls} truncate font-medium text-foreground">
								{zh ? step.zh : step.en}
							</p>
							<p class="mt-0.5 font-mono text-xs text-muted-foreground">
								.{step.cls} · {themeVars[step.key] ?? TYPE_SCALE_DEFAULTS[step.key]} ({step.px})
							</p>
						</div>
						<span class="font-mono text-xs text-muted-foreground tabular-nums">12,480.00</span>
					</div>
				{/each}
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<div>
				<h2 class="text-base font-semibold text-foreground">{zh ? "圆角派生体系" : "Radius scale"}</h2>
				<p class="mt-1 text-sm text-muted-foreground">
					{zh
						? "所有容器圆角均基于全局基础圆角按比例派生，按钮与被动标签使用胶囊形态。"
						: "Container radii derive proportionally from the global base radius; action buttons and tags stay pill-shaped."}
				</p>
			</div>
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
				{#each RADIUS_STEPS as item (item.name)}
					<div class="flex flex-col gap-3 rounded-xl border-[0.5px] border-border bg-card p-4">
						<div
							class="h-11 w-full border-[0.5px] border-border bg-muted/60 {item.cls}"
							aria-hidden="true"
						></div>
						<div>
							<p class="font-mono text-xs font-medium text-foreground">{item.name}</p>
							<p class="mt-0.5 text-xs text-muted-foreground">{zh ? item.usageZh : item.usageEn}</p>
							<p class="mt-1 font-mono text-[11px] text-muted-foreground/80">{item.expr}</p>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<div>
				<h2 class="text-base font-semibold text-foreground">{zh ? "标准控件高度档位" : "Control height tiers"}</h2>
				<p class="mt-1 text-sm text-muted-foreground">
					{zh
						? "按钮、输入框、下拉选择器共享同一套 24 / 28 / 32 / 36 px 高度阶梯，并排组合天然对齐。"
						: "Buttons, inputs, and selects share 24 / 28 / 32 / 36 px height tiers for clean inline alignment."}
				</p>
			</div>
			<div class="divide-y divide-border overflow-hidden rounded-xl border-[0.5px] border-border bg-card">
				{#each HEIGHT_ROWS as row (row.size)}
					<div class="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
						<div class="flex items-center gap-3">
							<Badge variant="secondary" class="w-16 justify-center font-mono text-xs">{row.size}</Badge>
							<span class="w-12 font-mono text-xs text-muted-foreground tabular-nums">{row.px}</span>
							<span class="text-sm text-foreground">{zh ? row.usageZh : row.usageEn}</span>
						</div>
						<Button size={row.size} variant="outline">{zh ? "示例按钮" : "Sample"}</Button>
					</div>
				{/each}
			</div>
		</section>
	</div>
{:else if section === "motion"}
	<div class="flex flex-col gap-10">
		<section class="flex flex-col gap-4">
			<div>
				<h2 class="text-base font-semibold text-foreground">{zh ? "内侧焦点规范" : "Inset focus rules"}</h2>
				<p class="mt-1 text-sm text-muted-foreground">
					{zh
						? "全库禁止在组件边界外绘制扩散聚焦环；焦点通过边框变色或内描边清晰表达。可按 Tab 键在下方实测。"
						: "Focus indicators stay strictly inside component bounds using border highlights or inset outlines. Press Tab below to test."}
				</p>
			</div>
			<div class="flex flex-wrap items-center gap-4 rounded-xl border-[0.5px] border-border bg-card p-6">
				<Input
					class="max-w-56"
					placeholder={zh ? "聚焦查看内侧边框高亮" : "Focus for inset border highlight"}
					aria-label={zh ? "焦点示例输入框" : "Focus sample input"}
				/>
				<Button size="sm">{zh ? "主操作内描边" : "Primary inset focus"}</Button>
				<Button size="sm" variant="outline">{zh ? "次操作内描边" : "Outline inset focus"}</Button>
				<Switch
					bind:checked={focusSwitch}
					aria-label={zh ? "焦点示例开关" : "Focus sample switch"}
				/>
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<div class="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 class="text-base font-semibold text-foreground">{zh ? "全局动效档位与曲线" : "Motion tiers & easing"}</h2>
					<p class="mt-1 text-sm text-muted-foreground">
						{zh
							? "显式选用动效档位的浮层与面板共享三档时长与进入/退出曲线，并自动尊重系统“减少动态效果”设置。"
							: "Motion tiers share fast, normal, and slow durations with enter/exit easing while respecting reduced-motion preferences."}
					</p>
				</div>
				<Button
					size="sm"
					variant="outline"
					aria-pressed={motionPlayed}
					onclick={() => (motionPlayed = !motionPlayed)}
				>
					{#if motionPlayed}
						<RotateCcwIcon class="size-3.5" aria-hidden="true" />
						{zh ? "收回（退出曲线）" : "Reset (exit)"}
					{:else}
						<PlayIcon class="size-3.5" aria-hidden="true" />
						{zh ? "播放（进入曲线）" : "Play (enter)"}
					{/if}
				</Button>
			</div>

			<div class="flex flex-col gap-3 rounded-xl border-[0.5px] border-border bg-card p-5">
				{#each [
					{ label: zh ? "快 · 提示与菜单" : "Fast · Menus", token: "fast", cls: "duration-fast", ms: lightVars["motion-duration-fast"] ?? VALAR_TOKEN_DEFAULTS["motion-duration-fast"] },
					{ label: zh ? "中 · 面板与展开" : "Normal · Panels", token: "normal", cls: "duration-normal", ms: lightVars["motion-duration-normal"] ?? VALAR_TOKEN_DEFAULTS["motion-duration-normal"] },
					{ label: zh ? "慢 · 大范围位移" : "Slow · Large motion", token: "slow", cls: "duration-slow", ms: lightVars["motion-duration-slow"] ?? VALAR_TOKEN_DEFAULTS["motion-duration-slow"] },
				] as row (row.token)}
					<div class="flex items-center gap-4 text-xs">
						<div class="w-36 shrink-0">
							<span class="font-medium text-foreground">{row.label}</span>
							<span class="ml-1.5 font-mono text-muted-foreground tabular-nums">{row.ms}</span>
						</div>
						<div class="relative h-7 flex-1 overflow-hidden rounded-lg border-[0.5px] border-border bg-muted/60">
							<div
								class={[
									"absolute top-1/2 h-5 w-10 -translate-y-1/2 rounded-md bg-primary transition-[left]",
									row.cls,
									motionPlayed ? "left-[calc(100%-2.75rem)] ease-enter" : "left-1 ease-exit",
								]}
							></div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	</div>
{:else}
	<div class="flex flex-col gap-6">
		<div
			class="flex flex-wrap items-center justify-between gap-3 rounded-xl border-[0.5px] border-border bg-muted/40 px-4 py-3"
		>
			<p class="text-xs text-muted-foreground sm:text-sm">
				{zh
					? "以下全局设计总则与语义 Token 约定可直接复制，供 AI 助手在搭建界面时严格遵循。"
					: "Copy these global design rules and semantic token conventions for AI assistants."}
			</p>
			<Button variant="outline" size="sm" class="shrink-0" onclick={copyAiRules}>
				<CopyIcon class="size-3.5" aria-hidden="true" />
				{zh ? "复制全局 AI 设计规范" : "Copy AI Guidelines"}
			</Button>
		</div>

		<ol class="divide-y divide-border overflow-hidden rounded-xl border-[0.5px] border-border bg-card">
			{#each globalRuleLines as line, index (index)}
				<li class="flex items-start gap-3.5 px-5 py-4 text-sm leading-relaxed">
					<Badge variant="secondary" class="mt-0.5 shrink-0 font-mono text-xs tabular-nums">
						{index + 1}
					</Badge>
					<span class="text-foreground">{line}</span>
				</li>
			{/each}
		</ol>
	</div>
{/if}
