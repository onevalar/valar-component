<script lang="ts">
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import Split from "@lucide/svelte/icons/columns-2";
	import Ellipsis from "@lucide/svelte/icons/ellipsis";
	import Compare from "@lucide/svelte/icons/git-compare-arrows";
	import Moon from "@lucide/svelte/icons/moon";
	import Redo from "@lucide/svelte/icons/redo-2";
	import Sliders from "@lucide/svelte/icons/sliders-horizontal";
	import Sun from "@lucide/svelte/icons/sun";
	import Undo from "@lucide/svelte/icons/undo-2";
	import { onMount } from "svelte";
	import { SvelteMap } from "svelte/reactivity";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Choice from "./studio/choice.svelte";
	import Inspector from "./studio/inspector.svelte";
	import Presets from "./studio/presets.svelte";
	import Review from "./studio/review.svelte";
	import Stage from "./studio/stage.svelte";
	import { wb, workbenchChinese } from "./copy.js";
	import { startGesture, finishGesture, travel } from "./parameter-engine.js";
	import { views, scenes, type View, type Scene } from "./studio/canvas.js";
	import { activeKey, flashKey, restoreDraft, saveDraft } from "./studio/storage.js";
	import { fields, openTheme, type Base, type Scheme, type ThemeSession } from "./studio/theme.js";
	import { BASE_THEME_NAMES } from "./token-overrides.js";

	const zh = $derived(workbenchChinese());
	const sessions = new SvelteMap<Base, ThemeSession>();
	const bases = BASE_THEME_NAMES.map((value) => ({
		value,
		label: value.charAt(0).toUpperCase() + value.slice(1),
	}));
	const previewChoices = $derived([
		...(["sample", "overview", "matrix"] as const).map((value) => ({
			value,
			label: views[value][zh ? 0 : 1],
		})),
		...Object.entries(scenes).map(([value, label]) => ({ value, label: label[zh ? 0 : 1] })),
	]);
	function selectPreview(value: string) {
		if (value === "sample" || value === "overview" || value === "matrix") view = value;
		else if (Object.hasOwn(scenes, value)) {
			scene = value as Scene;
			view = "scenes";
		}
	}
	let more = $state(false);
	let base = $state<Base>("neutral");
	let session = $state.raw<ThemeSession>(openTheme("neutral"));
	let view = $state<View>("sample");
	let scene = $state<Scene>("settings");
	let scheme = $state<Scheme>("light");
	let display = $state<"single" | "dual" | "compare">("single");
	let showPanel = $state(true);
	const modeAction = $derived(
		scheme === "light" ? wb("深色预览", "Dark preview") : wb("浅色预览", "Light preview")
	);
	let review = $state(false);
	let notice = $state("");
	let noticeTimer: ReturnType<typeof setTimeout>;
	const edited = $derived(
		fields.filter((f) => session.spec.baseline[f.key] !== session.values[f.key]).length
	);
	function notify(text: string) {
		notice = text;
		clearTimeout(noticeTimer);
		noticeTimer = setTimeout(() => (notice = ""), 4200);
	}
	function storageWarning() {
		notify(
			wb(
				"草稿暂存不可用，请在离开前导出 JSON。",
				"Draft storage unavailable. Export before leaving."
			)
		);
	}
	function update(next: ThemeSession) {
		if (next === session) return;
		session = next;
		if (!next.gesture) {
			try {
				saveDraft(sessionStorage, base, next);
			} catch {
				storageWarning();
			}
		}
	}
	function switchBase(next: Base) {
		sessions.set(base, finishGesture(session));
		base = next;
		const cached = sessions.get(next);
		if (cached) session = cached;
		else restore(next);
		try {
			sessionStorage.setItem(activeKey, base);
		} catch {
			storageWarning();
		}
	}
	function restore(next: Base) {
		try {
			const result = restoreDraft(sessionStorage, next);
			session = result.session;
			if (result.stale)
				notify(
					wb(
						"库内版本已变化，已保留草稿中的修改。写回前请核对差异。",
						"Library updated. Review your restored edits before writing."
					)
				);
		} catch {
			session = openTheme(next);
			storageWarning();
		}
	}
	function history(dir: "undo" | "redo") {
		update(travel(session, dir));
	}
	function begin(event: PointerEvent) {
		if (
			event.target instanceof Element &&
			event.target.closest(
				'[data-slot="slider"], [data-slot="color-picker-area"], [data-slot="color-picker-hue"], [data-slot="color-picker-alpha"]'
			)
		) {
			session = startGesture(finishGesture(session));
		}
	}
	function finish() {
		if (session.gesture) update(finishGesture(session));
	}
	function keydown(event: KeyboardEvent) {
		if (
			!(event.metaKey || event.ctrlKey) ||
			event.altKey ||
			event.defaultPrevented ||
			event.isComposing
		)
			return;
		if (
			event.target instanceof Element &&
			event.target.closest('input, textarea, select, [contenteditable], [role="dialog"]')
		)
			return;
		const k = event.key.toLowerCase();
		if (k !== "z" && k !== "y") return;
		event.preventDefault();
		history(k === "y" || event.shiftKey ? "redo" : "undo");
	}
	onMount(() => {
		try {
			const active = sessionStorage.getItem(activeKey);
			base = BASE_THEME_NAMES.find((value) => value === active) ?? "neutral";
			restore(base);
			if (sessionStorage.getItem(flashKey) === base) {
				sessionStorage.removeItem(flashKey);
				notify(wb("已写回并重新生成组件库", "Library updated and rebuilt"));
			}
		} catch {
			storageWarning();
		}
		window.addEventListener("pointerdown", begin, true);
		window.addEventListener("pointerup", finish);
		window.addEventListener("pointercancel", finish);
		window.addEventListener("blur", finish);
		window.addEventListener("keydown", keydown);
		return () => {
			clearTimeout(noticeTimer);
			window.removeEventListener("pointerdown", begin, true);
			window.removeEventListener("pointerup", finish);
			window.removeEventListener("pointercancel", finish);
			window.removeEventListener("blur", finish);
			window.removeEventListener("keydown", keydown);
		};
	});
</script>

<div
	class="studio flex h-dvh w-full min-w-0 flex-col overflow-hidden bg-background text-foreground"
>
	<header class="flex h-[54px] shrink-0 items-center gap-1 border-b bg-card px-2 sm:gap-2 sm:px-4">
		<Button
			variant="ghost"
			size="icon-sm"
			href={localizeHref("/themes", getLocale())}
			aria-label={wb("返回设计规范", "Back to design system")}
			title={wb("返回设计规范", "Back to design system")}><ArrowLeft /></Button
		>
		<h1 class="hidden shrink-0 items-center gap-3 text-sm font-semibold min-[590px]:flex">
			{wb("主题设计", "Theme Studio")} <span class="font-normal text-muted-foreground/40">/</span>
		</h1>
		<Choice
			value={view === "scenes" ? scene : view}
			label={wb("预览内容", "Preview content")}
			items={previewChoices}
			class="w-fit min-w-0 border-none bg-transparent! px-1.5 text-[13px] shadow-none! hover:bg-muted!"
			onselect={selectPreview}
		/>
		<div class="flex-1"></div>
		{#snippet historyButtons()}
			<Button
				variant="ghost"
				size="icon-sm"
				disabled={!session.past.length}
				aria-label={wb("撤销", "Undo")}
				title={wb("撤销", "Undo")}
				onclick={() => history("undo")}><Undo /></Button
			>
			<Button
				variant="ghost"
				size="icon-sm"
				disabled={!session.future.length}
				aria-label={wb("重做", "Redo")}
				title={wb("重做", "Redo")}
				onclick={() => history("redo")}><Redo /></Button
			>
		{/snippet}
		<div class="hidden gap-0.5 sm:flex">{@render historyButtons()}</div>
		<div class="hidden h-4 border-l sm:block"></div>
		<Button
			variant="ghost"
			size="icon-sm"
			title={modeAction}
			aria-label={modeAction}
			onclick={() => {
				if (display === "dual") display = "single";
				scheme = scheme === "light" ? "dark" : "light";
			}}
		>
			{#if scheme === "light"}<Moon />{:else}<Sun />{/if}
		</Button>
		<Popover.Root bind:open={more}>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						size="icon-sm"
						variant="ghost"
						aria-label={wb("预览选项", "Preview options")}
						title={wb("预览选项", "Preview options")}><Ellipsis /></Button
					>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content align="end" class="grid w-fit min-w-44 gap-1 p-1.5">
				<div class="flex items-center gap-2 border-b px-2 pb-1 sm:hidden">
					<span class="mr-auto text-xs text-muted-foreground">{wb("编辑", "Edit")}</span>
					{@render historyButtons()}
				</div>
				{#each [{ key: "compare", label: wb("与库内版本对照", "Compare with library"), icon: Compare }, { key: "dual", label: wb("浅深并排", "Light and dark"), icon: Split }] as item (item.key)}
					<Button
						size="sm"
						variant="ghost"
						class="justify-start rounded-md aria-pressed:bg-muted"
						aria-pressed={display === item.key}
						onclick={() => {
							display = display === item.key ? "single" : (item.key as typeof display);
							more = false;
						}}
					>
						<item.icon />{item.label}
					</Button>
				{/each}
				<Button
					size="sm"
					variant="ghost"
					class="justify-start rounded-md"
					aria-pressed={showPanel}
					aria-label={wb("显示参数面板", "Toggle panel")}
					onclick={() => {
						showPanel = !showPanel;
						more = false;
					}}
				>
					<Sliders />{showPanel
						? wb("隐藏参数", "Hide parameters")
						: wb("显示参数", "Show parameters")}
				</Button>
			</Popover.Content>
		</Popover.Root>
		{#if !showPanel || display !== "single"}
			<Button
				size="sm"
				variant="outline"
				class="hidden md:flex"
				onclick={() => {
					display = "single";
					showPanel = true;
				}}>{wb("返回编辑", "Back to editing")}</Button
			>
		{/if}
		<Button size="sm" aria-label={wb("审查更改", "Review changes")} onclick={() => (review = true)}>
			{wb("查看更改", "Review")}{#if edited}<span class="text-xs tabular-nums">{edited}</span>{/if}
		</Button>
	</header>
	<div class="body" class:wide={!showPanel}>
		<main class="flex min-h-0 min-w-0 flex-col">
			<Stage
				{base}
				{display}
				{scheme}
				{view}
				{scene}
				values={session.values}
				baseline={session.spec.baseline}
			/>
		</main>
		<div class="panel" hidden={!showPanel}>
			<Inspector
				{session}
				{scheme}
				dual={display === "dual"}
				onmode={(next) => (scheme = next)}
				{update}
			>
				<div class="flex items-center gap-2">
					<span class="mr-auto text-[13px]">{wb("基础主题", "Base theme")}</span>
					<Choice
						value={base}
						label={wb("基础主题", "Base theme")}
						items={bases}
						class="w-fit min-w-0"
						onselect={(value) => switchBase(value as Base)}
					/>
					<Presets {base} {session} {update} {notify} />
				</div>
			</Inspector>
		</div>
	</div>
	{#if notice}
		<div
			role="status"
			class="pointer-events-none fixed bottom-5 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-xl border bg-popover px-4 py-2 text-sm text-popover-foreground shadow-md"
		>
			{notice}
		</div>
	{/if}
</div>
<Review bind:open={review} {base} {session} />

<style>
	.body {
		display: grid;
		min-height: 0;
		flex: 1;
		grid-template-columns: minmax(0, 1fr) clamp(320px, 25vw, 360px);
		grid-template-rows: minmax(0, 1fr);
	}
	.body.wide {
		grid-template-columns: minmax(0, 1fr);
	}
	.panel {
		min-width: 0;
		min-height: 0;
		border-left: 1px solid var(--border);
	}
	.panel :global(aside) {
		height: 100%;
	}
	@media (max-width: 795px) {
		.body {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: minmax(0, 1fr) minmax(0, 42%);
		}
		.body.wide {
			grid-template-rows: minmax(0, 1fr);
		}
		.panel {
			border-left: none;
			border-top: 1px solid var(--border);
		}
	}
	@media (max-height: 490px) and (min-width: 635px) {
		.body:not(.wide) {
			grid-template-columns: minmax(0, 1fr) 300px;
			grid-template-rows: minmax(0, 1fr);
		}
	}
</style>
