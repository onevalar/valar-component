<!--
	Full-screen Global Style Tuner for `/themes`. Edits shared colors (light & dark), `--radius`,
	border width, type scale, and motion tokens using the unified DialKit inspector + localized
	Linear workspace preview canvas, and in dev writes differences to `styles/valar/tokens.json`.
-->
<script lang="ts">
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import RotateCcwIcon from "@lucide/svelte/icons/rotate-ccw";
	import SlidersHorizontalIcon from "@lucide/svelte/icons/sliders-horizontal";
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { getLocale } from "$lib/i18n/index.js";
	import { onMount, tick, untrack, type Component } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { BASE_THEMES, DEFAULT_BASE_THEMES } from "$lib/registry/themes.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { NativeSelect, NativeSelectOption } from "$lib/registry/ui/native-select/index.js";
	import GlobalTokenPreview from "./global-token-preview.svelte";
	import type { TokenDraft } from "./token-dials.svelte";
	import {
		BASE_THEME_NAMES,
		COLOR_TOKENS,
		DURATION_TOKENS,
		EASE_TOKENS,
		TOKEN_OVERRIDE_PATH,
		TYPE_SCALE_DEFAULTS,
		diffTokens,
		globalTokenBridgeCss,
		hexToOklch,
		parseOklch,
		type ColorToken,
		type TypeToken,
	} from "./token-overrides.js";

	let {
		open = $bindable(false),
		openButton = null,
		onClose,
	}: {
		open?: boolean;
		openButton?: HTMLElement | null;
		onClose?: () => void;
	} = $props();

	const canWrite = import.meta.env.DEV;
	const FLASH_KEY = "valar.token-writeback.flash";
	type Base = (typeof BASE_THEME_NAMES)[number];

	const BASE_LABELS: Record<Base, [string, string]> = {
		neutral: ["neutral · 标准中性灰", "neutral · Standard"],
		zinc: ["zinc · 冷调锌灰", "zinc · Cool zinc"],
		stone: ["stone · 暖调石灰", "stone · Warm stone"],
		mauve: ["mauve · 淡紫灰", "mauve · Soft mauve"],
		olive: ["olive · 橄榄灰", "olive · Olive"],
		mist: ["mist · 雾蓝灰", "mist · Mist"],
		taupe: ["taupe · 褐灰", "taupe · Taupe"],
	};

	const COLOR_SET = new Set<string>(COLOR_TOKENS);
	const sectionLabel = (section: "light" | "dark" | "theme", token: string) =>
		section === "theme"
			? wb("字号", "Type size")
			: section === "dark"
				? wb("深色", "Dark")
				: COLOR_SET.has(token)
					? wb("浅色", "Light")
					: wb("通用", "Shared");

	const read = (list: readonly { name: string; cssVars?: unknown }[], baseName: Base): TokenDraft => {
		const vars = list.find((theme) => theme.name === baseName)?.cssVars as
			| Partial<TokenDraft>
			| undefined;
		return {
			light: { ...vars?.light },
			dark: { ...vars?.dark },
			theme: { ...TYPE_SCALE_DEFAULTS, ...vars?.theme },
		};
	};

	let mounted = $state(false);
	let pageDark = $state(false);
	let base = $state<Base>("neutral");
	let scheme = $state<"light" | "dark">("light");
	let dialogEl = $state<HTMLElement | null>(null);
	let presetMenuOpen = $state(false);
	let confirming = $state(false);
	let writing = $state(false);
	let message = $state("");
	let panelKey = $state(0);

	let TokenDialsPanel = $state<
		Component<{
			draft: TokenDraft;
			scheme: "light" | "dark";
			theme: "light" | "dark";
			onRadiusChange: (px: number) => void;
			onBorderWidthChange: (px: number) => void;
			onTypeChange: (token: TypeToken, px: number) => void;
			onDurationChange: (token: (typeof DURATION_TOKENS)[number], ms: number) => void;
			onEaseChange: (token: (typeof EASE_TOKENS)[number], value: string) => void;
			onColorChange: (token: ColorToken, value: string) => void;
		}>
	>();

	const upstream = $derived(read(DEFAULT_BASE_THEMES, base));
	const saved = $derived(read(BASE_THEMES, base));
	let draft = $state<TokenDraft>(untrack(() => read(BASE_THEMES, "neutral")));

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

	onMount(() => {
		mounted = true;
		const syncTheme = () => {
			pageDark = document.documentElement.classList.contains("dark");
		};
		syncTheme();
		scheme = pageDark ? "dark" : "light";
		const observer = new MutationObserver(syncTheme);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
		message = sessionStorage.getItem(FLASH_KEY) ?? "";
		sessionStorage.removeItem(FLASH_KEY);
		return () => observer.disconnect();
	});

	$effect(() => {
		if (!open || !mounted) return;
		scheme = pageDark ? "dark" : "light";
		presetMenuOpen = false;
		if (!TokenDialsPanel) {
			void import("./token-dials.svelte").then((mod) => {
				TokenDialsPanel = mod.default;
			});
		}
	});

	async function close() {
		open = false;
		presetMenuOpen = false;
		confirming = false;
		onClose?.();
		await tick();
		openButton?.focus({ preventScroll: true });
	}

	function selectBase(next: Base) {
		base = next;
		draft = read(BASE_THEMES, next);
		panelKey++;
	}

	function resetToSaved() {
		draft = read(BASE_THEMES, base);
		presetMenuOpen = false;
		panelKey++;
	}

	function resetToDefaults() {
		draft = read(DEFAULT_BASE_THEMES, base);
		presetMenuOpen = false;
		panelKey++;
	}

	const toRem = (px: number) => `${Number((px / 16).toFixed(4))}rem`;

	function setColor(token: ColorToken, raw: string) {
		const trimmed = raw.trim();
		if (trimmed.startsWith("oklch(")) {
			draft[scheme][token] = trimmed;
			return;
		}
		const hex = trimmed.startsWith("#") ? trimmed.slice(0, 7) : trimmed;
		const alpha = parseOklch(draft[scheme][token] ?? "")?.alpha;
		draft[scheme][token] = hexToOklch(hex, alpha);
	}

	const declarations = (vars: Record<string, string>) =>
		Object.entries(vars)
			.map(([key, value]) => `--${key}: ${value};`)
			.join(" ");

	const css = $derived(
		`.valar-token-preview.valar-token-preview { ${declarations(draft.light)} ${declarations(draft.theme)} }\n` +
			`.dark .valar-token-preview.valar-token-preview, .valar-token-preview.valar-token-preview.dark { ${declarations(draft.dark)} }`,
	);

	function overridePayload() {
		const pick = (section: (typeof sections)[number]) =>
			Object.fromEntries(
				diffTokens(upstream[section], draft[section]).map(({ token, to }) => [token, to]),
			);
		return { light: pick("light"), dark: pick("dark"), theme: pick("theme") };
	}

	const globalDraftCss = $derived(
		open && base === "neutral"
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
					".valar-token-preview",
					".valar-token-preview.dark",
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
			presetMenuOpen = false;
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

<Dialog.Root
	bind:open
	onOpenChange={(next) => {
		if (!next) close();
	}}
>
	<Dialog.Content
		bind:ref={dialogEl}
		portalProps={mounted ? { to: "body" } : undefined}
		showCloseButton={false}
		class="flex h-dvh max-h-dvh w-screen max-w-none flex-col gap-0 rounded-none border-0 p-0 ring-0 sm:max-w-none"
		onCloseAutoFocus={(event) => {
			event.preventDefault();
			openButton?.focus({ preventScroll: true });
		}}
	>
		<header
			class="flex flex-wrap items-center gap-x-3 gap-y-2 border-b-[0.5px] border-border bg-background px-3 py-2.5 md:px-4"
		>
			<div class="flex min-w-0 items-center gap-2.5">
				<Button
					variant="ghost"
					size="sm"
					class="gap-1.5 px-2 text-muted-foreground hover:text-foreground"
					aria-label={wb("关闭", "Close")}
					onclick={close}
				>
					<ArrowLeftIcon class="size-3.5" aria-hidden="true" />
					<span aria-hidden="true">{wb("返回", "Back")}</span>
				</Button>
				<span class="h-4 w-[0.5px] shrink-0 bg-border" aria-hidden="true"></span>
				<div class="flex min-w-0 items-center gap-1.5">
					<Dialog.Title class="truncate text-sm font-semibold text-foreground">
						{wb("全局设计规范", "Global design system")}
					</Dialog.Title>
					<Dialog.Description class="sr-only">
						{wb(
							"统一调节影响全站组件的色彩、圆角、字号、边框与动效规范。",
							"Tune shared colors, radius, type scale, borders, and motion across all components.",
						)}
					</Dialog.Description>
					<span class="hidden text-xs text-muted-foreground sm:inline">
						{wb("样式调节", "Style tuner")}
					</span>
				</div>
			</div>

			<div class="order-3 flex w-full flex-wrap items-center gap-2 md:order-2 md:mx-auto md:w-auto">
				<ToggleGroup.Root
					type="single"
					variant="outline"
					size="sm"
					value={scheme}
					onValueChange={(value) => {
						if (value === "light" || value === "dark") scheme = value;
					}}
					aria-label={wb("编辑与预览明暗", "Preview and edit color scheme")}
				>
					<ToggleGroup.Item value="light">{wb("浅色", "Light")}</ToggleGroup.Item>
					<ToggleGroup.Item value="dark">{wb("深色", "Dark")}</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>

			<div class="order-2 ml-auto flex flex-wrap items-center gap-2 md:order-3 md:ml-0">
				<Popover.Root bind:open={presetMenuOpen}>
					<Popover.Trigger>
						{#snippet child({ props })}
							<Button variant="outline" size="sm" {...props}>
								<SlidersHorizontalIcon class="size-3.5" aria-hidden="true" />
								{wb("预设与导出", "Presets & CSS")}
							</Button>
						{/snippet}
					</Popover.Trigger>
					<Popover.Content
						align="end"
						sideOffset={6}
						container={dialogEl}
						class="z-60 w-72 p-3.5"
					>
						<div class="flex flex-col gap-3">
							<label class="grid gap-1.5 text-xs font-medium text-foreground">
								{wb("基础中性色系", "Base neutral palette")}
								<NativeSelect
									size="sm"
									value={base}
									onchange={(event) => selectBase(event.currentTarget.value as Base)}
								>
									{#each BASE_THEME_NAMES as themeName (themeName)}
										<NativeSelectOption value={themeName}>
											{wb(BASE_LABELS[themeName][0], BASE_LABELS[themeName][1])}
										</NativeSelectOption>
									{/each}
								</NativeSelect>
							</label>
							<div class="flex flex-col gap-1 border-t-[0.5px] border-border pt-2.5">
								<Button variant="ghost" size="sm" class="w-full justify-start" onclick={copyCss}>
									<CopyIcon class="size-3.5" aria-hidden="true" />
									{wb("复制 CSS 变量", "Copy CSS variables")}
								</Button>
								<Button
									variant="ghost"
									size="sm"
									class="w-full justify-start"
									disabled={!changes.length}
									onclick={resetToSaved}
								>
									<RotateCcwIcon class="size-3.5" aria-hidden="true" />
									{wb("恢复当前已存值", "Revert unsaved changes")}
								</Button>
								<Button
									variant="ghost"
									size="sm"
									class="w-full justify-start"
									disabled={!fromUpstream}
									onclick={resetToDefaults}
								>
									<RotateCcwIcon class="size-3.5" aria-hidden="true" />
									{wb("恢复出厂默认", "Restore defaults")}
								</Button>
							</div>
						</div>
					</Popover.Content>
				</Popover.Root>

				{#if canWrite}
					<Button size="sm" disabled={!changes.length || writing} onclick={() => (confirming = true)}>
						{wb("写回组件库…", "Write to library…")}
					</Button>
				{/if}
			</div>
		</header>

		<div
			class="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_320px] lg:overflow-hidden"
		>
			<section
				aria-label={wb("预览", "Preview")}
				class="flex min-w-0 flex-col bg-muted/35 p-4 md:p-6 lg:overflow-y-auto dark:bg-muted/15"
			>
				<div
					class={[
						"valar-token-preview theme-container mx-auto w-full max-w-5xl rounded-2xl border-[0.5px] border-border bg-background p-4 text-foreground shadow-2xs md:p-6",
						scheme === "dark" && "dark",
					]}
				>
					<GlobalTokenPreview />
				</div>
			</section>

			<aside
				aria-label={wb("全局 token", "Global tokens")}
				class="flex min-w-0 flex-col gap-4 border-t-[0.5px] border-border bg-background p-4 lg:overflow-y-auto lg:border-t-0 lg:border-l-[0.5px]"
			>
				{#if message}
					<p
						role="status"
						class="rounded-lg border-[0.5px] border-border px-3 py-2 text-xs text-muted-foreground"
					>
						{message}
					</p>
				{/if}
				{#if TokenDialsPanel}
					{#key `${panelKey}:${base}:${scheme}:${getLocale()}`}
						<TokenDialsPanel
							{draft}
							{scheme}
							theme={pageDark ? "dark" : "light"}
							onRadiusChange={(px) => (draft.light.radius = toRem(px))}
							onBorderWidthChange={(px) => (draft.light["border-width"] = `${px}px`)}
							onTypeChange={(token, px) => (draft.theme[token] = toRem(px))}
							onDurationChange={(token, ms) => (draft.light[token] = `${ms}ms`)}
							onEaseChange={(token, value) => (draft.light[token] = value)}
							onColorChange={setColor}
						/>
					{/key}
				{/if}
				{#if !canWrite}
					<p class="mt-auto border-t-[0.5px] border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
						{wb(
							"写回只在本地开发站（pnpm dev）提供；当前站点可预览并复制 CSS 变量。",
							"Writing changes requires the local development server (pnpm dev). Here you can preview and copy CSS variables.",
						)}
					</p>
				{/if}
			</aside>
		</div>
	</Dialog.Content>
</Dialog.Root>

<AlertDialog.Root bind:open={confirming}>
	<AlertDialog.Content portalProps={mounted ? { to: "body" } : undefined} class="sm:max-w-lg">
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
