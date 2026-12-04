<!--
	Full-screen component editor shell shared by Button, Dialog, …: page sample with saved
	versions, editor with live canvas (draft / side-by-side, light / dark), DialKit panel,
	changed list, read-only global tokens, version backup and dev-only write-back.
	Everything component-specific comes from `spec` and the `canvas` / `probe` snippets.
-->
<script lang="ts" generics="V extends TunerValues, C">
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import DownloadIcon from "@lucide/svelte/icons/download";
	import InfoIcon from "@lucide/svelte/icons/info";
	import UploadIcon from "@lucide/svelte/icons/upload";
	import { onMount, tick, type Component, type Snippet } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { getComponentInfos } from "$lib/agent/knowledge.js";
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { localizedSpec } from "./spec-copy.js";
	import { styleOverridePath } from "./style-overrides.js";
	import { VALAR_TOKEN_DEFAULTS } from "./token-overrides.js";
	import { getTunerHost } from "./tuner-host.svelte.js";
	import {
		changedValues,
		versionSchemas,
		type TunerCanvasState,
		type TunerSpec,
		type TunerValues,
		type TunerVersion,
	} from "./tuner.js";

	let {
		spec: sourceSpec,
		children,
		canvas,
		probe: probeSnippet,
	}: {
		spec: TunerSpec<V, C>;
		/** The docs example shown on the page. */
		children: Snippet<[state: TunerCanvasState<V>]>;
		/** Editor canvas content for one pane; overrides are applied by CSS scoped to the pane. */
		canvas: Snippet<[pane: "current" | "before", state: TunerCanvasState<V>]>;
		/** Unmodified instances that `spec.readBaseline` measures. */
		probe?: Snippet;
	} = $props();
	const spec = $derived(localizedSpec(sourceSpec, getLocale()));
	const id = $props.id();
	const canWrite = import.meta.env.DEV;
	const title = $derived(spec.title);
	const displayTitle = $derived(
		getComponentInfos(getLocale()).find((item) => item.slug === spec.component)?.title ?? title
	);
	const FLASH_KEY = $derived(`valar.${spec.component}-writeback.flash`);
	const schemas = $derived(versionSchemas(spec.component, spec.valuesSchema));
	const LABELS = $derived(
		Object.fromEntries(spec.parameters.map((parameter) => [parameter.key, parameter.label]))
	);
	type Draft = Partial<TunerValues>;
	let probe = $state<HTMLDivElement>();
	let openButton = $state<HTMLElement | null>(null);
	let mounted = $state(false);
	let editing = $state(false);
	let loading = $state(false);
	let pageDark = $state(false);
	let mode = $state<"light" | "dark">("light");
	let source = $state<TunerVersion["source"]>();
	let baseline = $state<TunerValues>();
	let context = $state<C>();
	let tokens = $state<{ name: string; label: string; value: string }[]>([]);
	let draft = $state<Draft>({});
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
	let panelKey = $state(0);
	let view = $state<"draft" | "compare">("draft");
	let canvasMode = $state<"light" | "dark">("light");
	let Panel = $state<
		Component<{
			group: string;
			parameters: TunerSpec["parameters"];
			initial: TunerValues;
			theme: "light" | "dark";
			testid: string;
			tokens?: readonly { name: string; label: string; value: string }[];
			tokensHref?: string;
			onchange: (values: TunerValues) => void;
		}>
	>();
	const compatible = $derived(versions.filter((version) => version.source.style === source?.style));
	const active = $derived(compatible.find((version) => version.id === selected));
	const previous = $derived(compatible.find((version) => version.id === comparison));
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
		message = sessionStorage.getItem(FLASH_KEY) ?? "";
		sessionStorage.removeItem(FLASH_KEY);
		try {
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
			(result) => (context ??= result.context),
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
			mode = document.documentElement.classList.contains("dark") ? "dark" : "light";
			canvasMode = mode;
			view = "draft";
			const result = await measureBaseline(source.style);
			baseline = result.values;
			context = result.context;
			const computed = getComputedStyle(probe!);
			// Motion and border tokens are optional: unset means the built-in default applies.
			tokens = spec.tokens.map(([name, label]) => {
				const value = computed.getPropertyValue(name).trim();
				const fallback = VALAR_TOKEN_DEFAULTS[name.slice(2) as keyof typeof VALAR_TOKEN_DEFAULTS];
				return {
					name,
					label,
					value:
						value ||
						(fallback
							? workbenchChinese()
								? `${fallback}（默认）`
								: `${fallback} (default)`
							: ""),
				};
			});
			draft = { ...active?.overrides };
			comparison = selected;
			name = "";
			confirming = false;
			versionMenuOpen = false;
			editing = true;
			panelKey++;
		} catch {
			message = wb("参数面板加载失败，请重试。", "Could not load the parameter panel. Try again.");
		} finally {
			loading = false;
		}
	}

	async function close() {
		editing = false;
		versionMenuOpen = false;
		draft = {};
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

	async function writeBack() {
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
			sessionStorage.setItem(
				FLASH_KEY,
				workbenchChinese()
					? `已写回 ${body.file}，${title} 默认样式已更新，registry 已重建。改动尚未提交到 Git。`
					: `Updated ${body.file} and the default ${title} style. The registry was rebuilt. Changes are not committed to Git.`
			);
			location.reload();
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
			persist({ ...version, id: crypto.randomUUID() });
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

{#snippet grid(pane: "current" | "before", caption?: string)}
	<figure
		class={[
			"min-w-0 overflow-hidden rounded-xl border-[0.5px] border-border bg-background text-foreground shadow-2xs",
			canvasMode === "dark" && "dark",
		]}
		data-tuning-current={pane === "current" ? "" : undefined}
		data-tuning-before={pane === "before" ? "" : undefined}
	>
		{#if caption}
			<figcaption
				class="border-b-[0.5px] border-border bg-muted/25 px-4 py-2 text-xs font-medium text-muted-foreground"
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
			requestClose: () => {
				if (!confirming && !writing) close();
			},
		})}
	</figure>
{/snippet}

{#snippet status()}
	{#if message}<p role="status" class="notice">{message}</p>{/if}
{/snippet}

{#if hosted}
	<div class="tuner" data-component-tuner={id}>
		<div class="sample" class:sample-unclipped={spec.component === "chart"} data-tuning-current>
			{@render children({
				overrides: currentOverrides as Partial<V>,
				style: source?.style ?? "style-valar",
				dark: pageDark,
				requestClose: () => {},
			})}
		</div>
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
			<NativeSelect.Root
				size="sm"
				aria-label={workbenchChinese() ? `${title} 使用版本` : `${title} active version`}
				bind:value={selected}
				disabled={editing}
			>
				<NativeSelect.Option value="">{wb("默认样式", "Default style")}</NativeSelect.Option>
				{#each compatible as version (version.id)}
					<NativeSelect.Option value={version.id}>{version.name}</NativeSelect.Option>
				{/each}
			</NativeSelect.Root>
			<Button
				variant="outline"
				size="sm"
				bind:ref={openButton}
				onclick={begin}
				disabled={!mounted || loading}
				>{loading ? wb("加载中…", "Loading…") : wb("样式调节器", "Style tuner")}</Button
			>
			{#if active}
				<Button variant="ghost" size="sm" onclick={download}
					>{wb("导出当前版本", "Export current version")}</Button
				>
			{/if}
		</div>
		{#if !editing}{@render status()}{/if}
		<div class="sample" class:sample-unclipped={spec.component === "chart"} data-tuning-current>
			{@render children({
				overrides: currentOverrides as Partial<V>,
				style: source?.style ?? "style-valar",
				dark: pageDark,
				requestClose: () => {},
			})}
		</div>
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
		data-component-tuner={id}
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
					<Dialog.Title class="sr-only">
						{title}
						{wb("· 组件参数", "· Component parameters")}
					</Dialog.Title>
					<Dialog.Description class="sr-only">{spec.description}</Dialog.Description>
					<span class="truncate text-sm font-semibold text-foreground">{displayTitle}</span>
					<span class="hidden text-xs text-muted-foreground sm:inline"
						>{wb("样式调节", "Style tuner")}</span
					>
					<Tooltip.Root>
						<Tooltip.Trigger
							aria-label={wb("查看参数范围说明", "View parameter scope")}
							class="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring"
						>
							<InfoIcon class="size-3.5" aria-hidden="true" />
						</Tooltip.Trigger>
						<Tooltip.Content side="bottom" class="max-w-xs text-xs leading-relaxed">
							{spec.description}
						</Tooltip.Content>
					</Tooltip.Root>
				</div>
			</div>

			<div class="order-3 flex w-full flex-wrap items-center gap-2 md:order-2 md:mx-auto md:w-auto">
				<ToggleGroup.Root
					type="single"
					variant="outline"
					size="sm"
					value={view}
					onValueChange={(value) => value && (view = value as typeof view)}
					aria-label={wb("预览方式", "Preview mode")}
				>
					<ToggleGroup.Item value="draft">{wb("仅草稿", "Draft only")}</ToggleGroup.Item>
					<ToggleGroup.Item value="compare">{wb("并排对比", "Side by side")}</ToggleGroup.Item>
				</ToggleGroup.Root>
				{#if view === "compare"}
					<NativeSelect.Root
						size="sm"
						aria-label={workbenchChinese() ? `${title} 对比版本` : `${title} comparison version`}
						bind:value={comparison}
					>
						<NativeSelect.Option value=""
							>{wb("当前组件库样式", "Current library style")}</NativeSelect.Option
						>
						{#each compatible as version (version.id)}
							<NativeSelect.Option value={version.id}>{version.name}</NativeSelect.Option>
						{/each}
					</NativeSelect.Root>
				{/if}
				<ToggleGroup.Root
					type="single"
					variant="outline"
					size="sm"
					value={canvasMode}
					onValueChange={(value) => value && (canvasMode = value as typeof canvasMode)}
					aria-label={wb("画布明暗", "Canvas theme")}
				>
					<ToggleGroup.Item value="light">{wb("浅色", "Light")}</ToggleGroup.Item>
					<ToggleGroup.Item value="dark">{wb("深色", "Dark")}</ToggleGroup.Item>
				</ToggleGroup.Root>
			</div>

			<div class="order-2 ml-auto flex flex-wrap items-center gap-2 md:order-3 md:ml-0">
				<input
					bind:this={fileInput}
					class="sr-only"
					aria-label={workbenchChinese() ? `导入 ${title} 版本` : `Import ${title} version`}
					type="file"
					accept=".json,application/json"
					onchange={importVersion}
				/>

				<Popover.Root bind:open={versionMenuOpen}>
					<Popover.Trigger>
						{#snippet child({ props })}
							<Button variant="outline" size="sm" {...props}>
								<BookmarkIcon class="size-3.5" aria-hidden="true" />
								{wb("版本与备份", "Versions")}
							</Button>
						{/snippet}
					</Popover.Trigger>
					<Popover.Content align="end" sideOffset={6} container={dialogEl} class="z-60 w-72 p-3.5">
						<div class="flex flex-col gap-3">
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
							<p class="text-[11px] leading-relaxed text-muted-foreground">
								{wb(
									"本地版本仅保存在当前浏览器（最多 50 个），不会覆盖旧版本。",
									"Local versions are stored in this browser (up to 50) without overwriting earlier ones."
								)}
							</p>
						</div>
					</Popover.Content>
				</Popover.Root>

				{#if canWrite}
					<Button
						size="sm"
						onclick={() => (confirming = true)}
						disabled={!changed.length || writing}>{wb("写回组件库…", "Write to library…")}</Button
					>
				{/if}
			</div>
		</header>
		<div
			class="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_304px] lg:overflow-hidden"
		>
			<section
				aria-label={wb("预览", "Preview")}
				class="flex min-w-0 flex-col bg-muted/35 p-4 md:p-6 lg:overflow-y-auto dark:bg-muted/15"
			>
				<div
					class={[
						"mx-auto grid w-full max-w-5xl gap-4",
						view === "compare" && "2xl:max-w-none 2xl:grid-cols-2",
					]}
				>
					<!-- Keyed by pane so the live draft canvas keeps its state when comparison opens. -->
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
			</section>
			<aside
				aria-label={wb("参数", "Parameters")}
				class="flex min-w-0 flex-col gap-5 border-t-[0.5px] border-border bg-background p-4 lg:overflow-y-auto lg:border-t-0 lg:border-l-[0.5px]"
			>
				{#if !versionMenuOpen}{@render status()}{/if}
				{#if Panel && initial && baseline}
					{#key `${panelKey}:${getLocale()}`}
						<Panel
							group={spec.group}
							parameters={spec.parameters}
							{initial}
							theme={pageDark ? "dark" : "light"}
							testid={`${spec.component}-dials`}
							{tokens}
							tokensHref={localizeHref("/themes?edit=tokens", getLocale())}
							onchange={(values) => {
								draft = changedValues(baseline!, values);
								confirming = false;
							}}
						/>
					{/key}
				{/if}
				{#if !canWrite}
					<p
						class="mt-auto border-t-[0.5px] border-border pt-3 text-[11px] leading-relaxed text-muted-foreground"
					>
						{wb(
							"写回只在本地开发站（pnpm dev）提供；当前站点只能保存和导出版本。",
							"Writing to the library requires the local development server (pnpm dev). Here you can save and export versions."
						)}
					</p>
				{/if}
			</aside>
		</div>
	</Dialog.Content>
</Dialog.Root>

<AlertDialog.Root bind:open={confirming}>
	<AlertDialog.Content portalProps={mounted ? { to: "body" } : undefined}>
		<AlertDialog.Header>
			<AlertDialog.Title>{wb("写回组件库", "Write to library")}</AlertDialog.Title>
			<AlertDialog.Description>
				{wb("将写入", "This will update")} <code>docs/{styleOverridePath(styleName)}</code>
				{wb(
					"并重建 registry。上游样式文件不变；以后从 Valar 安装的",
					"and rebuild the registry. Upstream style files will not change. Future Valar installations of"
				)}
				{title}
				{wb("都会使用以下修改：", "will use these changes:")}
			</AlertDialog.Description>
		</AlertDialog.Header>
		<ul class="list-disc pl-5 text-sm">
			{#each changed as key (key)}<li>
					{LABELS[key]}{wb("：", ": ")}{baseline?.[key]} → {draft[key]}
				</li>{/each}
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

<style>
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
		max-height: 28rem;
		padding: 24px 16px;
		overflow: auto;
		border: 0.5px solid var(--border);
		border-radius: 12px;
	}
	.sample-unclipped {
		max-height: none;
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
