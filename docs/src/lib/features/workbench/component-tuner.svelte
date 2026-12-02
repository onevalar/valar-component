<!--
	Full-screen component editor shell shared by Button, Dialog, …: page sample with saved
	versions, editor with live canvas (draft / side-by-side, light / dark), DialKit panel,
	changed list, read-only global tokens, version backup and dev-only write-back.
	Everything component-specific comes from `spec` and the `canvas` / `probe` snippets.
-->
<script lang="ts" generics="V extends TunerValues, C">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import { getLocale, localizeHref } from "$lib/i18n/index.js";
	import { localizedSpec } from "./spec-copy.js";
	import XIcon from "@lucide/svelte/icons/x";
	import { onMount, tick, type Component, type Snippet } from "svelte";
	import * as AlertDialog from "$lib/registry/ui/alert-dialog/index.js";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as ToggleGroup from "$lib/registry/ui/toggle-group/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { styleOverridePath } from "./style-overrides.js";
	import { VALAR_TOKEN_DEFAULTS } from "./token-overrides.js";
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
	const FLASH_KEY = $derived(`valar.${spec.component}-writeback.flash`);
	const schemas = $derived(versionSchemas(spec.component, spec.valuesSchema));
	const LABELS = $derived(
		Object.fromEntries(spec.parameters.map((parameter) => [parameter.key, parameter.label])),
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
			onchange: (values: TunerValues) => void;
		}>
	>();
	const compatible = $derived(versions.filter((version) => version.source.style === source?.style));
	const active = $derived(compatible.find((version) => version.id === selected));
	const previous = $derived(compatible.find((version) => version.id === comparison));
	const currentOverrides = $derived(editing ? draft : (active?.overrides ?? {}));
	const initial = $derived(baseline ? ({ ...baseline, ...draft } as TunerValues) : undefined);
	const changed = $derived(Object.keys(draft));
	const styleName = $derived(source?.style.replace("style-", "") ?? "valar");
	const scope = (pane: string) => `[data-component-tuner="${id}"] [data-tuning-${pane}]`;
	const css = $derived(
		[
			spec.previewCss(scope("current"), currentOverrides as Partial<V>, context as C),
			spec.previewCss(scope("before"), (previous?.overrides ?? {}) as Partial<V>, context as C),
			!editing && active && context !== undefined
				? (spec.pageCss?.(active.overrides as Partial<V>, context) ?? "")
				: "",
		].join("\n"),
	);

	function readSource(): TunerVersion["source"] {
		const owner = probe!.closest('[class*="style-"]');
		return {
			style:
				[...(owner?.classList ?? [])].find((value) => /^style-[a-z]+$/.test(value)) ??
				"style-valar",
		};
	}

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
				JSON.parse(localStorage.getItem(spec.storageKey) ?? "[]"),
			) as TunerVersion[];
		} catch {
			message = wb(
				"无法读取本地版本；原有数据未覆盖。可以导入备份，或检查浏览器存储。",
				"Could not read local versions. Existing data was not overwritten. Import a backup or check browser storage.",
			);
		}
		source = readSource();
		// Page-level version CSS needs the style context too.
		spec.readBaseline(probe!, source.style).then(
			(result) => (context ??= result.context),
			() => {},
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
			const result = await spec.readBaseline(probe!, source.style);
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
		draft = {};
		confirming = false;
		await tick();
		openButton?.focus({ preventScroll: true });
	}

	function revert() {
		draft = { ...active?.overrides };
		confirming = false;
		panelKey++;
	}

	function makeVersion(): TunerVersion {
		return schemas.version.parse({
			format: 2,
			component: spec.component,
			id: crypto.randomUUID(),
			name: name.trim(),
			createdAt: new Date().toISOString(),
			source,
			baseline,
			overrides: draft,
		});
	}

	function persist(version: TunerVersion) {
		// Read again so a save does not silently discard versions written in another tab.
		const stored = schemas.versions.parse(
			JSON.parse(localStorage.getItem(spec.storageKey) ?? "[]"),
		) as TunerVersion[];
		if (stored.some((item) => item.name === version.name))
			throw new Error(
				wb(
					"名称已存在，请使用新名称，旧版本不会被覆盖。",
					"That name already exists. Choose another name to keep the existing version.",
				),
			);
		if (stored.length >= 50)
			throw new Error(
				wb(
					"已达到 50 个版本上限，请先导出备份。",
					"The 50-version limit has been reached. Export a backup first.",
				),
			);
		const next = schemas.versions.parse([...stored, version]) as TunerVersion[];
		localStorage.setItem(spec.storageKey, JSON.stringify(next));
		versions = next;
		selected = version.id;
	}

	function save() {
		try {
			persist(makeVersion());
			message = workbenchChinese()
				? `已保存「${name.trim()}」。旧版本保持不变。`
				: `Saved “${name.trim()}”. Previous versions are unchanged.`;
		} catch (error) {
			message =
				error instanceof Error && !error.message.startsWith("[")
					? workbenchChinese()
						? `保存失败：${error.message}`
						: `Could not save: ${error.message}`
					: wb(
							"保存失败：请填写有效名称并检查参数。草稿仍保留。",
							"Could not save. Check the version name and parameters. Your draft is still here.",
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
					: `Updated ${body.file} and the default ${title} style. The registry was rebuilt. Changes are not committed to Git.`,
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
			const version = editing ? makeVersion() : active;
			if (!version) return;
			const url = URL.createObjectURL(
				new Blob([JSON.stringify(version, null, 2)], { type: "application/json" }),
			);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `valar-${spec.component}-style.json`;
			anchor.click();
			URL.revokeObjectURL(url);
			message = wb(
				"已导出参数版本备份；不是组件安装包，也不会修改仓库源码。",
				"Parameter backup exported. It is not an installable component and does not change repository files.",
			);
		} catch {
			message = wb(
				"导出失败：请先填写版本名称并检查参数。",
				"Could not export. Enter a version name and check the parameters.",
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
			message = workbenchChinese() ? `已导入「${version.name}」。` : `Imported “${version.name}”.`;
		} catch {
			message = wb(
				"导入失败：文件无效、名称重复、样式不匹配或存储不可用；当前版本未改变。",
				"Could not import. Check the file, version name, style, and available storage. The current version is unchanged.",
			);
		} finally {
			input.value = "";
		}
	}
</script>

{#snippet grid(pane: "current" | "before", caption: string)}
	<figure
		class={[
			"min-w-0 rounded-xl border-[0.5px] border-border bg-background text-foreground",
			canvasMode === "dark" && "dark",
		]}
		data-tuning-current={pane === "current" ? "" : undefined}
		data-tuning-before={pane === "before" ? "" : undefined}
	>
		<figcaption class="border-b-[0.5px] border-border px-4 py-2.5 text-xs text-muted-foreground">
			{caption}
		</figcaption>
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

<Dialog.Root
	open={editing}
	onOpenChange={(open) => {
		if (!open) close();
	}}
>
	<Dialog.Content
		data-component-tuner={id}
		showCloseButton={false}
		class="flex h-dvh max-h-dvh w-screen max-w-none flex-col gap-0 rounded-none border-0 p-0 ring-0 sm:max-w-none"
		onCloseAutoFocus={(event) => {
			event.preventDefault();
			openButton?.focus({ preventScroll: true });
		}}
	>
		<header class="flex flex-wrap items-center gap-2 border-b px-4 py-3">
			<div class="mr-auto min-w-0">
				<Dialog.Title class="text-base font-semibold"
					>{title} {wb("· 组件参数", "· Component parameters")}</Dialog.Title
				>
				<Dialog.Description class="text-xs text-muted-foreground">
					{styleName} · {spec.description}
				</Dialog.Description>
			</div>
			<Badge variant={changed.length ? "default" : "secondary"}
				>{wb("已修改", "Changed:")} {changed.length} {wb("项", "parameters")}</Badge
			>
			<Input
				aria-label={workbenchChinese() ? `${title} 版本名称` : `${title} version name`}
				bind:value={name}
				maxlength={60}
				placeholder={wb("版本名称", "Version name")}
				class="w-40"
			/>
			<Button variant="outline" onclick={save} disabled={!name.trim()}
				>{wb("保存版本", "Save version")}</Button
			>
			{#if canWrite}
				<Button onclick={() => (confirming = true)} disabled={!changed.length || writing}
					>{wb("写回组件库…", "Write to library…")}</Button
				>
			{/if}
			<Button variant="ghost" size="icon" aria-label={wb("关闭", "Close")} onclick={close}
				><XIcon /></Button
			>
		</header>
		<div
			class="grid min-h-0 flex-1 overflow-y-auto lg:grid-cols-[minmax(0,1fr)_320px] lg:overflow-hidden"
		>
			<section
				aria-label={wb("预览", "Preview")}
				class="flex min-w-0 flex-col gap-4 p-4 md:p-6 lg:overflow-y-auto"
			>
				<div class="flex flex-wrap items-center gap-3">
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
						<label class="flex items-center gap-2 text-sm"
							>{wb("对比基线", "Comparison baseline")}
							<NativeSelect.Root
								size="sm"
								aria-label={workbenchChinese()
									? `${title} 对比版本`
									: `${title} comparison version`}
								bind:value={comparison}
							>
								<NativeSelect.Option value=""
									>{wb("当前组件库样式", "Current library style")}</NativeSelect.Option
								>
								{#each compatible as version (version.id)}
									<NativeSelect.Option value={version.id}>{version.name}</NativeSelect.Option>
								{/each}
							</NativeSelect.Root>
						</label>
					{/if}
					<ToggleGroup.Root
						type="single"
						variant="outline"
						size="sm"
						class="ml-auto"
						value={canvasMode}
						onValueChange={(value) => value && (canvasMode = value as typeof canvasMode)}
						aria-label={wb("画布明暗", "Canvas theme")}
					>
						<ToggleGroup.Item value="light">{wb("浅色", "Light")}</ToggleGroup.Item>
						<ToggleGroup.Item value="dark">{wb("深色", "Dark")}</ToggleGroup.Item>
					</ToggleGroup.Root>
				</div>
				<div class={["grid gap-4", view === "compare" && "2xl:grid-cols-2"]}>
					{#if view === "compare"}
						{@render grid(
							"before",
							`${wb("对比基线", "Baseline")} · ${previous?.name ?? wb("当前组件库样式", "Current library style")}`,
						)}
					{/if}
					{@render grid(
						"current",
						workbenchChinese()
							? `草稿 · ${changed.length} 项修改 · 实时预览`
							: `Draft · Changes: ${changed.length} · Live preview`,
					)}
				</div>
			</section>
			<aside
				aria-label={wb("参数", "Parameters")}
				class="flex min-w-0 flex-col gap-5 border-t-[0.5px] border-border p-4 lg:overflow-y-auto lg:border-t-0 lg:border-l-[0.5px]"
			>
				{@render status()}
				{#if Panel && initial && baseline}
					{#key `${panelKey}:${getLocale()}`}
						<Panel
							group={spec.group}
							parameters={spec.parameters}
							{initial}
							theme={mode}
							testid={`${spec.component}-dials`}
							onchange={(values) => {
								draft = changedValues(baseline!, values);
								confirming = false;
							}}
						/>
					{/key}
				{/if}
				<section class="grid gap-2">
					<h3 class="text-xs font-semibold text-muted-foreground">
						{wb("已修改参数（", "Changed parameters (")}{changed.length}{wb("）", ")")}
					</h3>
					{#if !changed.length}<p class="text-xs text-muted-foreground">
							{wb("尚未修改。", "No changes yet.")}
						</p>{/if}
					<dl class="grid gap-1.5 text-xs">
						{#each changed as key (key)}
							<div class="flex justify-between gap-2">
								<dt>{LABELS[key]}</dt>
								<dd class="text-muted-foreground tabular-nums">
									{baseline?.[key]} → {draft[key]}
								</dd>
							</div>
						{/each}
					</dl>
					<div class="flex flex-wrap gap-2 pt-1">
						<Button variant="outline" size="sm" onclick={revert} disabled={!changed.length}
							>{wb("撤回未保存修改", "Discard unsaved changes")}</Button
						>
						<Button variant="ghost" size="sm" onclick={download} disabled={!name.trim()}
							>{wb("导出备份", "Export backup")}</Button
						>
					</div>
				</section>
				<section class="grid gap-2">
					<h3 class="text-xs font-semibold text-muted-foreground">
						{wb("版本备份", "Version backups")}
					</h3>
					<label class="import-label"
						>{wb("导入版本备份", "Import version backup")}<input
							aria-label={workbenchChinese() ? `导入 ${title} 版本` : `Import ${title} version`}
							type="file"
							accept=".json,application/json"
							onchange={importVersion}
						/></label
					>
				</section>
				<section class="grid gap-2">
					<h3 class="text-xs font-semibold text-muted-foreground">
						{wb("全局 token（只读）", "Global tokens (read-only)")}
					</h3>
					<p class="text-xs leading-relaxed text-muted-foreground">
						{wb(
							"影响所有组件，在组件页不能修改，请到",
							"These tokens affect every component. Edit them on the ",
						)}<a class="underline" href={localizeHref("/themes", getLocale())}
							>{wb("全局设计规范页", "global design guidelines page")}</a
						>{wb("统一配置。", ".")}
					</p>
					<dl class="grid gap-1.5 text-xs">
						{#each tokens as token (token.name)}
							<div class="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2">
								<dt class="flex items-center gap-2 whitespace-nowrap">
									<span
										class="size-3 shrink-0 rounded-sm border"
										style:background={/^(oklch|#|rgb|hsl)/.test(token.value)
											? `var(${token.name})`
											: "transparent"}
									></span>{token.label}
								</dt>
								<dd class="truncate text-end text-muted-foreground" title={token.value}>
									{token.value}
								</dd>
								<dd class="col-span-2 truncate ps-5 text-muted-foreground/80">
									<code>{token.name}</code>
								</dd>
							</div>
						{/each}
					</dl>
				</section>
				<p class="text-xs leading-relaxed text-muted-foreground">
					{#if canWrite}
						{wb(
							"版本只保存在当前浏览器，最多 50 个，同名不覆盖。“写回组件库”会修改仓库源码，需要提交到 Git 才会保留。",
							"Store up to 50 versions in this browser. Existing names cannot be overwritten. Writing to the library changes repository files; commit those changes to keep them in Git.",
						)}
					{:else}
						{wb(
							"写回只在本地开发站（pnpm dev）提供；当前站点只能保存和导出版本。",
							"Writing to the library requires the local development server (pnpm dev). Here you can save and export versions.",
						)}
					{/if}
				</p>
			</aside>
		</div>
	</Dialog.Content>
</Dialog.Root>

<AlertDialog.Root bind:open={confirming}>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>{wb("写回组件库", "Write to library")}</AlertDialog.Title>
			<AlertDialog.Description>
				{wb("将写入", "This will update")} <code>docs/{styleOverridePath(styleName)}</code>
				{wb(
					"并重建 registry。上游样式文件不变；以后从 Valar 安装的",
					"and rebuild the registry. Upstream style files will not change. Future Valar installations of",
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
		border: 1px solid var(--border);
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
	.import-label {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		align-items: center;
		font-size: 11px;
		color: var(--muted-foreground);
	}
	.import-label input {
		max-width: 200px;
		font-size: 11px;
	}
	.import-label input:focus-visible {
		outline: 2px solid var(--ring);
		outline-offset: -2px;
	}
	.notice {
		margin: 0 0 8px;
		padding: 8px 12px;
		border: 1px solid var(--border);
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
