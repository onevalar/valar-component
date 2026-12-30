<script lang="ts">
	import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import Lock from "@lucide/svelte/icons/lock";
	import Reset from "@lucide/svelte/icons/rotate-ccw";
	import Search from "@lucide/svelte/icons/search";
	import X from "@lucide/svelte/icons/x";
	import { tick } from "svelte";
	import { SvelteMap } from "svelte/reactivity";
	import * as Accordion from "$lib/registry/ui/accordion/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Choice from "./studio/choice.svelte";
	import NumberControl from "./studio/number-control.svelte";
	import { wb } from "./copy.js";
	import { oklchToHex } from "./token-overrides.js";
	import type { TunerParameter, TunerValues } from "./tuner.js";
	import type { Snippet } from "svelte";

	let {
		historyButtons,
		group,
		parameters,
		values,
		baseline,
		component,
		container,
		tokens,
		swatches,
		tokensHref,
		onchange,
		onreset,
		onresetall,
	}: {
		historyButtons: Snippet;
		group: string;
		parameters: readonly TunerParameter[];
		values: TunerValues;
		baseline: TunerValues;
		component: string;
		container: HTMLElement | null;
		tokens: readonly { name: string; label: string; value: string }[];
		swatches: Record<string, string>;
		tokensHref: string;
		onchange: (values: TunerValues) => void;
		onreset: (key: string) => void;
		onresetall: () => void;
	} = $props();

	let search = $state(false);
	let query = $state("");
	let searchButton = $state<HTMLButtonElement | HTMLAnchorElement | null>(null);
	let searchField = $state<HTMLInputElement | null>(null);
	let opened = $state("");
	let accordion = $state<HTMLElement | null>(null);
	// Closing the previous accordion panel changes the new heading's position during
	// the height animation. Scroll just the inspector and only if its contents clip.
	async function showSection(label: string) {
		if (!label) return;
		await tick();
		if (opened !== label || !accordion) return;
		const heading = accordion.querySelector<HTMLElement>(
			'[data-slot="accordion-trigger"][aria-expanded="true"]'
		);
		const viewport = accordion.closest<HTMLElement>('[data-slot="scroll-area-viewport"]');
		if (!heading || !viewport) return;
		const animations = [...accordion.querySelectorAll('[data-slot="accordion-content"]')].flatMap(
			(panel) => panel.getAnimations()
		);
		const align = () => {
			if (!heading.isConnected || opened !== label) return;
			const rect = heading.getBoundingClientRect();
			const y = rect.top - viewport.getBoundingClientRect().top;
			const last = Math.max(8, viewport.clientHeight - rect.height - 72);
			if (y < 8 || y > last) viewport.scrollTop += y - Math.max(8, Math.min(y, last));
			if (animations.some((a) => a.playState === "running")) requestAnimationFrame(align);
		};
		align();
	}
	const searchable = $derived(parameters.some((p) => p.section));
	const text = $derived(query.trim().toLowerCase());
	const matching = $derived(
		text
			? parameters.filter((p) =>
					[p.key, p.label, p.en, p.section, p.sectionEn].join(" ").toLowerCase().includes(text)
				)
			: parameters
	);
	const common = $derived(matching.filter((p) => !p.section));
	async function toggleSearch() {
		search = !search;
		query = "";
		await tick();
		if (search) searchField?.focus();
		else searchButton?.focus();
	}
	// A size or variant is already selected in the Button inspector. Keep complete
	// names for search, screen readers, version differences and reset actions.
	function caption(label: string) {
		return component === "button" && !text ? label.replace(/^[^·]+ · /, "") : label;
	}
	const sections = $derived.by(() => {
		const groups = new SvelteMap<string, TunerParameter[]>();
		for (const p of matching) {
			if (!p.section || (p.when && !p.when.slice(1).includes(String(values[p.when[0]])))) continue;
			if (!groups.has(p.section)) groups.set(p.section, []);
			groups.get(p.section)!.push(p);
		}
		return [...groups].map(([label, items]) => ({ label, heading: caption(label), items }));
	});
	const edited = $derived(Object.keys(values).some((key) => values[key] !== baseline[key]));
	// A translated label may contain more context than just its unit. Keep that context intact.
	const trailingUnit = /[（(](px|%|ms|s|°|fps|svh)[）)]$/;
	function readout(value: string): string {
		if (/^(oklch|#|rgb|hsl)/i.test(value)) return oklchToHex(value)?.toUpperCase() ?? value;
		if (/^\d+(?:\.\d+)?rem$/i.test(value))
			return Number((Number.parseFloat(value) * 16).toFixed(2)) + "px";
		return value || wb("默认", "Default");
	}
</script>

{#snippet dial(parameter: TunerParameter)}
	{@const key = parameter.key}
	{@const label = parameter.label}
	{@const changed = values[key] !== baseline[key]}
	<div
		data-component-parameter={key}
		data-changed={changed || undefined}
		class={["grid min-w-0 gap-1.5", searchable && "compact-row"]}
	>
		<div class="flex min-h-6 min-w-0 items-center gap-1.5">
			{#if changed && !searchable}<span
					class="size-1.5 shrink-0 rounded-full bg-primary"
					aria-label={wb("已修改", "Modified")}
				></span>{/if}
			<span class="min-w-0 flex-1 text-[13px] leading-snug [overflow-wrap:anywhere]"
				>{caption(label).replace(trailingUnit, "").trim()}</span
			>
			{#if changed}
				<Button
					size="icon-xs"
					variant="ghost"
					class={searchable ? "shrink-0 text-primary" : "text-muted-foreground"}
					aria-label={wb("重置", "Reset ") + label}
					title={wb("恢复至 ", "Restore ") + baseline[key]}
					onclick={() => onreset(key)}><Reset class="size-3" /></Button
				>
			{/if}
		</div>
		{#if parameter.kind === "number"}
			{@const limits = parameter.bounds?.(values)}
			<NumberControl
				compact={searchable}
				{label}
				value={Number(values[key])}
				min={limits?.min ?? parameter.min}
				max={limits?.max ?? parameter.max}
				step={parameter.step}
				unit={trailingUnit.exec(label)?.[1]}
				onedit={(next) => onchange({ [key]: next })}
			/>
			{#if limits?.min && values[key] === limits.min && limits.min > parameter.min}
				<p class="col-span-full text-xs leading-normal text-muted-foreground">
					{wb("根据当前内容，最小高度为 ", "Minimum height for this content is ")}{limits.min} px
				</p>
			{/if}
		{:else}
			<Choice
				{container}
				label={label +
					" " +
					(parameter.options.find((o) => o.value === values[key])?.label ?? values[key])}
				class="w-full min-w-0 [&_[data-slot=select-value]]:truncate"
				value={String(values[key])}
				{swatches}
				items={parameter.section && baseline[key] !== "style"
					? parameter.options.filter((o) => o.value !== "style")
					: parameter.options}
				onselect={(next) => onchange({ [key]: next })}
			/>
		{/if}
		{#if parameter.note}<p class="col-span-full text-xs leading-[1.5] text-muted-foreground">
				{parameter.note}
			</p>{/if}
	</div>
{/snippet}

<div
	class={["grid min-w-0", searchable ? "inspector gap-2.5" : "gap-4"]}
	data-testid={`${component}-dials`}
	data-valar-dials
>
	<div class="flex min-h-6 items-center justify-between gap-2">
		<h2 class="mr-auto min-w-0 text-sm font-semibold">{group}</h2>
		{#if searchable}
			<Button
				bind:ref={searchButton}
				size="icon-xs"
				variant="ghost"
				class="text-muted-foreground"
				aria-expanded={search}
				aria-label={search
					? wb("关闭参数搜索", "Close parameter search")
					: wb("查找参数", "Find a parameter")}
				title={search
					? wb("关闭参数搜索", "Close parameter search")
					: wb("查找参数", "Find a parameter")}
				onclick={toggleSearch}
			>
				{#if search}<X />{:else}<Search />{/if}
			</Button>
		{/if}
		<div class="flex shrink-0 min-[540px]:hidden">{@render historyButtons()}</div>
		{#if edited}
			<Button
				size="xs"
				variant="ghost"
				class="text-muted-foreground"
				aria-label={wb("重置组件参数", "Reset component parameters")}
				onclick={onresetall}
			>
				<Reset />{wb("重置", "Reset")}
			</Button>
		{/if}
	</div>
	{#if search}
		<Input
			bind:ref={searchField}
			data-parameter-search
			type="text"
			aria-label={wb("搜索当前参数", "Search current parameters")}
			placeholder={wb("在当前可用参数中查找", "Search available parameters")}
			bind:value={query}
			onkeydown={(e) => {
				if (e.key === "Escape" && !e.isComposing) {
					e.stopPropagation();
					e.preventDefault();
					toggleSearch();
				}
			}}
		/>
		{#if text && !common.length && !sections.length}
			<p role="status" class="text-xs text-muted-foreground">
				{wb("当前模式下没有匹配的参数", "No matching parameters in this mode")}
			</p>
		{/if}
	{/if}
	{#each common as parameter (parameter.key)}
		{@render dial(parameter)}
	{/each}
	{#if sections.length}
		{#if text}
			<div class="divide-y border-y" data-design-groups>
				{#each sections as section (section.label)}
					<section data-design-section={section.label}>
						<h3 class="py-2 text-[13px] font-medium">{section.label}</h3>
						{@render fields(section)}
					</section>
				{/each}
			</div>
		{:else}
			<Accordion.Root
				type="single"
				bind:value={opened}
				bind:ref={accordion}
				onValueChange={showSection}
				class="mt-1 min-w-0 border-y"
				data-design-groups
			>
				{#each sections as section (section.label)}
					{@const modified = section.items.filter((p) => values[p.key] !== baseline[p.key])}
					<Accordion.Item
						class="min-w-0 border-0 bg-transparent p-0"
						data-design-section={section.label}
						value={section.heading}
					>
						<Accordion.Trigger
							class="min-h-8 min-w-0 cursor-pointer items-center gap-2 rounded-md px-1 py-1.5 text-left text-[13px] font-medium hover:bg-muted/60 hover:no-underline focus-visible:bg-muted [&_svg]:size-3.5 [&_svg]:text-muted-foreground"
							aria-label={section.label}
						>
							<span class="min-w-0 flex-1">{section.heading}</span>
							{#if modified.length}<span
									class="size-1.5 shrink-0 rounded-full bg-primary"
									aria-label={wb("已修改", "Modified")}
								></span>{/if}
						</Accordion.Trigger>
						<Accordion.Content class="p-0 text-foreground">
							{@render fields(section, modified)}
						</Accordion.Content>
					</Accordion.Item>
				{/each}
			</Accordion.Root>
		{/if}
	{/if}
</div>

{#snippet fields(
	section: { label: string; items: TunerParameter[] },
	modified: TunerParameter[] = []
)}
	<div class="grid min-w-0 gap-2.5 pt-1 pb-4">
		{#each section.items as parameter (parameter.key)}
			{@render dial(parameter)}
		{/each}
		{#if modified.length}
			<Button
				size="xs"
				variant="ghost"
				class="justify-self-end text-muted-foreground"
				aria-label={wb("重置", "Reset ") + section.label}
				onclick={() => onchange(Object.fromEntries(modified.map((p) => [p.key, baseline[p.key]!])))}
				><Reset />{wb("重置这组", "Reset section")}</Button
			>
		{/if}
	</div>
{/snippet}

{#snippet themeLink()}
	<a
		href={tokensHref}
		target="_blank"
		rel="noopener"
		title={wb("在新标签页打开主题设计", "Open Theme Studio in a new tab")}
		aria-label={wb("全局设计规范页", "global design guidelines page")}
		class="inline-flex items-center gap-1 rounded-sm font-medium text-muted-foreground underline-offset-2 outline-none hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
	>
		{wb("主题设计", "Theme Studio")}<ArrowUpRight class="size-3.5" />
	</a>
{/snippet}
{#snippet tokenList()}
	<dl class="grid min-w-0 gap-2">
		{#each tokens as token (token.name)}
			{@const text = readout(token.value)}
			<div
				class="flex min-w-0 items-center justify-between gap-3 text-xs leading-5 text-muted-foreground"
				data-token-name={token.name}
				title={token.name + " · " + token.value}
			>
				<dt>{token.label}</dt>
				<dd
					class="flex max-w-[58%] min-w-0 items-center gap-1.5 text-right text-[11.5px] break-words tabular-nums"
				>
					{#if /^(oklch|#|rgb|hsl)/i.test(token.value)}
						<span class="size-3.5 shrink-0 rounded-[4px] border" style:background={token.value}
						></span>
					{/if}
					<span class="min-w-0 [overflow-wrap:anywhere]">{text}</span>
				</dd>
			</div>
		{/each}
	</dl>
{/snippet}
{#if tokens.length && !text}
	<section
		aria-label={wb("全局规范（只读）", "Global tokens (read-only)")}
		class={["grid min-w-0 gap-3", !searchable && "border-t pt-4"]}
	>
		{#if searchable}
			<Collapsible.Root class="min-w-0">
				<div class="flex flex-wrap items-center justify-between gap-2 text-xs">
					<Collapsible.Trigger
						type="button"
						class="group flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md px-1 text-muted-foreground hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground"
					>
						<Lock class="size-3" />{wb("继承全局", "Inherited tokens")}<ChevronRight
							class="size-3.5 group-aria-expanded:rotate-90"
						/>
					</Collapsible.Trigger>
					{@render themeLink()}
				</div>
				<Collapsible.Content><div class="pt-2">{@render tokenList()}</div></Collapsible.Content>
			</Collapsible.Root>
		{:else}
			<div class="flex flex-wrap items-center justify-between gap-2 text-xs">
				<span class="inline-flex items-center gap-1.5 text-muted-foreground">
					<Lock class="size-3" />{wb("继承全局", "Inherited")}
				</span>
				{@render themeLink()}
			</div>
			{@render tokenList()}
		{/if}
	</section>
{/if}

<style>
	.inspector {
		container-type: inline-size;
	}
	@container (min-width: 260px) {
		.compact-row {
			grid-template-columns: minmax(0, 39%) minmax(0, 1fr);
			align-items: center;
			column-gap: 8px;
		}
	}
</style>
