<script lang="ts">
	import { untrack } from "svelte";
	import { mountWheel, selected, wheelClass, rowClass, type WheelPickerProps } from "./wheel.js";
	let {
		options,
		label,
		value = $bindable(),
		name,
		disabled = false,
		onValueCommit,
	}: WheelPickerProps = $props();
	const id = $props.id();
	let node: HTMLDivElement;
	const index = $derived(selected(options, value));
	const initial = untrack(() => options[index]?.value);
	$effect(() => {
		const rows = options.map((o) => ({ ...o }));
		return mountWheel(node, index, selected(rows, initial), disabled, (i) => {
			value = rows[i].value;
			onValueCommit?.(value);
		});
	});
</script>

<div
	bind:this={node}
	role="listbox"
	aria-label={label}
	aria-disabled={disabled || index < 0}
	aria-activedescendant={index < 0 ? undefined : `${id}-${index}`}
	tabindex={disabled || index < 0 ? -1 : 0}
	class={wheelClass}
>
	{#each options as option, i (option.value)}
		<div
			id={`${id}-${i}`}
			role="option"
			aria-disabled={!!option.disabled}
			aria-selected={i === index}
			class={rowClass}
		>
			{option.label}
		</div>
	{/each}
</div>
{#if name}<input
		type="hidden"
		{name}
		disabled={disabled || index < 0}
		value={options[index]?.value}
	/>{/if}
