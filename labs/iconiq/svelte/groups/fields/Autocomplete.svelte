<script lang="ts">
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import { Label as ValarLabel } from "@valar/svelte-ui/label";
	import {
		filterAutocompleteOptions,
		groupByKey,
		type AutocompleteOption,
	} from "../../../groups/fields/data";
	import { isComposing } from "../../../keyboard";

	let {
		options,
		value = $bindable(""),
		label = "快速搜索",
		placeholder = "输入页面或 Token 名称…",
		emptyMessage = "没有匹配项",
		disabled = false,
		showClear = true,
		showTrigger = true,
		onValueChange,
		onSelect,
	}: {
		options: AutocompleteOption[];
		value?: string;
		label?: string;
		placeholder?: string;
		emptyMessage?: string;
		disabled?: boolean;
		showClear?: boolean;
		showTrigger?: boolean;
		onValueChange?: (value: string) => void;
		onSelect?: (option: AutocompleteOption) => void;
	} = $props();

	const id = $props.id();
	const listId = `${id}-list`;
	let rootEl: HTMLDivElement | undefined;
	let inputEl = $state<HTMLInputElement | null>(null);
	let open = $state(false);
	let activeIndex = $state(0);
	let suppressFocusOpen = false;

	const filtered = $derived(filterAutocompleteOptions(options, value));
	const groups = $derived(groupByKey(filtered, (o) => o.group));
	const flat = $derived(groups.flatMap((g) => g.items));

	$effect(() => {
		if (!flat.length) activeIndex = 0;
		else if (activeIndex >= flat.length) activeIndex = flat.length - 1;
	});

	$effect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (!rootEl?.contains(e.target as Node)) open = false;
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	});

	function updateValue(next: string) {
		value = next;
		onValueChange?.(next);
	}

	function handleFocusOut(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (!next || !rootEl?.contains(next)) open = false;
	}

	function pick(option: AutocompleteOption) {
		updateValue(option.label);
		onSelect?.(option);
		open = false;
		suppressFocusOpen = true;
		inputEl?.focus();
		suppressFocusOpen = false;
	}

	function scrollActive(idx: number) {
		document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
	}

	function onKeyDown(e: KeyboardEvent) {
		if (disabled || isComposing(e)) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!open) {
				open = true;
				activeIndex = 0;
			} else if (flat.length) {
				activeIndex = (activeIndex + 1) % flat.length;
				scrollActive(activeIndex);
			}
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!open) {
				open = true;
				activeIndex = Math.max(0, flat.length - 1);
			} else if (flat.length) {
				activeIndex = (activeIndex - 1 + flat.length) % flat.length;
				scrollActive(activeIndex);
			}
		} else if (e.key === "Home" && open && flat.length) {
			e.preventDefault();
			activeIndex = 0;
			scrollActive(0);
		} else if (e.key === "End" && open && flat.length) {
			e.preventDefault();
			activeIndex = flat.length - 1;
			scrollActive(activeIndex);
		} else if (e.key === "Enter" && open && flat[activeIndex]) {
			e.preventDefault();
			pick(flat[activeIndex]);
		} else if (e.key === "Escape" && open) {
			e.preventDefault();
			open = false;
		}
	}
</script>

<div bind:this={rootEl} class="vlf-stage" onfocusout={handleFocusOut}>
	{#if label}
		<ValarLabel class="vlf-label" for={id}>{label}</ValarLabel>
	{/if}
	<div class="vlf-anchor">
		<div class="vlf-shell" data-disabled={disabled ? "true" : undefined}>
			<div class="vlf-input-wrap">
				<ValarInput
					bind:ref={inputEl}
					{id}
					type="text"
					role="combobox"
					aria-autocomplete="list"
					aria-haspopup="listbox"
					aria-expanded={open}
					aria-controls={listId}
					aria-activedescendant={open && flat[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined}
					class="vlf-input"
					{placeholder}
					{disabled}
					bind:value={
						() => value,
						(next) => {
							updateValue(String(next ?? ""));
							open = true;
							activeIndex = 0;
						}
					}
					onfocus={() => !disabled && !suppressFocusOpen && (open = true)}
					onkeydown={onKeyDown}
				/>
			</div>
			{#if showClear && value && !disabled}
				<button
					type="button"
					class="vlf-icon-btn"
					aria-label="清空输入"
					onmousedown={(e) => e.preventDefault()}
					onclick={() => {
						updateValue("");
						open = true;
						inputEl?.focus();
					}}
				>
					×
				</button>
			{/if}
			{#if showTrigger}
				<button
					type="button"
					class="vlf-icon-btn"
					aria-label={open ? "收起建议" : "展开建议"}
					tabindex={-1}
					{disabled}
					onmousedown={(e) => e.preventDefault()}
					onclick={() => {
						const next = !open;
						open = next;
						if (next) inputEl?.focus();
					}}
				>
					<span class="vlf-chevron" data-open={open ? "true" : "false"}>▾</span>
				</button>
			{/if}
		</div>

		{#if open}
			<div class="vlf-popup">
				<div id={listId} class="vlf-list" role="listbox" aria-label={label} tabindex={-1}>
					{#if flat.length === 0}
						<div class="vlf-empty">{emptyMessage}</div>
					{:else}
						{#each groups as grp (grp.group ?? "default")}
							<div role="group" aria-label={grp.group}>
								{#if grp.group}
									<div class="vlf-group-label">{grp.group}</div>
								{/if}
								{#each grp.items as item (item.value)}
									{@const idx = flat.indexOf(item)}
									<div
										id={`${listId}-opt-${idx}`}
										role="option"
										tabindex={-1}
										aria-selected={idx === activeIndex}
										class="vlf-option"
										data-active={idx === activeIndex ? "true" : undefined}
										onmouseenter={() => (activeIndex = idx)}
										onmousedown={(e) => {
											e.preventDefault();
											pick(item);
										}}
									>
										<div class="vlf-option-main">
											<span>{item.label}</span>
											{#if item.hint}
												<span class="vlf-option-desc">{item.hint}</span>
											{/if}
										</div>
									</div>
								{/each}
							</div>
						{/each}
					{/if}
				</div>
				<div class="vlf-status" aria-live="polite">
					<span>{flat.length ? `匹配 ${flat.length} 项` : "0 项匹配"}</span>
					<span>Enter 选定</span>
				</div>
			</div>
		{/if}
	</div>
</div>
