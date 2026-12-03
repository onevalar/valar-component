<script lang="ts">
	import { browser } from "$app/environment";
	import { goto } from "$app/navigation";
	import { page } from "$app/state";
	import SlidersHorizontalIcon from "@lucide/svelte/icons/sliders-horizontal";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import DesignSpecOverview from "$lib/components/design-spec-overview.svelte";
	import Metadata from "$lib/components/metadata.svelte";
	import TokenEditor from "$lib/features/workbench/token-editor.svelte";
	import { localeFromPathname } from "$lib/i18n/config.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const locale = $derived(localeFromPathname(page.url.pathname));
	const zh = $derived(locale === "zh");
	const title = $derived(zh ? "设计规范" : "Design System");
	const description = $derived(
		zh
			? "统一定义 Valar 的色彩语义、排版字号、圆角尺寸、焦点反馈与动效准则。"
			: "Shared color semantics, typography scale, control geometry, focus rules, and motion guidelines."
	);

	let tab = $state<"colors" | "sizing" | "motion" | "ai">("colors");
	let editorOpen = $state(false);
	let openButton = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!browser) return;
		if (page.url.searchParams.get("edit") === "tokens") {
			editorOpen = true;
		}
	});

	function handleEditorClose() {
		if (!browser) return;
		if (page.url.searchParams.has("edit")) {
			const url = new URL(page.url);
			url.searchParams.delete("edit");
			void goto(url, { replaceState: true, keepFocus: true, noScroll: true });
		}
	}
</script>

<Metadata {title} {description} />

<div id="themes" class="mx-auto w-full max-w-5xl px-4 py-6 md:px-6 lg:py-8">
	<Tabs.Root bind:value={tab} class="gap-0">
		<div class="flex flex-wrap items-start justify-between gap-4 pb-5">
			<div class="flex min-w-0 flex-1 flex-col gap-1.5">
				<h1 class="text-3xl font-semibold tracking-tight">{title}</h1>
				<p class="max-w-2xl text-sm text-muted-foreground sm:text-base">{description}</p>
			</div>
			<Button
				variant="outline"
				size="sm"
				class="shrink-0"
				bind:ref={openButton}
				onclick={() => (editorOpen = true)}
			>
				<SlidersHorizontalIcon aria-hidden="true" />
				{zh ? "全局样式调节器" : "Global style tuner"}
			</Button>
		</div>

		<div
			class="sticky top-0 z-20 -mx-4 mb-6 border-b-[0.5px] border-border bg-background/95 px-4 backdrop-blur-xs md:-mx-6 md:px-6"
		>
			<Tabs.List
				variant="line"
				class="-mb-[0.5px] h-11 w-full justify-start gap-6 rounded-none p-0 group-data-horizontal/tabs:h-11 group-data-horizontal/tabs:py-0"
			>
				<Tabs.Trigger
					value="colors"
					class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
				>
					{zh ? "色彩体系" : "Colors"}
				</Tabs.Trigger>
				<Tabs.Trigger
					value="sizing"
					class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
				>
					{zh ? "排版与尺寸" : "Typography & Sizing"}
				</Tabs.Trigger>
				<Tabs.Trigger
					value="motion"
					class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
				>
					{zh ? "焦点与动效" : "Focus & Motion"}
				</Tabs.Trigger>
				<Tabs.Trigger
					value="ai"
					class="flex-none rounded-none border-0 px-0.5 py-2.5 text-sm font-medium after:bottom-0 after:h-0.5"
				>
					{zh ? "AI 设计准则" : "AI Guidelines"}
				</Tabs.Trigger>
			</Tabs.List>
		</div>

		<Tabs.Content value="colors">
			<DesignSpecOverview section="colors" />
		</Tabs.Content>
		<Tabs.Content value="sizing">
			<DesignSpecOverview section="sizing" />
		</Tabs.Content>
		<Tabs.Content value="motion">
			<DesignSpecOverview section="motion" />
		</Tabs.Content>
		<Tabs.Content value="ai">
			<DesignSpecOverview section="ai" />
		</Tabs.Content>
	</Tabs.Root>
</div>

<TokenEditor bind:open={editorOpen} {openButton} onClose={handleEditorClose} />
