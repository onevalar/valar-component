<script lang="ts">
	import { browser } from "$app/environment";
	import { page } from "$app/state";
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import SlidersHorizontalIcon from "@lucide/svelte/icons/sliders-horizontal";
	import { tick } from "svelte";
	import * as Breadcrumb from "$lib/registry/ui/breadcrumb/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import ComponentCodeViewer from "$lib/components/component-code-viewer/component-code-viewer.svelte";
	import ComponentGuide from "$lib/components/component-guide.svelte";
	import ComponentState from "$lib/components/component-state.svelte";
	import DocsCopyPage from "$lib/components/docs-copy-page.svelte";
	import DocsToc, { type TocItem } from "$lib/components/docs-toc.svelte";
	import FrameworkUsage from "$lib/components/framework-usage.svelte";
	import Metadata from "$lib/components/metadata.svelte";
	import NativeFrameworkPreview from "$lib/components/native-framework-preview.svelte";
	import TunerHostScope from "$lib/features/workbench/tuner-host-scope.svelte";
	import { createTunerHost } from "$lib/features/workbench/tuner-host.svelte.js";
	import {
		basicComponentAlignment,
		isAdvancedModuleSlug,
	} from "$lib/basic-component-visibility.js";
	import { categoryOf } from "$lib/component-categories.js";
	import { localeFromPathname, localizeHref } from "$lib/i18n/config.js";
	import { t } from "$lib/i18n/index.js";
	import { findNeighbors } from "$lib/navigation.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let { data } = $props();

	const Markdown = $derived(data.component);
	const doc = $derived(data.metadata);
	const apiLink = $derived(doc.links?.api);
	const docLink = $derived(doc.links?.doc);
	const neighbors = $derived(findNeighbors(page.url.pathname));
	const source = $derived(data.viewerData);
	// Three kinds of page: the two catalogs (card grids, full width), a single component (its
	// visual states first, notes and code second) and ordinary documentation.
	const locale = $derived(localeFromPathname(page.url.pathname));
	const path = $derived(page.url.pathname.replace(/\/$/, ""));
	const basicHref = $derived(localizeHref("/docs/components", locale));
	const advancedHref = $derived(localizeHref("/docs/ai-elements", locale));
	const isBasicPath = $derived(path.startsWith(`${basicHref}/`));
	const isAdvancedPath = $derived(path.startsWith(`${advancedHref}/`));
	const wide = $derived(path === basicHref || path === advancedHref);
	const slug = $derived(path.split("/").pop() ?? "");
	const isModule = $derived(isBasicPath && isAdvancedModuleSlug(slug));
	const isBasic = $derived(isBasicPath && !isModule);
	const isAdvanced = $derived(isAdvancedPath || isModule);
	const isComponent = $derived(isBasic || isAdvanced);
	const previews = $derived(doc.previews ?? []);
	const alignment = $derived(isBasic ? basicComponentAlignment(slug) : "aligned");
	const category = $derived(
		isComponent ? categoryOf(slug, isBasic ? "basic" : "advanced") : undefined
	);
	const showStates = $derived(isComponent && previews.length > 0);
	const requestedFramework = $derived(browser ? page.url.searchParams.get("framework") : null);
	const hasFramework = $derived(["svelte", "react", "vue"].includes(requestedFramework ?? ""));
	let tab = $state("states");
	const tunerHost = createTunerHost(() => slug);
	const hostedTuner = $derived(tunerHost.active);
	let headerTunerButton = $state<HTMLElement | null>(null);
	$effect(() => {
		hostedTuner?.setOpenButton(headerTunerButton);
	});
	$effect(() => {
		path;
		const hash = page.url.hash;
		// Markdown headings live in the Svelte usage tab, not in the initial preview list.
		// Compare encoded fragments so Chinese headings and literal percent signs work too.
		const findHeading = (items: TocItem[]): string | undefined => {
			for (const item of items) {
				if (new URL(item.url, page.url).hash === hash) return item.url.slice(1);
				const nested = item.items && findHeading(item.items);
				if (nested) return nested;
			}
		};
		const heading = isComponent && hash ? findHeading(doc.toc) : undefined;
		const guideLink = /^#(?:linear-review|when|when-not|rules|a11y|responsive|prose-\d+)$/.test(hash);
		tab = hasFramework || heading ? "usage" : guideLink || !showStates ? "guide" : "states";
		if (heading && (!requestedFramework || requestedFramework === "svelte")) {
			void tick().then(() => document.getElementById(heading)?.scrollIntoView());
		}
	});
	const isFormsGuide = $derived(path === localizeHref("/docs/forms", locale));
	const showToc = $derived(
		!wide &&
			!isComponent &&
			!(isFormsGuide && (requestedFramework === "react" || requestedFramework === "vue"))
	);
	const isChangelog = $derived(page.url.pathname.startsWith("/docs/changelog"));
</script>

{#snippet aiPreview(framework: "react" | "vue")}
	<NativeFrameworkPreview
		{framework}
		example={`ai-${slug}`}
		title={doc.title}
		tall={slug === "chat"}
	/>
{/snippet}

<Metadata
	title={doc.title}
	description={doc.description}
	ogImage={{
		url: `/og?title=${encodeURIComponent(doc.title)}&description=${encodeURIComponent(doc.description)}`,
	}}
	ogType="article"
/>

{#if isComponent}
	<!--
		A single component is its own level: workspace breadcrumb -> title row with the single
		component-level style tuner action -> sticky full-width underline tabs separating the
		three primary views. Saved style versions surface only when present, above all states.
	-->
	<section
		data-slot="docs"
		id="main-content"
		aria-label={hostedTuner
			? locale === "zh"
				? `${hostedTuner.title} 样式调节`
				: `${hostedTuner.title} style settings`
			: undefined}
		class="mx-auto w-full max-w-4xl px-4 py-6 md:px-6 lg:py-8"
	>
		<Tabs.Root bind:value={tab} class="gap-0">
			<div class="flex flex-col gap-4 pb-5">
				<div data-llm-ignore>
					<Breadcrumb.Root
						appearance="workspace"
						aria-label={locale === "zh" ? "当前位置" : "Breadcrumb"}
					>
						<Breadcrumb.List>
							<Breadcrumb.Item>
								<Breadcrumb.Link href={isBasic ? basicHref : advancedHref}>
									{isBasic ? t("components.basic") : t("components.complex")}
								</Breadcrumb.Link>
							</Breadcrumb.Item>
							{#if category}
								<Breadcrumb.Separator />
								<Breadcrumb.Item>
									<Breadcrumb.Link href="{isBasic ? basicHref : advancedHref}#{category.key}">
										{category[locale === "zh" ? "zh" : "en"]}
									</Breadcrumb.Link>
								</Breadcrumb.Item>
							{/if}
							<Breadcrumb.Separator />
							<Breadcrumb.Item>
								<Breadcrumb.Page>{doc.title}</Breadcrumb.Page>
							</Breadcrumb.Item>
						</Breadcrumb.List>
					</Breadcrumb.Root>
				</div>

				<div class="flex flex-wrap items-start justify-between gap-4">
					<div class="flex min-w-0 flex-1 flex-col gap-1.5">
						<div class="flex flex-wrap items-center gap-2.5">
							<h1 class="text-3xl font-semibold tracking-tight">{doc.title}</h1>
							{#if alignment !== "aligned"}
								<Badge variant="outline" data-alignment-status={alignment}>
									{t(
										alignment === "partial"
											? "components.alignmentPartial"
											: "components.alignmentPending"
									)}
								</Badge>
							{/if}
						</div>
						{#if doc.description}
							<p class="text-sm text-muted-foreground sm:text-base">{doc.description}</p>
						{/if}
					</div>
					{#if hostedTuner}
						<Button
							variant="outline"
							size="sm"
							class="shrink-0"
							bind:ref={headerTunerButton}
							disabled={!hostedTuner.mounted || hostedTuner.loading}
							onclick={() => hostedTuner.begin()}
						>
							<SlidersHorizontalIcon aria-hidden="true" />
							{hostedTuner.loading
								? locale === "zh"
									? "加载中…"
									: "Loading…"
								: locale === "zh"
									? "样式调节器"
									: "Style tuner"}
						</Button>
					{/if}
				</div>
			</div>

			<div
				class="sticky top-0 z-20 -mx-4 mb-6 border-b-[0.5px] border-border bg-background/95 px-4 backdrop-blur-xs md:-mx-6 md:px-6"
			>
				<Tabs.List
					variant="line"
					class="-mb-[0.5px] h-11 w-full justify-start gap-6 rounded-none p-0 group-data-horizontal/tabs:h-11 group-data-horizontal/tabs:py-0"
				>
					{#if showStates}
						<Tabs.Trigger
							value="states"
							class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
						>
							{t("components.states")}
						</Tabs.Trigger>
					{/if}
					<Tabs.Trigger
						value="guide"
						class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
					>
						{t("components.docsAndCode")}
					</Tabs.Trigger>
					<Tabs.Trigger
						value="usage"
						class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
					>
						{t("usage.tab")}
					</Tabs.Trigger>
				</Tabs.List>
			</div>

			{#if showStates}
				<Tabs.Content value="states">
					<TunerHostScope host={tunerHost}>
						<div class="flex flex-col gap-8">
							{#if hostedTuner && (hostedTuner.versions.length > 0 || (!hostedTuner.editing && hostedTuner.message))}
								<div class="flex flex-col gap-2" data-llm-ignore>
									{#if hostedTuner.versions.length > 0}
										<div
											class="flex flex-wrap items-center justify-between gap-3 rounded-xl border-[0.5px] border-border bg-muted/40 px-3.5 py-2.5"
										>
											<div class="flex flex-wrap items-center gap-2.5">
												<span class="text-xs font-medium text-muted-foreground">
													{locale === "zh" ? "当前样式版本" : "Style version"}
												</span>
												<NativeSelect.Root
													size="sm"
													aria-label={locale === "zh"
														? `${hostedTuner.title} 使用版本`
														: `${hostedTuner.title} active version`}
													bind:value={
														() => hostedTuner.selected,
														(value) => hostedTuner.selectVersion(value ?? "")
													}
													disabled={hostedTuner.editing}
												>
													<NativeSelect.Option value="">
														{locale === "zh" ? "默认样式" : "Default style"}
													</NativeSelect.Option>
													{#each hostedTuner.versions as version (version.id)}
														<NativeSelect.Option value={version.id}>
															{version.name}
														</NativeSelect.Option>
													{/each}
												</NativeSelect.Root>
											</div>
											{#if hostedTuner.active}
												<div class="flex flex-wrap items-center gap-1.5">
													<Button
														variant="ghost"
														size="sm"
														onclick={() => hostedTuner.download()}
													>
														{locale === "zh" ? "导出当前版本" : "Export current version"}
													</Button>
													<Button
														variant="ghost"
														size="sm"
														onclick={() => hostedTuner.selectVersion("")}
													>
														{locale === "zh" ? "恢复默认" : "Reset to default"}
													</Button>
												</div>
											{/if}
										</div>
									{/if}
									{#if !hostedTuner.editing && hostedTuner.message}
										<p
											role="status"
											class="rounded-lg border-[0.5px] border-border px-3 py-2 text-xs text-muted-foreground"
										>
											{hostedTuner.message}
										</p>
									{/if}
								</div>
							{/if}
							{#each previews as preview (`${locale}:${preview.name}`)}
								<section class="flex flex-col gap-2">
									<h2 class="text-lg font-semibold">{preview.title || t("components.default")}</h2>
									{#if preview.text}
										<p class="text-sm text-muted-foreground">{preview.text}</p>
									{/if}
									<ComponentState name={preview.name} />
								</section>
							{/each}
						</div>
					</TunerHostScope>
				</Tabs.Content>
			{/if}
			<Tabs.Content value="guide">
				{#if tab === "guide"}
					{#key path}
						<ComponentGuide
							review={data.review}
							{slug}
							title={doc.title}
							description={doc.description}
							sourceDir={isBasicPath ? "components" : "ai-elements"}
							{locale}
						/>
					{/key}
				{/if}
			</Tabs.Content>
			<Tabs.Content value="usage">
				{#if tab === "usage"}
					<FrameworkUsage
						slug={isAdvancedPath ? `ai-${slug}` : slug}
						nativePreview={isAdvancedPath ? aiPreview : undefined}
					>
						{#snippet svelteAction()}
							{#if source}
								{#key page.url.pathname}
									<ComponentCodeViewer item={source} allowSidebar={true} />
								{/key}
							{/if}
						{/snippet}
						<TunerHostScope suppressInlineTuner={Boolean(hostedTuner)}>
							<Markdown viewerData={data.viewerData} />
						</TunerHostScope>
					</FrameworkUsage>
				{/if}
			</Tabs.Content>
		</Tabs.Root>
	</section>
{:else}
	<!--
NOTE: The TOC needs to come first in the DOM order to prevent CLS, so we flex-row-reverse
the docs container. The issue this resolves is prominent on slow connections (3G).
  -->
	<div
		data-slot="docs"
		class="flex scroll-mt-24 flex-row-reverse items-stretch text-[1.05rem] sm:text-[15px] xl:w-full"
		id="main-content"
	>
		{#if showToc}
			<div
				class="sticky top-0 z-30 ml-auto hidden h-[90svh] w-(--sidebar-width) flex-col gap-4 overflow-hidden overscroll-none pb-8 xl:flex"
				data-llm-ignore
			>
				<div class="h-(--top-spacing) shrink-0"></div>
				{#if doc.toc.length}
					<div class="no-scrollbar flex flex-col gap-8 overflow-y-auto px-8">
						<DocsToc toc={{ items: doc.toc }} />
						<div class="h-12"></div>
					</div>
				{/if}
				<div class="flex flex-1 flex-col gap-12 px-6"></div>
				<div class="flex flex-col gap-12 px-6"></div>
			</div>
		{/if}
		<div class="flex min-w-0 flex-1 flex-col">
			<div class="h-(--top-spacing) shrink-0"></div>
			<div
				class={[
					"mx-auto flex w-full min-w-0 flex-1 flex-col gap-6 px-4 py-6 text-foreground md:px-0 lg:py-8 dark:text-foreground",
					wide ? "max-w-6xl md:px-6" : "max-w-[40rem]",
				]}
			>
				{#if wide}
					<!-- The two catalogs have no title block: the header already says where you are. -->
					<h1 class="sr-only">{doc.title}</h1>
				{:else}
					<div class="flex flex-col gap-2">
						<div class="flex flex-col gap-2">
							<div class="flex flex-wrap items-center justify-between gap-2 md:items-start">
								<h1 class="scroll-m-24 text-3xl font-semibold tracking-tight sm:text-3xl">
									{doc.title}
								</h1>
								<div class="docs-nav flex items-center gap-2" data-llm-ignore>
									<div class="hidden md:block">
										<DocsCopyPage />
									</div>
									<div class="ml-auto flex gap-2">
										{#if neighbors.previous}
											<Button
												variant="secondary"
												size="icon"
												class="extend-touch-target size-8 shadow-none md:size-7"
												href={neighbors.previous.href}
											>
												<ArrowLeftIcon />
												<span class="sr-only">{t("docs.previous")}</span>
											</Button>
										{/if}
										{#if neighbors.next}
											<Button
												variant="secondary"
												size="icon"
												class="extend-touch-target size-8 shadow-none md:size-7"
												href={neighbors.next.href}
											>
												<span class="sr-only">{t("docs.next")}</span>
												<ArrowRightIcon />
											</Button>
										{/if}
									</div>
								</div>
							</div>
							{#if data.metadata.description}
								<p
									class="text-[1.05rem] text-muted-foreground sm:text-base sm:text-balance md:max-w-[80%]"
								>
									{doc.description}
								</p>
							{/if}
						</div>
						{#if apiLink || docLink || source}
							<div class="flex flex-wrap items-center gap-2 pt-4">
								{#if docLink}
									<Badge href={docLink} variant="secondary" target="_blank" rel="noreferrer">
										{t("docs.docs")}
										<ArrowUpRight aria-hidden="true" />
									</Badge>
								{/if}
								{#if apiLink}
									<Badge href={apiLink} variant="secondary" target="_blank" rel="noreferrer">
										{t("docs.apiReference")}
										<ArrowUpRight aria-hidden="true" />
									</Badge>
								{/if}
								{#if source}
									{#key page.url.pathname}
										<ComponentCodeViewer item={source} allowSidebar={true} />
									{/key}
								{/if}
							</div>
						{/if}
					</div>
				{/if}

				<div class="w-full flex-1 pb-16 *:data-[slot=alert]:first:mt-0 sm:pb-0">
					{#if isFormsGuide}
						<FrameworkUsage {slug}><Markdown viewerData={data.viewerData} /></FrameworkUsage>
					{:else}
						<Markdown viewerData={data.viewerData} />
					{/if}
				</div>
				{#if !isChangelog && !wide}
					<div class="hidden h-16 w-full items-center gap-2 px-4 sm:flex sm:px-0" data-llm-ignore>
						{#if neighbors.previous}
							<Button
								size="sm"
								variant="secondary"
								class="shadow-none"
								href={neighbors.previous.href}
							>
								<ArrowLeftIcon />
								{neighbors.previous.title}
							</Button>
						{/if}
						{#if neighbors.next}
							<Button
								size="sm"
								variant="secondary"
								class="ml-auto shadow-none"
								href={neighbors.next.href}
							>
								{neighbors.next.title}
								<ArrowRightIcon />
							</Button>
						{/if}
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
