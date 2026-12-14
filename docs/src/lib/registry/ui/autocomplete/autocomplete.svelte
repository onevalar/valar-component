<script lang="ts">
	import { untrack } from "svelte";
	import { Input } from "$lib/registry/ui/input/index.js";
	import {
		matches,
		watchReset,
		navigate,
		listClass,
		optionClass,
		type AutocompleteProps,
		type AutocompleteOption,
	} from "./suggestions.js";
	let {
		label,
		name,
		options,
		disabled = false,
		value = $bindable(""),
		onValueChange,
	}: AutocompleteProps = $props();
	const id = $props.id();
	const initial = untrack(() => value);
	let root: HTMLDivElement;
	$effect(() =>
		watchReset(root, () => {
			if (value !== initial) update(initial);
			close();
		})
	);
	let active = $state(-1),
		open = $state(false),
		composing = false;
	const items = $derived(matches(options, value));
	const shown = $derived(open && !disabled && items.length > 0);
	function close() {
		open = false;
		active = -1;
	}
	function update(text: string) {
		value = text;
		onValueChange?.(text);
		active = -1;
		open = true;
	}
	function choose(item: AutocompleteOption) {
		if (!item.disabled) {
			update(item.label);
			close();
		}
	}
	$effect(() => {
		if (shown && active >= 0)
			document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
	});
</script>

<div bind:this={root} class="relative min-w-0">
	<Input
		{name}
		{disabled}
		{value}
		placeholder={label}
		aria-label={label}
		autocomplete="off"
		role="combobox"
		aria-autocomplete="list"
		aria-expanded={shown}
		aria-controls={shown ? id : undefined}
		aria-activedescendant={shown && items[active] ? `${id}-${active}` : undefined}
		onfocus={() => (open = true)}
		onclick={() => (open = true)}
		onblur={() => {
			composing = false;
			close();
		}}
		oninput={(e) => update(e.currentTarget.value)}
		oncompositionstart={() => (composing = true)}
		oncompositionend={() => (composing = false)}
		onkeydown={(e) =>
			navigate(
				e,
				composing,
				shown,
				items,
				active,
				(i) => {
					active = i;
					open = true;
				},
				close,
				choose
			)}
	/>
	{#if shown}<div {id} role="listbox" aria-label={label} class={listClass}>
			{#each items as item, i (item.label)}
				<!-- svelte-ignore a11y_click_events_have_key_events (keyboard focus stays on input) -->
				<div
					role="option"
					tabindex="-1"
					id={`${id}-${i}`}
					aria-selected={i === active}
					aria-disabled={!!item.disabled}
					class={optionClass}
					onmousedown={(e) => e.preventDefault()}
					onpointermove={() => (active = item.disabled ? -1 : i)}
					onclick={() => choose(item)}
				>
					{item.label}
				</div>
			{/each}
		</div>{/if}
</div>
