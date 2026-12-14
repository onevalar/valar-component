<script lang="ts">
	import {
		Accordion,
		AccordionContent,
		AccordionItem,
		AccordionTrigger,
	} from "@valar/svelte-ui/accordion";
	import { Button } from "@valar/svelte-ui/button";
	import { Input } from "@valar/svelte-ui/input";
	import {
		type FaqEntry,
		getInitialFaqOpenId,
		matchesFaqQuery,
		resolveFaqOpenId,
		splitHighlight,
	} from "../../../groups/content/data";

	let {
		items,
		value = undefined,
		defaultValue = undefined,
		defaultOpenId = undefined,
		defaultOpenFirst = false,
		filter = undefined,
		hideSearch = false,
		searchPlaceholder = "搜索问答（如 token、键盘）…",
		emptyMessage = "暂无问答条目。",
		noResultsMessage = "没有匹配的问答。",
		onOpenChange,
		onQueryChange,
	}: {
		items: FaqEntry[];
		value?: string | null;
		defaultValue?: string | null;
		defaultOpenId?: string;
		defaultOpenFirst?: boolean;
		filter?: (item: FaqEntry, query: string) => boolean;
		hideSearch?: boolean;
		searchPlaceholder?: string;
		emptyMessage?: string;
		noResultsMessage?: string;
		onOpenChange?: (openId: string | null) => void;
		onQueryChange?: (query: string) => void;
	} = $props();

	let inputEl: HTMLInputElement | null = $state(null);
	let query = $state("");
	let uncontrolledOpenId = $state<string | null>(null);
	let initialized = false;
	let wasSearching = false;

	const isControlled = $derived(value !== undefined);
	const initialOpen = $derived(
		getInitialFaqOpenId(items, defaultValue, defaultOpenId, defaultOpenFirst),
	);

	$effect.pre(() => {
		if (!initialized) {
			initialized = true;
			uncontrolledOpenId = initialOpen;
		}
	});

	const openId = $derived(isControlled ? (value ?? null) : uncontrolledOpenId);
	const searchActive = $derived(!hideSearch && query.trim().length > 0);
	const visibleItems = $derived(
		searchActive
			? items.filter((item) => (filter ? filter(item, query) : matchesFaqQuery(item, query)))
			: items,
	);
	const accordionOpenId = $derived(
		resolveFaqOpenId(openId, visibleItems, searchActive, isControlled),
	);

	$effect(() => {
		if (isControlled || hideSearch) return;
		if (searchActive) {
			wasSearching = true;
			if (accordionOpenId !== uncontrolledOpenId) {
				uncontrolledOpenId = accordionOpenId;
				onOpenChange?.(accordionOpenId);
			}
			return;
		}
		if (wasSearching) {
			wasSearching = false;
			const restored = getInitialFaqOpenId(items, defaultValue, defaultOpenId, defaultOpenFirst);
			uncontrolledOpenId = restored;
			onOpenChange?.(restored);
			return;
		}
		if (uncontrolledOpenId && !items.some((item) => item.id === uncontrolledOpenId && !item.disabled)) {
			uncontrolledOpenId = null;
			onOpenChange?.(null);
		}
	});

	function updateQuery(next: string) {
		query = next;
		onQueryChange?.(next);
	}

	function handleAccordionChange(next: string) {
		const resolved = next || null;
		if (!isControlled) {
			uncontrolledOpenId = resolved;
		}
		onOpenChange?.(resolved);
	}
</script>

<div class="vc-faq">
	{#if !hideSearch}
		<div class="vc-faq-search">
			<Input
				aria-label={searchPlaceholder}
				bind:ref={inputEl}
				class="vc-faq-input vc-focus"
				oninput={(e) => updateQuery(e.currentTarget.value)}
				onkeydown={(e) => {
					if (e.key === "Escape" && query) {
						e.preventDefault();
						updateQuery("");
					}
				}}
				placeholder={searchPlaceholder}
				type="search"
				value={query}
			/>
			{#if query}
				<Button
					aria-label="清空搜索"
					class="vc-faq-clear vc-focus"
					onclick={() => {
						updateQuery("");
						inputEl?.focus();
					}}
					size="icon-xs"
					type="button"
					variant="ghost"
				>
					×
				</Button>
			{/if}
		</div>
	{/if}

	<output aria-live="polite" class="vc-sr-only">
		{searchActive ? `共找到 ${visibleItems.length} 条匹配问答` : ""}
	</output>

	{#if visibleItems.length === 0}
		<div class="vc-faq-empty">{searchActive ? noResultsMessage : emptyMessage}</div>
	{:else}
		<Accordion
			aria-label="常见问题"
			class="vc-faq-list"
			onValueChange={handleAccordionChange}
			type="single"
			value={accordionOpenId ?? ""}
		>
			{#each visibleItems as item (item.id)}
				<AccordionItem class="vc-faq-item" disabled={item.disabled} value={item.id}>
					<AccordionTrigger class="vc-faq-trigger vc-focus">
						<span>
							{#each splitHighlight(item.question, query) as seg, i (i)}
								{#if seg.match}
									<mark class="vc-faq-mark">{seg.text}</mark>
								{:else}
									{seg.text}
								{/if}
							{/each}
						</span>
						<svg
							aria-hidden="true"
							class="vc-faq-chevron"
							fill="none"
							stroke="currentColor"
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							viewBox="0 0 24 24"
						>
							<path d="m6 9 6 6 6-6" />
						</svg>
					</AccordionTrigger>
					<AccordionContent class="vc-faq-answer-text">
						{#each splitHighlight(item.answer, query) as seg, i (i)}
							{#if seg.match}
								<mark class="vc-faq-mark">{seg.text}</mark>
							{:else}
								{seg.text}
							{/if}
						{/each}
					</AccordionContent>
				</AccordionItem>
			{/each}
		</Accordion>
	{/if}
</div>
