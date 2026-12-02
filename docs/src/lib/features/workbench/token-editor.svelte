<!--
	Global token editor for `/themes`. Edits one base theme's colors (light and dark separately),
	`--radius` and the type scale, previews them live inside `.valar-token-preview`, and in dev
	writes the differences from upstream to `styles/valar/tokens.json`. Component pages only link
	here; they never edit global tokens.
-->
<script lang="ts">
	import { numberControlLabels, wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { getLocale } from "$lib/i18n/index.js";
	import { mode, setMode } from "mode-watcher";
	import { onMount, untrack, type Snippet } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { BASE_THEMES, DEFAULT_BASE_THEMES } from "$lib/registry/themes.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { ColorPicker } from "$lib/registry/ui/color-picker/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import { SliderField } from "$lib/registry/ui/slider-field/index.js";
	import {
		BASE_THEME_NAMES,
		COLOR_TOKENS,
		DURATION_TOKENS,
		EASE_TOKENS,
		TOKEN_OVERRIDE_PATH,
		TYPE_SCALE_DEFAULTS,
		TYPE_TOKENS,
		diffTokens,
		globalTokenBridgeCss,
		hexToOklch,
		oklchToHex,
		parseOklch,
		type ColorToken,
	} from "./token-overrides.js";

	let { children }: { children: Snippet } = $props();

	const canWrite = import.meta.env.DEV;
	const FLASH_KEY = "valar.token-writeback.flash";
	type Base = (typeof BASE_THEME_NAMES)[number];
	type Draft = {
		light: Record<string, string>;
		dark: Record<string, string>;
		theme: Record<string, string>;
	};

	const GROUPS = $derived<{ label: string; tokens: ColorToken[] }[]>([
		{
			label: wb("页面与表面", "Page and surfaces"),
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
			label: wb("主次与强调", "Primary, secondary, and accent"),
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
			label: wb("语义状态反馈", "Semantic feedback"),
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
			label: wb("Linear 标签与状态色板", "Linear labels and status palette"),
			tokens: ["blue", "teal", "green", "yellow", "orange", "red", "indigo", "pink", "slate"],
		},
		{ label: wb("边框与焦点", "Borders and focus"), tokens: ["border", "input", "ring"] },
		{
			label: wb("图表", "Charts"),
			tokens: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"],
		},
		{
			label: wb("侧边栏", "Sidebar"),
			tokens: [
				"sidebar",
				"sidebar-foreground",
				"sidebar-primary",
				"sidebar-primary-foreground",
				"sidebar-accent",
				"sidebar-accent-foreground",
				"sidebar-border",
				"sidebar-ring",
			],
		},
	]);
	const TYPE_LABELS = $derived<Record<string, string>>({
		"text-xs": wb("极小字 text-xs", "Extra small text text-xs"),
		"text-sm": wb("小字 text-sm", "Small text text-sm"),
		"text-base": wb("正文 text-base", "Body text text-base"),
		"text-lg": wb("大字 text-lg", "Large text text-lg"),
		"text-xl": wb("标题 text-xl", "Heading text-xl"),
	});
	const DURATION_LABELS = $derived<Record<string, string>>({
		"motion-duration-fast": wb("快：提示、菜单、弹窗", "Fast: tooltips, menus, dialogs"),
		"motion-duration-normal": wb("中：侧边面板、展开", "Normal: side panels and expansion"),
		"motion-duration-slow": wb("慢：大范围位移", "Slow: large movements"),
		"motion-duration-interaction": wb("交互反馈：悬停、按下", "Interaction: hover and press"),
	});
	const EASE_LABELS = $derived<Record<string, string>>({
		"motion-ease-enter": wb("进入曲线", "Enter curve"),
		"motion-ease-exit": wb("退出曲线", "Exit curve"),
		"motion-ease-standard": wb("标准曲线（含交互反馈）", "Standard curve (including interactions)"),
	});
	const EASE_PRESETS = $derived<[string, string][]>([
		[
			"cubic-bezier(0.22, 1, 0.36, 1)",
			wb("快出慢停（默认进入）", "Fast start, slow finish (default enter)"),
		],
		["cubic-bezier(0.16, 1, 0.3, 1)", wb("更柔和的快出慢停", "Gentler ease-out")],
		["cubic-bezier(0.34, 1.56, 0.64, 1)", wb("轻微回弹", "Subtle overshoot")],
		[
			"cubic-bezier(0.7, 0, 0.84, 0)",
			wb("慢起快走（默认退出）", "Slow start, fast finish (default exit)"),
		],
		["cubic-bezier(0.4, 0, 1, 1)", wb("加速离开", "Accelerating exit")],
		["cubic-bezier(0.4, 0, 0.2, 1)", wb("标准（默认）", "Standard (default)")],
		["linear", wb("匀速", "Linear")],
	]);
	const COLOR_SET = new Set<string>(COLOR_TOKENS);
	// Motion, border width and radius live in `light` but apply to both schemes.
	const sectionLabel = (section: "light" | "dark" | "theme", token: string) =>
		section === "theme"
			? wb("字号", "Type size")
			: section === "dark"
				? wb("深色", "Dark")
				: COLOR_SET.has(token)
					? wb("浅色", "Light")
					: wb("通用", "Shared");
	const toMs = (value: string | undefined) => Number.parseInt(value ?? "0");
	const MOTION_ROWS = $derived([
		[wb("快", "Fast"), "duration-fast"],
		[wb("中", "Normal"), "duration-normal"],
		[wb("慢", "Slow"), "duration-slow"],
	] as const);
	let played = $state(false);

	const read = (list: readonly { name: string; cssVars?: unknown }[], base: Base): Draft => {
		const vars = list.find((theme) => theme.name === base)?.cssVars as Partial<Draft> | undefined;
		return {
			light: { ...vars?.light },
			dark: { ...vars?.dark },
			theme: { ...TYPE_SCALE_DEFAULTS, ...vars?.theme },
		};
	};

	let base = $state<Base>("neutral");
	let scheme = $state<"light" | "dark">("light");
	// Upstream values plus Valar's motion and border defaults; `tokens.json` stores differences.
	const upstream = $derived(read(DEFAULT_BASE_THEMES, base));
	// What the library currently ships: upstream plus `tokens.json`.
	const saved = $derived(read(BASE_THEMES, base));
	let draft = $state<Draft>(untrack(() => read(BASE_THEMES, "neutral")));
	let confirming = $state(false);
	let writing = $state(false);
	let message = $state("");

	const sections = ["light", "dark", "theme"] as const;
	const changes = $derived(
		sections.flatMap((section) =>
			diffTokens(saved[section], draft[section]).map((change) => ({ section, ...change })),
		),
	);
	const fromUpstream = $derived(
		sections.reduce(
			(count, section) => count + diffTokens(upstream[section], draft[section]).length,
			0,
		),
	);

	function selectBase(next: Base) {
		if (
			changes.length &&
			!confirm(
				wb(
					"切换基础主题会丢弃尚未写回的修改，继续吗？",
					"Changing the base theme discards changes not yet written to the library. Continue?",
				),
			)
		)
			return;
		base = next;
		draft = read(BASE_THEMES, next);
	}

	function selectScheme(next: "light" | "dark") {
		scheme = next;
		// Preview follows the scheme being edited so every change is visible.
		setMode(next);
	}

	onMount(() => {
		scheme = mode.current === "dark" ? "dark" : "light";
		message = sessionStorage.getItem(FLASH_KEY) ?? "";
		sessionStorage.removeItem(FLASH_KEY);
	});

	function setColor(token: ColorToken, hex: string) {
		const alpha = parseOklch(draft[scheme][token] ?? "")?.alpha;
		draft[scheme][token] = hexToOklch(hex, alpha);
	}

	const toPx = (value: string | undefined) => Math.round(Number.parseFloat(value ?? "0") * 16);
	const toRem = (px: number) => `${Number((px / 16).toFixed(4))}rem`;

	const declarations = (vars: Record<string, string>) =>
		Object.entries(vars)
			.map(([key, value]) => `--${key}: ${value};`)
			.join(" ");
	// Doubled class beats `.theme-container` rules from the theme picker on other pages.
	const css = $derived(
		`.valar-token-preview.valar-token-preview { ${declarations(draft.light)} ${declarations(draft.theme)} }\n` +
			`.dark .valar-token-preview.valar-token-preview { ${declarations(draft.dark)} }`,
	);

	/** Only values that differ from upstream go into `tokens.json`. */
	function overridePayload() {
		const pick = (section: (typeof sections)[number]) =>
			Object.fromEntries(
				diffTokens(upstream[section], draft[section]).map(({ token, to }) => [token, to]),
			);
		return { light: pick("light"), dark: pick("dark"), theme: pick("theme") };
	}

	const globalDraftCss = $derived(
		base === "neutral"
			? globalTokenBridgeCss(
					{
						light: Object.fromEntries(
							diffTokens(saved.light, draft.light).map(({ token, to }) => [token, to]),
						),
						dark: Object.fromEntries(
							diffTokens(saved.dark, draft.dark).map(({ token, to }) => [token, to]),
						),
						theme: Object.fromEntries(
							diffTokens(saved.theme, draft.theme).map(({ token, to }) => [token, to]),
						),
					},
					":root",
					".dark",
				)
			: "",
	);

	function cssCode() {
		const block = (selector: string, vars: Record<string, string>) =>
			`${selector} {\n${Object.entries(vars)
				.map(([key, value]) => `\t--${key}: ${value};`)
				.join("\n")}\n}`;
		return [
			block(":root", draft.light),
			block(".dark", draft.dark),
			block("@theme inline", draft.theme),
		].join("\n\n");
	}

	async function copyCss() {
		try {
			await navigator.clipboard.writeText(cssCode());
			message = wb("已复制当前草稿的 CSS 变量。", "Draft CSS variables copied.");
		} catch {
			message = wb(
				"复制失败：浏览器未允许访问剪贴板。",
				"Copy failed. The browser did not allow clipboard access.",
			);
		}
	}

	async function writeBack() {
		writing = true;
		message = wb(
			"正在写回并重建 registry，约需 10 秒…",
			"Writing changes and rebuilding the registry. This takes about 10 seconds…",
		);
		try {
			const response = await fetch("/__valar/token-overrides", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({ base, override: overridePayload() }),
			});
			const body = await response.json().catch(() => ({}));
			if (!response.ok) throw new Error(body.error ?? `HTTP ${response.status}`);
			sessionStorage.setItem(
				FLASH_KEY,
				workbenchChinese()
					? `已写回 ${body.file}，${base} 主题的全局 token 已更新，registry 已重建。改动尚未提交到 Git。`
					: `Updated ${body.file} and the global tokens for the ${base} theme. The registry was rebuilt. Changes are not committed to Git.`,
			);
			location.reload();
		} catch (error) {
			message = workbenchChinese()
				? `写回失败：${error instanceof Error ? error.message : "未知错误"}。草稿仍保留。`
				: `Could not write changes: ${error instanceof Error ? error.message : "Unknown error"}. Your draft is still here.`;
			writing = false;
		}
	}
</script>

<svelte:head>
	<!-- Values come from the color picker / sliders after validation into oklch()/rem strings. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<style>${css}${globalDraftCss ? `\n${globalDraftCss}` : ""}</style>`}
</svelte:head>

<div class="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
	<aside
		aria-label={wb("全局 token", "Global tokens")}
		class="flex flex-col gap-5 rounded-xl border bg-background p-4 lg:sticky lg:top-20 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto"
	>
		<div class="grid gap-3">
			<label class="grid gap-1.5 text-sm font-medium"
				>{wb("基础主题", "Base theme")}
				<NativeSelect
					value={base}
					onchange={(event) => selectBase(event.currentTarget.value as Base)}
				>
					{#each BASE_THEME_NAMES as name (name)}
						<NativeSelectOption value={name}>{name}</NativeSelectOption>
					{/each}
				</NativeSelect>
			</label>
			<p class="text-xs text-muted-foreground">
				{wb(
					"这里的修改会影响所有组件。已修改",
					"These changes affect every component. Changes in this draft:",
				)}
				{changes.length}
				{wb("项；与默认值相比共", "; values that differ from defaults:")}
				{fromUpstream}
				{wb("项不同。", ".")}
			</p>
		</div>

		<section class="grid gap-3" aria-labelledby="token-radius">
			<h2 id="token-radius" class="text-sm font-semibold">
				{wb("圆角与字号", "Radius and type scale")}
			</h2>
			<SliderField
				label={wb("基础圆角 --radius", "Base radius --radius")}
				{...numberControlLabels(wb("基础圆角 --radius", "Base radius --radius"))}
				unit="px"
				min={0}
				max={32}
				value={toPx(draft.light.radius)}
				onValueChange={(px) => (draft.light.radius = toRem(px))}
			/>
			{#each TYPE_TOKENS as token (token)}
				<SliderField
					label={TYPE_LABELS[token] ?? token}
					{...numberControlLabels(TYPE_LABELS[token] ?? token)}
					unit="px"
					min={8}
					max={32}
					value={toPx(draft.theme[token])}
					onValueChange={(px) => (draft.theme[token] = toRem(px))}
				/>
			{/each}
		</section>

		<section class="grid gap-3" aria-labelledby="token-motion">
			<h2 id="token-motion" class="text-sm font-semibold">
				{wb("动效与边框", "Motion and borders")}
			</h2>
			<p class="text-xs text-muted-foreground">
				{wb(
					"显式使用动效档位或 token 的位置会读取这些值。组件的默认动效和边框继续使用原有样式。",
					"Elements that explicitly use motion tiers or tokens read these values. Default animations and borders keep their existing styles.",
				)}
			</p>
			{#each DURATION_TOKENS as token (token)}
				<SliderField
					label={DURATION_LABELS[token] ?? token}
					{...numberControlLabels(DURATION_LABELS[token] ?? token)}
					unit="ms"
					min={0}
					max={1000}
					step={10}
					value={toMs(draft.light[token])}
					onValueChange={(value) => (draft.light[token] = `${value}ms`)}
				/>
			{/each}
			{#each EASE_TOKENS as token (token)}
				{@const value = draft.light[token] ?? ""}
				<label class="grid gap-1.5 text-sm font-medium"
					>{EASE_LABELS[token] ?? token}
					<NativeSelect
						{value}
						onchange={(event) => (draft.light[token] = event.currentTarget.value)}
					>
						{#if !EASE_PRESETS.some(([preset]) => preset === value)}
							<NativeSelectOption {value}>{value}</NativeSelectOption>
						{/if}
						{#each EASE_PRESETS as [preset, label] (preset)}
							<NativeSelectOption value={preset}>{label}</NativeSelectOption>
						{/each}
					</NativeSelect>
				</label>
			{/each}
			<SliderField
				label={wb("边框粗细 --border-width", "Border thickness --border-width")}
				{...numberControlLabels(wb("边框粗细 --border-width", "Border thickness --border-width"))}
				unit="px"
				min={0}
				max={4}
				step={0.5}
				value={Number.parseFloat(draft.light["border-width"] ?? "1")}
				onValueChange={(value) => (draft.light["border-width"] = `${value}px`)}
			/>
		</section>

		<section class="grid gap-3" aria-labelledby="token-colors">
			<div class="flex items-center justify-between gap-2">
				<h2 id="token-colors" class="text-sm font-semibold">{wb("颜色", "Colors")}</h2>
				<ToggleGroup.Root
					type="single"
					variant="outline"
					size="sm"
					value={scheme}
					onValueChange={(value) => value && selectScheme(value as "light" | "dark")}
					aria-label={wb("编辑的配色", "Color scheme to edit")}
				>
					<ToggleGroup.Item value="light">{wb("浅色", "Light")}</ToggleGroup.Item>
					<ToggleGroup.Item value="dark">{wb("深色", "Dark")}</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>
			{#each GROUPS as group (group.label)}
				<fieldset class="grid gap-2">
					<legend class="mb-1 text-xs text-muted-foreground">{group.label}</legend>
					<div class="grid grid-cols-2 gap-2">
						{#each group.tokens as token (token)}
							{@const value = draft[scheme][token] ?? ""}
							{@const alpha = parseOklch(value)?.alpha}
							<ColorPicker
								class="min-w-0 [&>span]:truncate [&>span]:text-xs"
								locale={getLocale()}
								label={alpha
									? workbenchChinese()
										? `${token}（透明 ${alpha}）`
										: `${token} (opacity ${alpha})`
									: token}
								value={oklchToHex(value) ?? "#000000"}
								alpha={false}
								onValueChange={(hex) => setColor(token, hex)}
							/>
						{/each}
					</div>
				</fieldset>
			{/each}
		</section>

		<div
			class="sticky bottom-0 -mx-4 -mb-4 grid gap-2 border-t-[0.5px] border-border bg-background p-4"
		>
			<div class="flex flex-wrap gap-2">
				{#if canWrite}
					<Button size="sm" disabled={!changes.length} onclick={() => (confirming = true)}
						>{wb("写回组件库", "Write to library")}</Button
					>
				{/if}
				<Button size="sm" variant="outline" onclick={copyCss}>{wb("复制 CSS", "Copy CSS")}</Button>
				<Button
					size="sm"
					variant="ghost"
					disabled={!changes.length}
					onclick={() => (draft = read(BASE_THEMES, base))}>{wb("撤销修改", "Undo changes")}</Button
				>
				<Button
					size="sm"
					variant="ghost"
					disabled={!fromUpstream}
					onclick={() => (draft = read(DEFAULT_BASE_THEMES, base))}
					>{wb("恢复默认", "Restore defaults")}</Button
				>
			</div>
			{#if !canWrite}
				<p class="text-xs text-muted-foreground">
					{wb(
						"写回仅在本地开发服务器中可用。",
						"Writing changes is available only on the local development server.",
					)}
				</p>
			{/if}
			<p role="status" class="text-xs text-muted-foreground empty:hidden">{message}</p>
		</div>
	</aside>

	<div class="valar-token-preview flex min-w-0 flex-col gap-4 theme-container">
		<section
			aria-labelledby="motion-preview"
			class="grid gap-3 rounded-xl border bg-card p-4 text-card-foreground"
		>
			<div class="flex items-center justify-between gap-2">
				<h2 id="motion-preview" class="text-sm font-medium">{wb("动效预览", "Motion preview")}</h2>
				<Button size="sm" variant="outline" aria-pressed={played} onclick={() => (played = !played)}
					>{played
						? wb("收回（退出曲线）", "Reverse (exit curve)")
						: wb("播放（进入曲线）", "Play (enter curve)")}</Button
				>
			</div>
			{#each MOTION_ROWS as [label, duration] (label)}
				<div class="flex items-center gap-3 text-xs">
					<span class="w-6 text-muted-foreground">{label}</span>
					<div class="relative h-6 flex-1 rounded-md border bg-muted">
						<div
							data-slot="motion-preview-dot"
							class={[
								"absolute top-1/2 size-4 -translate-y-1/2 rounded-sm bg-primary transition-[left]",
								duration,
								played ? "left-[calc(100%-1.25rem)] ease-enter" : "left-1 ease-exit",
							]}
						></div>
					</div>
				</div>
			{/each}
		</section>
		{@render children()}
	</div>
</div>

<AlertDialog.Root bind:open={confirming}>
	<AlertDialog.Content class="sm:max-w-lg">
		<AlertDialog.Header>
			<AlertDialog.Title>{wb("写回全局 token", "Write global tokens")}</AlertDialog.Title>
			<AlertDialog.Description>
				{wb("将写入", "This will update")} <code>docs/{TOKEN_OVERRIDE_PATH}</code>
				{wb(
					"并重建 registry。这会影响所有组件；以后用",
					"and rebuild the registry. This affects every component. Projects initialized with the",
				)} <code>{base}</code>
				{wb("主题初始化的项目都会使用以下值：", "theme will use these values:")}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<ul class="grid max-h-64 gap-1 overflow-y-auto text-xs">
			{#each changes as change (change.section + change.token)}
				<li class="flex flex-wrap items-center gap-1.5">
					<Badge variant="secondary">{sectionLabel(change.section, change.token)}</Badge>
					<code>{change.token}</code>
					<span class="text-muted-foreground"
						>{change.from || wb("（无）", "(none)")} → {change.to}</span
					>
				</li>
			{/each}
		</ul>
		<AlertDialog.Footer>
			<AlertDialog.Cancel disabled={writing}>{wb("返回修改", "Back to editing")}</AlertDialog.Cancel
			>
			<AlertDialog.Action onclick={writeBack} disabled={writing}
				>{writing ? wb("写回中…", "Writing…") : wb("确认写回", "Confirm write")}</AlertDialog.Action
			>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
