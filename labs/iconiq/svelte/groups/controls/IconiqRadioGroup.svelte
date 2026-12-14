<script lang="ts">
	import { Label } from "@valar/svelte-ui/label";
	import { RadioGroup, RadioGroupItem } from "@valar/svelte-ui/radio-group";
	import { untrack } from "svelte";
	import {
		getValidRadioSelection,
		type RadioOption,
	} from "../../../groups/controls/data";

	let {
		options,
		value = $bindable<string | undefined>(undefined),
		defaultValue,
		name,
		ariaLabel = "单选组",
		onChange,
	}: {
		options: RadioOption[];
		value?: string;
		defaultValue?: string;
		name?: string;
		ariaLabel?: string;
		onChange?: (value: string) => void;
	} = $props();

	const uid = $props.id();
	let internal = $state<string | undefined>(
		untrack(() => getValidRadioSelection(options, defaultValue)),
	);
	const selected = $derived(value !== undefined ? value : internal);

	let itemEls = $state<Array<HTMLDivElement | null>>([]);
	let pillTop = $state(0);
	let pillHeight = $state(0);
	let pillVisible = $state(false);

	function focusRadio(index: number) {
		itemEls[index]?.querySelector<HTMLButtonElement>('[data-slot="radio-group-item"]')?.focus();
	}

	function syncPill() {
		const idx = options.findIndex((o) => o.value === selected);
		const el = idx >= 0 ? itemEls[idx] : null;
		if (el) {
			pillTop = el.offsetTop;
			pillHeight = el.offsetHeight;
			pillVisible = true;
		} else {
			pillVisible = false;
		}
	}

	$effect(() => {
		selected;
		options;
		syncPill();
		const idx = options.findIndex((o) => o.value === selected);
		const el = idx >= 0 ? itemEls[idx] : null;
		if (!el || typeof ResizeObserver === "undefined") return;
		const ro = new ResizeObserver(() => syncPill());
		ro.observe(el);
		return () => ro.disconnect();
	});

	function select(next: string) {
		if (!next || next === selected) return;
		if (value !== undefined) value = next;
		else internal = next;
		onChange?.(next);
	}

	function handleKeyDown(event: KeyboardEvent) {
		if (options.length === 0) return;
		if (event.key === "Home") {
			event.preventDefault();
			focusRadio(0);
			select(options[0].value);
		} else if (event.key === "End") {
			event.preventDefault();
			const last = options.length - 1;
			focusRadio(last);
			select(options[last].value);
		}
	}
</script>

{#if options.length === 0}
	<p class="vc-empty">暂无可选项</p>
{:else}
	<RadioGroup
		class="vc-rg"
		aria-label={ariaLabel}
		{name}
		value={selected}
		onValueChange={select}
	>
		<div
			class="vc-rg-pill"
			aria-hidden="true"
			style="transform: translateY({pillTop}px); height: {pillHeight}px; opacity: {pillVisible ? 1 : 0};"
		></div>
		{#each options as option, index (option.value)}
			{@const isSelected = option.value === selected}
			{@const itemId = `${uid}-rg-${option.value}`}
			{@const descId = option.description ? `${uid}-desc-${option.value}` : undefined}
			<div
				class="vc-rg-item"
				data-selected={isSelected ? "true" : "false"}
				bind:this={itemEls[index]}
				role="presentation"
				onclick={() => {
					focusRadio(index);
					select(option.value);
				}}
			>
				<RadioGroupItem
					id={itemId}
					value={option.value}
					aria-describedby={descId}
					onkeydown={handleKeyDown}
				/>
				<div class="vc-rg-copy">
					<Label for={itemId} class="vc-rg-label">{option.label}</Label>
					{#if option.description}
						<span id={descId} class="vc-rg-desc">{option.description}</span>
					{/if}
				</div>
			</div>
		{/each}
	</RadioGroup>
{/if}
