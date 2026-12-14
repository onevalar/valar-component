<script lang="ts">
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import { isComposing } from "../../../keyboard";
	import { matchesFuzzyQuery, type ComboboxOptionItem } from "../../../groups/fields/data";

	let {
		options,
		value = $bindable(""),
		placeholder = "选择或搜索技术栈…",
		emptyMessage = "没有匹配的框架",
		disabled = false,
		clearable = true,
		openOnFocus = true,
		onChange,
	}: {
		options: ComboboxOptionItem[];
		value?: string;
		placeholder?: string;
		emptyMessage?: string;
		disabled?: boolean;
		clearable?: boolean;
		openOnFocus?: boolean;
		onChange?: (value: string) => void;
	} = $props();

	const id = $props.id();
	const listId = `${id}-list`;
	let rootEl: HTMLDivElement | undefined;
	let inputEl = $state<HTMLInputElement | null>(null);
	let open = $state(false);
	let editing = $state(false);
	let query = $state("");
	let activeIndex = $state(0);

	const selected = $derived(options.find((o) => o.value === value));
	const filtered = $derived.by(() => {
		const q = editing ? query : "";
		return options.filter((o) => matchesFuzzyQuery(q, o.label, o.value, o.description));
	});
	const displayValue = $derived(editing ? query : (selected?.label ?? ""));

	$effect(() => {
		if (!filtered.length) activeIndex = 0;
		else if (activeIndex >= filtered.length) activeIndex = filtered.length - 1;
	});

	$effect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (!rootEl?.contains(e.target as Node)) {
				open = false;
				editing = false;
				query = "";
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		return () => document.removeEventListener("pointerdown", onPointerDown);
	});

	function scrollActive(idx: number) {
		document.getElementById(`${listId}-opt-${idx}`)?.scrollIntoView({ block: "nearest" });
	}

	function handleFocusOut(e: FocusEvent) {
		const next = e.relatedTarget as Node | null;
		if (!next || !rootEl?.contains(next)) {
			open = false;
			editing = false;
			query = "";
		}
	}

	function commit(next: string) {
		value = next;
		onChange?.(next);
	}

	function selectOption(opt: ComboboxOptionItem) {
		commit(opt.value);
		open = false;
		editing = false;
		query = "";
		inputEl?.focus();
	}

	function onKeyDown(e: KeyboardEvent) {
		if (disabled || isComposing(e)) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			if (!open) {
				open = true;
				activeIndex = 0;
			} else if (filtered.length) {
				activeIndex = (activeIndex + 1) % filtered.length;
				scrollActive(activeIndex);
			}
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			if (!open) {
				open = true;
				activeIndex = Math.max(0, filtered.length - 1);
			} else if (filtered.length) {
				activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
				scrollActive(activeIndex);
			}
		} else if (e.key === "Home" && open && filtered.length) {
			e.preventDefault();
			activeIndex = 0;
			scrollActive(0);
		} else if (e.key === "End" && open && filtered.length) {
			e.preventDefault();
			activeIndex = filtered.length - 1;
			scrollActive(activeIndex);
		} else if (e.key === "Enter" && open && filtered[activeIndex]) {
			e.preventDefault();
			selectOption(filtered[activeIndex]);
		} else if ((e.key === "Escape" || e.key === "Tab") && open) {
			if (e.key === "Escape") e.preventDefault();
			open = false;
			editing = false;
			query = "";
		}
	}
</script>

<div bind:this={rootEl} class="vlf-stage" onfocusout={handleFocusOut}>
	<div class="vlf-anchor">
		<div class="vlf-shell" data-disabled={disabled ? "true" : undefined}>
			<div class="vlf-input-wrap">
				<ValarInput
					bind:ref={inputEl}
					{id}
					type="text"
					role="combobox"
					aria-label="技术栈组合框"
					aria-autocomplete="list"
					aria-haspopup="listbox"
					aria-expanded={open}
					aria-controls={listId}
					aria-activedescendant={open && filtered[activeIndex] ? `${listId}-opt-${activeIndex}` : undefined}
					class="vlf-input"
					{placeholder}
					{disabled}
					bind:value={
						() => displayValue,
						(next) => {
							editing = true;
							query = String(next ?? "");
							open = true;
							activeIndex = 0;
						}
					}
					onfocus={() => !disabled && openOnFocus && (open = true)}
					onkeydown={onKeyDown}
				/>
			</div>
			{#if clearable && value && !disabled}
				<button
					type="button"
					class="vlf-icon-btn"
					aria-label="清除选择"
					onmousedown={(e) => e.preventDefault()}
					onclick={() => {
						commit("");
						query = "";
						editing = false;
						inputEl?.focus();
					}}
				>
					×
				</button>
			{/if}
			<button
				type="button"
				class="vlf-icon-btn"
				aria-label={open ? "关闭下拉" : "展开下拉"}
				tabindex={-1}
				{disabled}
				onmousedown={(e) => e.preventDefault()}
				onclick={() => {
					open = !open;
					inputEl?.focus();
				}}
			>
				<span class="vlf-chevron" data-open={open ? "true" : "false"}>▾</span>
			</button>
		</div>

		{#if open}
			<div class="vlf-popup">
				<div id={listId} class="vlf-list" role="listbox" aria-label="技术栈列表">
					{#if filtered.length === 0}
						<div class="vlf-empty">{emptyMessage}</div>
					{:else}
						{#each filtered as opt, idx (opt.value)}
							<div
								id={`${listId}-opt-${idx}`}
								role="option"
								tabindex={-1}
								aria-selected={opt.value === value}
								class="vlf-option"
								data-active={idx === activeIndex ? "true" : undefined}
								onmouseenter={() => (activeIndex = idx)}
								onmousedown={(e) => {
									e.preventDefault();
									selectOption(opt);
								}}
							>
								<div class="vlf-option-main">
									<span>{opt.label}</span>
									{#if opt.description}
										<span class="vlf-option-desc">{opt.description}</span>
									{/if}
								</div>
								{#if opt.value === value}
									<span class="vlf-check">✓</span>
								{/if}
							</div>
						{/each}
					{/if}
				</div>
			</div>
		{/if}
	</div>
</div>
