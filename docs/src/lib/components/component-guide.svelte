<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import { toast } from "svelte-sonner";
	import { getComponentInfos } from "$lib/agent/knowledge.js";
	import { isPublishedBasicComponent } from "$lib/basic-component-visibility.js";
	import {
		buildComponentAiSpec,
		buildGuideSections,
		loadComponentGuideData,
		type GuideSectionItem,
	} from "$lib/component-ai-spec.js";
	import { copyText } from "$lib/hooks/use-clipboard.svelte.js";
	import { localizeHref, type Locale } from "$lib/i18n/config.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Skeleton } from "$lib/registry/ui/skeleton/index.js";
	import Markdown from "./markdown/markdown.svelte";

	/**
	 * The "how to choose and use it" page of a component: when to use it, when not to, the design
	 * rules the assistant is given, accessibility and responsive notes, and the docs prose without
	 * install steps or code. The rules and card texts are the same ones the assistant reads, so
	 * a wrong answer from it can be traced to a line shown here.
	 */
	let {
		slug,
		title,
		description,
		sourceDir,
		locale,
		review,
	}: {
		slug: string;
		title?: string;
		description?: string;
		sourceDir: "components" | "ai-elements";
		locale: Locale;
		review: GuideSectionItem | null;
	} = $props();

	let copyingAiSpec = $state(false);
	const info = $derived(
		sourceDir === "components"
			? getComponentInfos(locale).find((item) => item.slug === slug)
			: undefined
	);
	const relatedSlugs = $derived(info?.related.filter(isPublishedBasicComponent) ?? []);
	const titles = $derived(
		new Map(getComponentInfos(locale).map((item) => [item.slug, item.title]))
	);

	const loaded = $derived(loadComponentGuideData({ slug, sourceDir, locale }));

	async function copyAiSpec() {
		if (copyingAiSpec) return;
		copyingAiSpec = true;
		try {
			const spec = await buildComponentAiSpec({
				review,
				slug,
				title: title || info?.title || slug,
				description: description || info?.description,
				sourceDir,
				locale,
			});
			const result = await copyText(spec);
			if (result === "success") {
				toast.success(locale === "zh" ? "已复制 AI 组件规范" : "Copied AI component spec");
			} else {
				toast.error(locale === "zh" ? "复制失败，请手动复制" : "Copy failed");
			}
		} finally {
			copyingAiSpec = false;
		}
	}
</script>

{#await loaded}
	<Skeleton class="h-64 rounded-xl" />
{:then { prose, rules }}
	{@const all = buildGuideSections({ review, info, titles, rules, prose })}
	<div class="flex flex-col gap-6">
		<div
			class="flex flex-wrap items-center justify-between gap-3 rounded-xl border-[0.5px] border-border bg-muted/40 px-4 py-3"
			data-llm-ignore
		>
			<p class="text-xs text-muted-foreground sm:text-sm">
				{locale === "zh"
					? "本页的设计说明与准则可直接复制，作为 AI 助手使用该组件的规范依据。"
					: "Copy these guidelines and rules as a ready-to-paste specification for AI assistants."}
			</p>
			<Button
				variant="outline"
				size="sm"
				class="shrink-0"
				disabled={copyingAiSpec}
				onclick={copyAiSpec}
			>
				<CopyIcon aria-hidden="true" />
				{locale === "zh" ? "复制 AI 组件规范" : "Copy AI Spec"}
			</Button>
		</div>

		<div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_11rem]">
			<div class="flex min-w-0 flex-col gap-8">
				{#each all as item (item.id)}
					<section id={item.id} class="flex scroll-mt-24 flex-col gap-2">
						<h2 class="text-lg font-semibold">{item.title}</h2>
						<Markdown content={item.body} class="text-sm" />
					</section>
				{:else}
					<p class="text-sm text-muted-foreground">
						{locale === "zh" ? "这个组件还没有说明。" : "No guide notes for this component yet."}
					</p>
				{/each}
				{#if relatedSlugs.length}
					<section class="flex flex-col gap-2">
						<h2 class="text-lg font-semibold">{locale === "zh" ? "相关组件" : "Related components"}</h2>
						<div class="flex flex-wrap gap-2">
							{#each relatedSlugs as related (related)}
								<Button
									variant="outline"
									size="sm"
									href={localizeHref(`/docs/components/${related}`, locale)}
								>
									{titles.get(related) ?? related}
								</Button>
							{/each}
						</div>
					</section>
				{/if}
			</div>
			{#if all.length > 1}
				<nav
					aria-label={locale === "zh" ? "本页内容" : "On this page"}
					class="sticky top-16 hidden h-fit flex-col lg:flex"
				>
					{#each all as item (item.id)}
						<Button href="#{item.id}" variant="ghost" size="sm" class="justify-start">
							<span class="truncate">{item.title}</span>
						</Button>
					{/each}
				</nav>
			{/if}
		</div>
	</div>
{/await}
