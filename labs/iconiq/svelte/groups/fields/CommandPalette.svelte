<script lang="ts">
	import { tick, untrack } from "svelte";
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import { Kbd as ValarKbd } from "@valar/svelte-ui/kbd";
	import { commandKey, firstEnabledIndex, paletteShortcut } from "../../../groups/fields/command-keys";
	import {
		ASYNC_COMMAND_RESULTS,
		groupByKey,
		matchesFuzzyQuery,
		type CommandItemData,
	} from "../../../groups/fields/data";

	let {
		items,
		defaultOpen = false,
		placeholder = "搜索命令或输入 val…",
		emptyMessage = "未找到匹配命令",
		onOpenChange,
		onSelect,
		onNavigate,
	}: {
		items: CommandItemData[];
		defaultOpen?: boolean;
		placeholder?: string;
		emptyMessage?: string;
		onOpenChange?: (open: boolean) => void;
		onSelect?: (item: CommandItemData) => void;
		onNavigate?: (href: string, item: CommandItemData) => void;
	} = $props();

	const id = $props.id();
	const listId = `${id}-list`;
	let inputEl = $state<HTMLInputElement | null>(null);
	let triggerEl: HTMLButtonElement | undefined;

	let open = $state(untrack(() => defaultOpen));
	let query = $state("");
	let recent = $state<CommandItemData[]>([]);
	let asyncItems = $state<CommandItemData[]>([]);
	let loading = $state(false);
	let activeIndex = $state(0);

	function setOpenState(next: boolean) {
		if (next) activeIndex = firstEnabledIndex(flat);
		open = next;
		onOpenChange?.(next);
		if (!next) {
			query = "";
			tick().then(() => triggerEl?.focus());
		}
	}

	$effect(() => {
		const onGlobalKey = (e: KeyboardEvent) => {
			paletteShortcut(e, inputEl, setOpenState);
		};
		window.addEventListener("keydown", onGlobalKey);
		return () => window.removeEventListener("keydown", onGlobalKey);
	});

	$effect(() => {
		if (open) tick().then(() => inputEl?.focus());
	});

	$effect(() => {
		const q = query.trim();
		if (!open || !q || items.length === 0) {
			asyncItems = [];
			loading = false;
			return;
		}
		loading = true;
		const timer = setTimeout(() => {
			asyncItems = ASYNC_COMMAND_RESULTS.filter((r) =>
				matchesFuzzyQuery(q, r.label, r.description, ...(r.keywords ?? []))
			);
			loading = false;
		}, 120);
		return () => clearTimeout(timer);
	});

	const sections = $derived.by(() => {
		const result: Array<{ group: string; items: CommandItemData[] }> = [];
		const q = query.trim();
		if (!q && recent.length) {
			result.push({ group: "最近使用", items: recent });
		}
		const matched = items.filter((item) =>
			(q || !recent.some((r) => r.id === item.id)) &&
			matchesFuzzyQuery(q, item.label, item.description, item.group, ...(item.keywords ?? []))
		);
		for (const g of groupByKey(matched, (i) => i.group)) {
			result.push({ group: g.group ?? "命令", items: g.items });
		}
		if (asyncItems.length) {
			result.push({ group: "检索结果", items: asyncItems });
		}
		return result;
	});

	const flat = $derived(sections.flatMap((s) => s.items));

	$effect(() => {
		const item = flat[activeIndex];
		if (!item || item.disabled) activeIndex = firstEnabledIndex(flat);
	});

	function runItem(item: CommandItemData) {
		if (item.disabled) return;
		recent = [item, ...recent.filter((r) => r.id !== item.id)].slice(0, 3);
		if (item.href) onNavigate?.(item.href, item);
		onSelect?.(item);
		setOpenState(false);
	}

	function onKeyDown(e: KeyboardEvent) {
		if (!loading) activeIndex = commandKey(e, flat, activeIndex, listId, runItem);
	}
</script>

<div class="vlf-stage" style="align-items: center">
	<button
		bind:this={triggerEl}
		type="button"
		class="vlf-trigger"
		style="max-width: 260px"
		aria-haspopup="dialog"
		aria-expanded={open}
		onclick={() => setOpenState(true)}
	>
		<span>打开命令面板</span>
		<ValarKbd appearance="compact">⌘K</ValarKbd>
	</button>

	{#if open}
		<div
			class="vlf-cmd-backdrop"
			role="presentation"
			onmousedown={(e) => {
				if (e.target === e.currentTarget) setOpenState(false);
			}}
		>
			<div class="vlf-cmd-dialog" role="dialog" aria-modal="true" aria-label="命令面板">
				<div class="vlf-cmd-head">
					<ValarInput
						bind:ref={inputEl}
						type="text"
						role="combobox"
						aria-label="搜索命令"
						aria-autocomplete="list"
						aria-haspopup="listbox"
						aria-expanded={true}
						aria-controls={listId}
						aria-activedescendant={activeIndex >= 0 && flat[activeIndex] && !flat[activeIndex].disabled ? `${listId}-opt-${activeIndex}` : undefined}
						class="vlf-input"
						{placeholder}
						bind:value={
							() => query,
							(next) => {
								query = String(next ?? "");
								activeIndex = 0;
							}
						}
						onkeydown={onKeyDown}
					/>
					<button
						type="button"
						class="vlf-icon-btn"
						aria-label="关闭命令面板"
						onclick={() => setOpenState(false)}
					>
						×
					</button>
				</div>

				<div id={listId} class="vlf-list" role="listbox" aria-label="命令列表" aria-busy={loading || undefined}>
					{#if loading}
						<div class="vlf-empty" role="status">检索中…</div>
					{:else if flat.length === 0}
						<div class="vlf-empty" role="status">{emptyMessage}</div>
					{:else}
						{#each sections as sec (sec.group)}
							<div role="group" aria-label={sec.group}>
								<div class="vlf-group-label">{sec.group}</div>
								{#each sec.items as item (`${sec.group}-${item.id}`)}
									{@const idx = flat.indexOf(item)}
									<div
										id={`${listId}-opt-${idx}`}
										role="option"
										tabindex={-1}
										aria-selected={idx === activeIndex && !item.disabled}
										aria-disabled={item.disabled || undefined}
										class="vlf-option"
										data-active={idx === activeIndex && !item.disabled ? "true" : undefined}
										onmousemove={() => !item.disabled && (activeIndex = idx)}
										onmousedown={(e) => {
											e.preventDefault();
											runItem(item);
										}}
									>
										<div class="vlf-option-main">
											<span>{item.label}</span>
											{#if item.description}
												<span class="vlf-option-desc">{item.description}</span>
											{/if}
										</div>
										{#if item.shortcut}
											<ValarKbd appearance="compact">{item.shortcut}</ValarKbd>
										{/if}
									</div>
								{/each}
							</div>
						{/each}
					{/if}
				</div>

				<div class="vlf-cmd-foot">
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">↑↓</ValarKbd>移动</span>
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">↵</ValarKbd>执行</span>
					<span class="vlf-cmd-hint"><ValarKbd appearance="compact">esc</ValarKbd>关闭</span>
				</div>
			</div>
		</div>
	{/if}
</div>
