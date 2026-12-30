<!--
	Full-screen component editor shell shared by Button, Dialog, …: page sample with saved
	versions, editor with live canvas (draft / side-by-side, light / dark), scoped controls,
	changed list, read-only global tokens, version backup and dev-only write-back.
	Everything component-specific comes from `spec` and the `canvas` / `probe` snippets.
-->
<script lang="ts" generics="V extends TunerValues, C">
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import Columns from "@lucide/svelte/icons/columns-2";
	import CopyIcon from "@lucide/svelte/icons/copy";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import Moon from "@lucide/svelte/icons/moon";
	import RedoIcon from "@lucide/svelte/icons/redo-2";
	import Square from "@lucide/svelte/icons/square";
	import Sun from "@lucide/svelte/icons/sun";
	import UndoIcon from "@lucide/svelte/icons/undo-2";
	import UploadIcon from "@lucide/svelte/icons/upload";
	import { onMount, tick, type Snippet } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { getComponentInfos } from "$lib/agent/knowledge.js";
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";
	import VersionChoice from "./studio/version-choice.svelte";
	import {
		editParameters,
		resetParameters,
		startGesture,
		finishGesture,
		travel,
		type ParameterState,
	} from "./parameter-engine.js";
	import { localizedSpec } from "./spec-copy.js";
	import { readTheme } from "./studio/theme.js";
	import { styleOverridePath } from "./style-overrides.js";
	import { COLOR_TOKENS, VALAR_TOKEN_DEFAULTS } from "./token-overrides.js";
	import { getTunerHost } from "./tuner-host.svelte.js";
	import {
		changedValues,
		componentParameters,
		versionSchemas,
		type TunerCanvasState,
		type PlaygroundSpec,
		type TunerValues,
		type TunerVersion,
	} from "./tuner.js";

	let {
		spec: sourceSpec,
		children,
		canvas,
		probe: probeSnippet,
		previewControls,
		visibleKeys,
		focused = false,
	}: {
		spec: PlaygroundSpec<V, C>;
		/** Preview-only options never enter the style schema or the version file. */
		previewControls?: Snippet<[HTMLElement | null]>;
		visibleKeys?: readonly (keyof V & string)[];
		focused?: boolean;
		/** The docs example shown on the page. */
		children: Snippet<[state: TunerCanvasState<V>]>;
		/** Editor canvas content for one pane; overrides are applied by CSS scoped to the pane. */
		canvas: Snippet<[pane: "current" | "before", state: TunerCanvasState<V>]>;
		/** Unmodified instances that `spec.readBaseline` measures. */
		probe?: Snippet;
	} = $props();
	const spec = $derived(localizedSpec(sourceSpec, getLocale()));
	const id = $props.id();
	const canWrite = $derived(import.meta.env.DEV && !!spec.overrideClasses);
	const visible = $derived(
		spec.parameters.filter((p) => !visibleKeys || visibleKeys.includes(p.key))
	);
	const title = $derived(spec.title);
	const displayTitle = $derived(
		getComponentInfos(getLocale()).find((item) => item.slug === spec.component)?.title ?? title
	);
	const FLASH_KEY = $derived(`valar.${spec.component}-writeback.flash`);
	const schemas = $derived(
		versionSchemas(spec.component, spec.valuesSchema, spec.extensionDefaults)
	);
	const fieldsByKey = $derived(Object.fromEntries(spec.parameters.map((p) => [p.key, p])));
	function valueLabel(key: string, value?: string | number) {
		const field = fieldsByKey[key];
		return field?.kind === "select"
			? (field.options.find((o) => o.value === value)?.label ?? value)
			: value;
	}
	type Draft = Partial<TunerValues>;
	let probe = $state<HTMLDivElement>();
	let openButton = $state<HTMLElement | null>(null);
	let mounted = $state(false);
	let editing = $state(false);
	let loading = $state(false);
	let pageDark = $state(false);

	let source = $state<TunerVersion["source"]>();
	let baseline = $state<TunerValues>();
	let context = $state<C>();
	let tokens = $state<{ name: string; label: string; value: string }[]>([]);
	let parameters = $state.raw<ParameterState<TunerValues>>();
	const draft: Draft = $derived(
		parameters ? changedValues(parameters.spec.baseline, parameters.values) : {}
	);
	function historyStep(direction: "undo" | "redo") {
		if (!parameters) return;
		parameters = travel(parameters, direction);
	}
	function finishDrag() {
		if (parameters?.gesture) parameters = finishGesture(parameters);
	}
	let versions = $state<TunerVersion[]>([]);
	let selected = $state("");
	let comparison = $state("");
	let name = $state("");
	let message = $state("");
	let confirming = $state(false);
	let writing = $state(false);
	let versionMenuOpen = $state(false);
	let dialogEl = $state<HTMLElement | null>(null);
	let fileInput = $state<HTMLInputElement | null>(null);
	let view = $state<"draft" | "compare">("draft");
	let swatches = $state<Record<string, string>>({});
	let canvasMode = $state<"light" | "dark">("light");
	let Panel = $state<typeof import("./parameter-dials.svelte").default>();
	const lightColors = $derived.by(() => {
		if (!editing || canvasMode !== "light" || !pageDark) return "";
		const palette = readTheme("neutral");
		return COLOR_TOKENS.map((key) => "--" + key + ":" + palette["light." + key] + ";").join("");
	});
	// Read the live canvas, including its active light or dark palette, never the docs toolbar.
	$effect(() => {
		void canvasMode;
		void lightColors;
		void pageDark;
		const root = dialogEl;
		if (!editing || !root) return;
		let cancelled = false;
		tick().then(() => {
			if (cancelled) return;
			const el = root.querySelector("[data-tuning-current]");
			if (!el) return;
			const computed = getComputedStyle(el);
			const names = new Set(
				spec.parameters.flatMap((p) =>
					p.kind === "select" ? p.options.flatMap((o) => (o.swatch ? [o.swatch] : [])) : []
				)
			);
			swatches = Object.fromEntries(
				[...names].map((name) => [name, computed.getPropertyValue(name).trim()])
			);
			tokens = spec.tokens.map(([name, label]) => {
				const raw = computed.getPropertyValue(name).trim();
				const fallback = VALAR_TOKEN_DEFAULTS[name.slice(2) as keyof typeof VALAR_TOKEN_DEFAULTS];
				const value = raw || (fallback ? fallback + wb("（默认）", " (default)") : "");
				return { name, label, value };
			});
		});
		return () => {
			cancelled = true;
		};
	});
	const compatible = $derived(versions.filter((version) => version.source.style === source?.style));
	// Old backups may contain individually valid dimensions that no longer fit together.
	// Resolve just those dependent values for the real preview, comparison and imported copy.
	function resolveVersion(version: TunerVersion) {
		if (!spec.parameters.some((p) => p.bounds)) return version;
		const base = (baseline ?? version.baseline) as V;
		const { values } = componentParameters(spec, base, version.overrides);
		const overrides = { ...version.overrides };
		for (const field of spec.parameters) {
			if (!field.bounds) continue;
			const key = field.key;
			if (values[key] !== (overrides[key] ?? base[key])) overrides[key] = values[key]!;
		}
		return { ...version, overrides };
	}
	function resolvedChoice(id: string) {
		const version = compatible.find((v) => v.id === id);
		return version && resolveVersion(version);
	}
	const active = $derived(resolvedChoice(selected));
	const previous = $derived(resolvedChoice(comparison));
	const currentOverrides = $derived(editing ? draft : (active?.overrides ?? {}));
	const initial = $derived(baseline ? ({ ...baseline, ...draft } as TunerValues) : undefined);
	const changed = $derived(Object.keys(draft));
	const panes = $derived<("before" | "current")[]>(
		view === "compare" ? ["before", "current"] : ["current"]
	);
	const styleName = $derived(source?.style.replace("style-", "") ?? "valar");
	const scope = (pane: string) => `[data-component-tuner="${id}"] [data-tuning-${pane}]`;
	const css = $derived(
		[
			spec.previewCss(scope("current"), currentOverrides as Partial<V>, context as C),
			spec.previewCss(scope("before"), (previous?.overrides ?? {}) as Partial<V>, context as C),
			!editing && active && context !== undefined
				? (spec.pageCss?.(active.overrides as Partial<V>, context) ?? "")
				: "",
		].join("\n")
	);

	const tunerHost = getTunerHost();
	const hosted = Boolean(tunerHost);

	function readSource(): TunerVersion["source"] {
		const owner = probe!.closest('[class*="style-"]');
		return {
			style:
				[...(owner?.classList ?? [])].find((value) => /^style-[a-z]+$/.test(value)) ??
				"style-valar",
		};
	}

	async function measureBaseline(style: string) {
		const hiddenPanel = probe?.closest<HTMLElement>('[data-slot="tabs-content"][hidden]');
		if (!hiddenPanel) return spec.readBaseline(probe!, style);
		const prevStyle = hiddenPanel.getAttribute("style");
		hiddenPanel.hidden = false;
		hiddenPanel.style.position = "fixed";
		hiddenPanel.style.top = "0";
		hiddenPanel.style.insetInline = "0";
		hiddenPanel.style.visibility = "hidden";
		hiddenPanel.style.pointerEvents = "none";
		hiddenPanel.style.zIndex = "-1";
		try {
			return await spec.readBaseline(probe!, style);
		} finally {
			hiddenPanel.hidden = true;
			if (prevStyle === null) hiddenPanel.removeAttribute("style");
			else hiddenPanel.setAttribute("style", prevStyle);
		}
	}

	$effect(() => {
		if (!tunerHost) return;
		return tunerHost.register({
			get id() {
				return id;
			},
			get component() {
				return spec.component;
			},
			get title() {
				return title;
			},
			get mounted() {
				return mounted;
			},
			get loading() {
				return loading;
			},
			get editing() {
				return editing;
			},
			get selected() {
				return selected;
			},
			get versions() {
				return compatible;
			},
			get active() {
				return active;
			},
			get message() {
				return message;
			},
			begin,
			selectVersion: (value: string) => {
				selected = value;
			},
			download,
			setOpenButton: (element: HTMLElement | null) => {
				openButton = element;
			},
		});
	});

	onMount(() => {
		mounted = true;
		const syncTheme = () => (pageDark = document.documentElement.classList.contains("dark"));
		syncTheme();
		const observer = new MutationObserver(syncTheme);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
		try {
			message = sessionStorage.getItem(FLASH_KEY) ?? "";
			sessionStorage.removeItem(FLASH_KEY);
			versions = schemas.versions.parse(
				JSON.parse(localStorage.getItem(spec.storageKey) ?? "[]")
			) as TunerVersion[];
		} catch {
			message = wb(
				"无法读取本地版本；原有数据未覆盖。可以导入备份，或检查浏览器存储。",
				"Could not read local versions. Existing data was not overwritten. Import a backup or check browser storage."
			);
		}
		source = readSource();
		// Page-level version CSS needs the style context too.
		measureBaseline(source.style).then(
			(result) => {
				context ??= result.context;
				baseline ??= result.values;
			},
			() => {}
		);
		return () => observer.disconnect();
	});
	$effect(() => {
		const style = document.createElement("style");
		style.textContent = css;
		document.head.append(style);
		return () => style.remove();
	});

	async function begin() {
		loading = true;
		message = "";
		try {
			Panel = (await import("./parameter-dials.svelte")).default;
			source = readSource();
			canvasMode = document.documentElement.classList.contains("dark") ? "dark" : "light";
			view = "draft";
			const result = await measureBaseline(source.style);
			baseline = result.values;
			context = result.context;
			parameters = componentParameters(spec, result.values, active?.overrides);
			comparison = selected;
			name = "";
			confirming = false;
			versionMenuOpen = false;
			editing = true;
		} catch {
			message = wb("参数面板加载失败，请重试。", "Could not load the parameter panel. Try again.");
		} finally {
			loading = false;
		}
	}

	async function close() {
		editing = false;
		versionMenuOpen = false;
		parameters = undefined;
		confirming = false;
		await tick();
		openButton?.focus({ preventScroll: true });
	}

	function makeVersion(fallbackName?: string): TunerVersion {
		return schemas.version.parse({
			format: 2,
			component: spec.component,
			id: crypto.randomUUID(),
			name: name.trim() || fallbackName || "",
			createdAt: new Date().toISOString(),
			source,
			baseline,
			overrides: draft,
		});
	}

	function persist(version: TunerVersion) {
		// Read again so a save does not silently discard versions written in another tab.
		const stored = schemas.versions.parse(
			JSON.parse(localStorage.getItem(spec.storageKey) ?? "[]")
		) as TunerVersion[];
		if (stored.some((item) => item.name === version.name))
			throw new Error(
				wb(
					"名称已存在，请使用新名称，旧版本不会被覆盖。",
					"That name already exists. Choose another name to keep the existing version."
				)
			);
		if (stored.length >= 50)
			throw new Error(
				wb(
					"已达到 50 个版本上限，请先导出备份。",
					"The 50-version limit has been reached. Export a backup first."
				)
			);
		const next = schemas.versions.parse([...stored, version]) as TunerVersion[];
		localStorage.setItem(spec.storageKey, JSON.stringify(next));
		versions = next;
		selected = version.id;
	}

	function save() {
		try {
			const trimmed = name.trim();
			persist(makeVersion());
			name = "";
			versionMenuOpen = false;
			message = workbenchChinese()
				? `已保存「${trimmed}」。旧版本保持不变。`
				: `Saved “${trimmed}”. Previous versions are unchanged.`;
		} catch (error) {
			message =
				error instanceof Error && !error.message.startsWith("[")
					? workbenchChinese()
						? `保存失败：${error.message}`
						: `Could not save: ${error.message}`
					: wb(
							"保存失败：请填写有效名称并检查参数。草稿仍保留。",
							"Could not save. Check the version name and parameters. Your draft is still here."
						);
		}
	}

	async function copyUsage() {
		if (!spec.usage || !initial) return;
		try {
			await navigator.clipboard.writeText(
				spec.usage(spec.valuesSchema.parse(initial), { dark: canvasMode === "dark", tokens })
			);
			message = wb("已复制组件用法", "Usage copied");
			versionMenuOpen = false;
		} catch {
			message = wb("复制失败，可在下方选择代码。", "Could not copy. Select the code below.");
		}
	}
	function keyboard(event: KeyboardEvent) {
		if (
			event.defaultPrevented ||
			event.isComposing ||
			!(event.ctrlKey || event.metaKey) ||
			event.altKey
		)
			return;
		if (
			event.target instanceof Element &&
			event.target.closest("input, textarea, [contenteditable]")
		)
			return;
		const key = event.key.toLowerCase();
		if (key !== "z" && key !== "y") return;
		event.preventDefault();
		historyStep(key === "y" || event.shiftKey ? "redo" : "undo");
	}
	async function writeBack() {
		if (!canWrite || !changed.length || !spec.overrideClasses || writing) return;
		writing = true;
		message = wb(
			"正在写回并重建 registry，约需 10 秒…",
			"Writing changes and rebuilding the registry. This takes about 10 seconds…"
		);
		try {
			const response = await fetch("/__valar/style-overrides", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					style: styleName,
					classes: spec.overrideClasses(draft as Partial<V>, context as C),
				}),
			});
			const body = await response.json().catch(() => ({}));
			if (!response.ok) throw new Error(body.error ?? `HTTP ${response.status}`);
			// Persistence succeeded even when a private browser blocks the one-time notice.
			try {
				sessionStorage.setItem(
					FLASH_KEY,
					workbenchChinese()
						? `已写回 ${body.file}，${title} 默认样式已更新，registry 已重建。改动尚未提交到 Git。`
						: `Updated ${body.file} and the default ${title} style. The registry was rebuilt. Changes are not committed to Git.`
				);
			} catch {
				// The refreshed docs still show the written defaults.
			}
			const target = new URL(location.href);
			if (target.searchParams.has("playground")) {
				target.searchParams.delete("playground");
				location.replace(target.href);
			} else {
				location.reload();
			}
		} catch (error) {
			message = workbenchChinese()
				? `写回失败：${error instanceof Error ? error.message : "未知错误"}。草稿仍保留。`
				: `Could not write changes: ${error instanceof Error ? error.message : "Unknown error"}. Your draft is still here.`;
			writing = false;
		}
	}

	function download() {
		try {
			const version = editing
				? name.trim()
					? makeVersion()
					: active && !changed.length
						? active
						: makeVersion(`${spec.component}-draft`)
				: active;
			if (!version) return;
			const url = URL.createObjectURL(
				new Blob([JSON.stringify(version, null, 2)], { type: "application/json" })
			);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `valar-${spec.component}-style.json`;
			anchor.click();
			URL.revokeObjectURL(url);
			versionMenuOpen = false;
			message = wb(
				"已导出参数版本备份；不是组件安装包，也不会修改仓库源码。",
				"Parameter backup exported. It is not an installable component and does not change repository files."
			);
		} catch {
			message = wb(
				"导出失败：请先填写版本名称并检查参数。",
				"Could not export. Enter a version name and check the parameters."
			);
		}
	}

	async function importVersion(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		try {
			const file = input.files?.[0];
			if (!file) return;
			if (file.size > 50_000) throw new Error(wb("文件超过 50 KB", "File exceeds 50 KB"));
			const version = schemas.version.parse(JSON.parse(await file.text())) as TunerVersion;
			if (version.source.style !== source?.style)
				throw new Error(wb("样式与当前示例不匹配", "Style does not match this example"));
			const imported = resolveVersion(version);
			const next =
				parameters &&
				editParameters(parameters, {
					...parameters.spec.baseline,
					...imported.overrides,
				});
			persist({ ...imported, id: crypto.randomUUID() });
			parameters = next;
			versionMenuOpen = false;
			message = workbenchChinese() ? `已导入「${version.name}」。` : `Imported “${version.name}”.`;
		} catch {
			message = wb(
				"导入失败：文件无效、名称重复、样式不匹配或存储不可用；当前版本未改变。",
				"Could not import. Check the file, version name, style, and available storage. The current version is unchanged."
			);
		} finally {
			input.value = "";
		}
	}
</script>

<svelte:window onpointerup={finishDrag} onpointercancel={finishDrag} onblur={finishDrag} />

{#snippet grid(pane: "current" | "before", caption?: string)}
	<figure
		style={lightColors}
		style:color-scheme={canvasMode}
		class={[
			"min-w-0 text-foreground",
			!focused &&
				"overflow-hidden rounded-xl border-[0.5px] border-border bg-background shadow-2xs",
			canvasMode === "dark" && "dark",
		]}
		data-tuning-current={pane === "current" ? "" : undefined}
		data-tuning-before={pane === "before" ? "" : undefined}
	>
		{#if caption}
			<figcaption
				class="mb-2 min-w-0 px-4 py-2 text-center text-xs font-medium [overflow-wrap:anywhere] text-muted-foreground"
			>
				{caption}
			</figcaption>
		{/if}
		{@render canvas(pane, {
			overrides: (pane === "current"
				? currentOverrides
				: (previous?.overrides ?? {})) as Partial<V>,
			style: source?.style ?? "style-valar",
			dark: canvasMode === "dark",
			tokens,
			requestClose: () => {
				if (!confirming && !writing) close();
			},
		})}
	</figure>
{/snippet}

{#snippet historyButtons()}
	<Button
		size="icon-sm"
		variant="ghost"
		disabled={!parameters?.past.length}
		aria-label={wb("撤销参数修改", "Undo parameter change")}
		title={wb("撤销参数修改", "Undo parameter change")}
		onclick={() => historyStep("undo")}><UndoIcon /></Button
	>
	<Button
		size="icon-sm"
		variant="ghost"
		disabled={!parameters?.future.length}
		aria-label={wb("重做参数修改", "Redo parameter change")}
		title={wb("重做参数修改", "Redo parameter change")}
		onclick={() => historyStep("redo")}><RedoIcon /></Button
	>
{/snippet}

{#snippet status()}
	{#if message}<p role="status" class="notice">{message}</p>{/if}
{/snippet}

{#snippet sample()}
	<ScrollArea
		type="hover"
		orientation="both"
		appearance="settings"
		class={spec.component === "chart" ? "rounded-xl border" : "max-h-[28rem] rounded-xl border"}
	>
		<div class="sample" data-tuning-current>
			{@render children({
				overrides: currentOverrides as Partial<V>,
				style: source?.style ?? "style-valar",
				dark: pageDark,
				requestClose: () => {},
			})}
		</div>
	</ScrollArea>
{/snippet}

{#if hosted}
	<div class="tuner" data-component-tuner={id}>
		{@render sample()}
		<!-- Unmodified instances supply the rendered values of every size and the radius levels. -->
		<div class="probe" bind:this={probe} aria-hidden="true" inert>
			{@render probeSnippet?.()}
			<span data-probe-radius></span>
		</div>
	</div>
{:else}
	<section
		class="tuner"
		data-component-tuner={id}
		aria-label={workbenchChinese() ? `${title} 样式调节` : `${title} style settings`}
	>
		<div class="bar">
			<VersionChoice
				{title}
				versions={compatible}
				value={selected}
				disabled={editing}
				onselect={(next) => (selected = next)}
			/>
			<Button
				variant="outline"
				size="sm"
				bind:ref={openButton}
				onclick={begin}
				disabled={!mounted || loading}>{loading ? wb("加载中…", "Loading…") : "Playground"}</Button
			>
			{#if active}
				<Button variant="ghost" size="sm" onclick={download}
					>{wb("导出当前版本", "Export current version")}</Button
				>
			{/if}
		</div>
		{#if !editing}{@render status()}{/if}
		{@render sample()}
		<!-- Unmodified instances supply the rendered values of every size and the radius levels. -->
		<div class="probe" bind:this={probe} aria-hidden="true" inert>
			{@render probeSnippet?.()}
			<span data-probe-radius></span>
		</div>
	</section>
{/if}

<Dialog.Root
	open={editing}
	onOpenChange={(open) => {
		if (!open) close();
	}}
>
	<Dialog.Content
		bind:ref={dialogEl}
		onkeydown={keyboard}
		onEscapeKeydown={(event) => {
			if (dialogEl?.querySelector("[data-parameter-search]:focus")) event.preventDefault();
		}}
		data-playground={spec.component}
		data-component-tuner={id}
		portalProps={mounted ? { to: "body" } : undefined}
		showCloseButton={false}
		class="flex h-dvh max-h-dvh w-screen max-w-none flex-col gap-0 rounded-none border-0 p-0 ring-0 focus:outline-none sm:max-w-none"
		tabindex={-1}
		onOpenAutoFocus={(event) => {
			if (!dialogEl) return;
			event.preventDefault();
			dialogEl.focus({ preventScroll: true });
		}}
		onCloseAutoFocus={(event) => {
			event.preventDefault();
			openButton?.focus({ preventScroll: true });
		}}
	>
		<header
			class="flex h-[54px] shrink-0 items-center gap-1 border-b bg-card px-2 sm:gap-2 sm:px-4"
		>
			<Button
				variant="ghost"
				size="icon-sm"
				aria-label={wb("关闭", "Close")}
				title={wb("返回组件文档", "Back to component")}
				onclick={close}
			>
				<ArrowLeftIcon />
			</Button>
			<Dialog.Title class="sr-only"
				>{title} {wb("· 组件参数", "· Component parameters")}</Dialog.Title
			>
			<Dialog.Description class="sr-only">{spec.description}</Dialog.Description>
			<span class="min-w-0 truncate text-sm font-semibold" title={displayTitle}>{displayTitle}</span
			>
			<span class="hidden text-sm text-muted-foreground/40 md:inline">/</span>
			<span class="hidden text-[13px] text-muted-foreground md:inline">Playground</span>
			<div class="flex-1"></div>
			<div class="hidden gap-0.5 min-[540px]:flex">
				{@render historyButtons()}
			</div>
			<div class="hidden h-4 border-l min-[540px]:block"></div>
			<ToggleGroup.Root
				type="single"
				size="sm"
				variant="outline"
				value={view}
				onValueChange={(value) => value && (view = value as typeof view)}
				aria-label={wb("预览方式", "Preview mode")}
			>
				<ToggleGroup.Item
					value="draft"
					title={wb("预览", "Preview")}
					aria-label={wb("仅草稿", "Draft only")}
					class="px-2"
				>
					<Square class="size-3.5 sm:hidden" /><span class="hidden sm:inline"
						>{wb("预览", "Preview")}</span
					>
				</ToggleGroup.Item>
				<ToggleGroup.Item
					value="compare"
					title={wb("并排对比", "Side by side")}
					aria-label={wb("并排对比", "Side by side")}
					class="px-2"
				>
					<Columns class="size-3.5 sm:hidden" /><span class="hidden sm:inline"
						>{wb("对比", "Compare")}</span
					>
				</ToggleGroup.Item>
			</ToggleGroup.Root>
			<ToggleGroup.Root
				type="single"
				size="sm"
				variant="outline"
				value={canvasMode}
				onValueChange={(value) => value && (canvasMode = value as typeof canvasMode)}
				aria-label={wb("画布明暗", "Canvas theme")}
			>
				<ToggleGroup.Item
					value="light"
					aria-label={wb("浅色", "Light")}
					title={wb("浅色", "Light")}
					class="px-2"><Sun class="size-3.5" /></ToggleGroup.Item
				>
				<ToggleGroup.Item
					value="dark"
					aria-label={wb("深色", "Dark")}
					title={wb("深色", "Dark")}
					class="px-2"><Moon class="size-3.5" /></ToggleGroup.Item
				>
			</ToggleGroup.Root>
			<input
				bind:this={fileInput}
				class="hidden"
				aria-label={workbenchChinese() ? `导入 ${title} 版本` : `Import ${title} version`}
				type="file"
				accept=".json,application/json"
				onchange={importVersion}
			/>

			<Popover.Root bind:open={versionMenuOpen}>
				<Popover.Trigger>
					{#snippet child({ props })}
						<Button
							size="sm"
							aria-label={wb("版本与备份", "Versions")}
							title={wb("版本与备份", "Versions")}
							{...props}
						>
							<BookmarkIcon class="size-3.5" aria-hidden="true" />
							{wb("保存", "Save")}
						</Button>
					{/snippet}
				</Popover.Trigger>
				<Popover.Content
					align="end"
					sideOffset={6}
					container={dialogEl}
					class="z-60 w-72 max-w-[calc(100vw-20px)] p-0"
				>
					<ScrollArea
						appearance="settings"
						type="hover"
						overscroll="contain"
						class="max-h-[min(560px,calc(100dvh-80px))]"
					>
						<div class="flex flex-col gap-3 p-3.5">
							{#if versionMenuOpen}{@render status()}{/if}
							<div class="flex flex-col gap-2">
								<p class="text-xs font-medium text-foreground">
									{wb("另存为本地版本", "Save local version")}
								</p>
								<Input
									aria-label={workbenchChinese() ? `${title} 版本名称` : `${title} version name`}
									bind:value={name}
									maxlength={60}
									placeholder={wb("输入版本名称…", "Version name…")}
								/>
								<Button size="sm" class="w-full" onclick={save} disabled={!name.trim()}>
									{wb("保存版本", "Save version")}
								</Button>
							</div>
							<div class="border-t-[0.5px] border-border pt-2.5">
								<p class="mb-1.5 text-xs font-medium text-muted-foreground">
									{wb("备份文件", "Backup files")}
								</p>
								<div class="flex flex-col gap-1">
									<Button
										variant="ghost"
										size="sm"
										class="w-full justify-start"
										onclick={() => fileInput?.click()}
									>
										<UploadIcon class="size-3.5" aria-hidden="true" />
										{wb("导入版本备份…", "Import backup…")}
									</Button>
									<Button
										variant="ghost"
										size="sm"
										class="w-full justify-start"
										onclick={download}
										disabled={!changed.length && !active && !name.trim()}
									>
										<DownloadIcon class="size-3.5" aria-hidden="true" />
										{wb("导出备份", "Export backup")}
									</Button>
								</div>
							</div>
							{#if spec.usage && initial}
								<div class="grid gap-2 border-t pt-2">
									<Button size="sm" variant="outline" onclick={copyUsage}
										><CopyIcon />{wb("复制用法", "Copy usage")}</Button
									>
									<code
										class="block rounded-md bg-muted p-2 text-[11px] [overflow-wrap:anywhere] whitespace-pre-wrap select-all"
										>{spec.usage(spec.valuesSchema.parse(initial), {
											dark: canvasMode === "dark",
											tokens,
										})}</code
									>
								</div>
							{:else if canWrite}
								<Button
									size="sm"
									variant="outline"
									disabled={!changed.length || writing}
									onclick={() => {
										versionMenuOpen = false;
										confirming = true;
									}}>{wb("写回组件库…", "Write to library…")}</Button
								>
							{:else}
								<p class="text-xs text-muted-foreground">
									{wb(
										"写回只在本地开发站提供。",
										"Writing to the library requires the local development server."
									)}
								</p>
							{/if}
							<p class="text-[11px] leading-relaxed text-muted-foreground">
								{wb(
									"本地版本仅保存在当前浏览器（最多 50 个），不会覆盖旧版本。",
									"Local versions are stored in this browser (up to 50) without overwriting earlier ones."
								)}
							</p>
						</div>
					</ScrollArea>
				</Popover.Content>
			</Popover.Root>
		</header>
		<div class="playground-layout">
			<ScrollArea
				type="hover"
				appearance="settings"
				overscroll="contain"
				viewportLabel={wb("预览", "Preview")}
				class={["min-h-0 min-w-0", canvasMode === "dark" ? "dark" : "playground-light"]}
				style={lightColors + "background-color: var(--background);color-scheme:" + canvasMode}
			>
				<div class={["canvas", focused && "focused", view === "compare" && "comparing"]}>
					<div class="grid w-full min-w-0 grid-cols-1 gap-4">
						{#if view === "compare" && compatible.length}
							<VersionChoice
								comparison
								{title}
								versions={compatible}
								value={comparison}
								container={dialogEl}
								onselect={(next) => (comparison = next)}
							/>
						{/if}
						<div class="panes">
							{#each panes as pane (pane)}
								{@render grid(
									pane,
									view !== "compare"
										? undefined
										: pane === "before"
											? `${wb("对比基线", "Baseline")} · ${previous?.name ?? wb("当前组件库样式", "Current library style")}`
											: wb("当前草稿", "Current draft")
								)}
							{/each}
						</div>
					</div>
				</div>
			</ScrollArea>
			<ScrollArea
				type="hover"
				appearance="settings"
				overscroll="contain"
				class="controls min-h-0 min-w-0 bg-card"
				viewportLabel={wb("调参区", "Parameter controls")}
			>
				<aside
					aria-label={wb("参数", "Parameters")}
					onpointerdowncapture={(event) => {
						if (
							parameters &&
							event.target instanceof Element &&
							event.target.closest('[data-slot="slider"]')
						)
							parameters = startGesture(finishGesture(parameters));
					}}
					class={["grid min-w-0 p-4 sm:p-5", visible.some((p) => p.section) ? "gap-3" : "gap-6"]}
				>
					{#if !versionMenuOpen}{@render status()}{/if}
					{#if previewControls}
						<div class="flex flex-wrap items-center gap-2">
							{@render previewControls(dialogEl)}
						</div>
					{/if}
					{#if Panel && parameters}
						<Panel
							group={spec.group}
							{historyButtons}
							parameters={visible}
							values={parameters.values}
							baseline={parameters.spec.baseline}
							container={dialogEl}
							component={spec.component}
							{tokens}
							{swatches}
							tokensHref={localizeHref("/themes/studio", getLocale())}
							onchange={(values) => {
								if (parameters) parameters = editParameters(parameters, values);
								confirming = false;
							}}
							onreset={(key) => {
								if (parameters)
									parameters = editParameters(parameters, {
										[key]: parameters.spec.baseline[key]!,
									});
							}}
							onresetall={() => {
								if (parameters) parameters = resetParameters(parameters);
							}}
						/>
					{/if}
				</aside>
			</ScrollArea>
		</div>
	</Dialog.Content>
</Dialog.Root>

<AlertDialog.Root bind:open={confirming}>
	<AlertDialog.Content portalProps={mounted ? { to: "body" } : undefined}>
		<AlertDialog.Header>
			<AlertDialog.Title>{wb("写回组件库", "Write to library")}</AlertDialog.Title>
			<AlertDialog.Description>
				{wb("将写入", "This will update")}
				<code class="[overflow-wrap:anywhere]">docs/{styleOverridePath(styleName)}</code>
				{wb(
					"并重建 registry。上游样式文件不变；以后从 Valar 安装的",
					"and rebuild the registry. Upstream style files will not change. Future Valar installations of"
				)}
				{title}
				{wb("都会使用以下修改：", "will use these changes:")}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<ScrollArea
			appearance="settings"
			type="hover"
			overscroll="contain"
			class="max-h-[min(36dvh,360px)] min-w-0"
			viewportLabel={wb("将写回的参数", "Changes to write")}
		>
			<ul class="grid gap-2 pr-3 text-[13px] [overflow-wrap:anywhere]">
				{#each changed as key (key)}<li>
						<span class="font-medium">{fieldsByKey[key]?.label}</span>
						<span class="block text-muted-foreground"
							>{valueLabel(key, baseline?.[key])} → {valueLabel(key, draft[key])}</span
						>
					</li>{/each}
			</ul>
		</ScrollArea>
		<AlertDialog.Footer>
			<AlertDialog.Cancel disabled={writing}>{wb("返回修改", "Back to editing")}</AlertDialog.Cancel
			>
			<AlertDialog.Action onclick={writeBack} disabled={writing}
				>{writing ? wb("写回中…", "Writing…") : wb("确认写回", "Confirm write")}</AlertDialog.Action
			>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>

<style>
	.playground-layout {
		display: grid;
		min-height: 0;
		grid-template-columns: minmax(0, 1fr) clamp(320px, 25vw, 360px);
		grid-template-rows: minmax(0, 1fr);
		flex: 1;
		/* Only the two ScrollArea viewports should scroll when a control receives focus. */
		overflow: clip;
	}
	.playground-layout :global(.controls) {
		border-left: 1px solid var(--border);
	}
	.canvas {
		display: grid;
		min-width: 0;
		grid-template-columns: minmax(0, 1fr);
		align-items: center;
		min-height: calc(100dvh - 54px);
		padding: clamp(14px, 2.3vw, 36px);
		container-type: inline-size;
	}
	.panes {
		display: grid;
		margin-inline: auto;
		width: 100%;
		max-width: 1024px;
		grid-template-columns: minmax(0, 1fr);
		gap: 20px;
	}
	.comparing .panes {
		max-width: none;
	}
	@container (min-width:980px) {
		.comparing .panes {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@container (min-width:690px) {
		.focused.comparing .panes {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
	@media (max-width: 755px) and (min-height: 491px), (max-width: 634px) {
		.playground-layout {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: minmax(0, 56fr) minmax(0, 44fr);
		}
		.playground-layout :global(.controls) {
			border-left: 0;
			border-top: 1px solid var(--border);
		}
		.canvas {
			min-height: calc((100dvh - 54px) * 0.56);
			padding: 14px;
		}
	}
	.tuner {
		position: relative;
		width: 100%;
		min-width: 0;
		font-size: 13px;
	}
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px;
		margin-bottom: 8px;
	}
	.sample {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 120px;
		padding: 24px 16px;
	}
	.probe {
		position: absolute;
		visibility: hidden;
		pointer-events: none;
		top: 0;
		left: 0;
	}
	.notice {
		margin: 0 0 8px;
		padding: 8px 12px;
		border: 0.5px solid var(--border);
		border-radius: 8px;
		font-size: 12px;
		overflow-wrap: anywhere;
	}
	aside .notice {
		margin: 0;
	}
	@media (max-width: 640px) {
		.sample {
			min-height: 100px;
			padding: 16px 8px;
		}
	}
</style>
