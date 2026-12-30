<script lang="ts">
	import * as Select from "$lib/registry/ui/select/index.js";

	let {
		label,
		value,
		items,
		onselect,
		disabled = false,
		swatches = {},
		container,
		size = "sm",
		class: className = "",
	}: {
		label: string;
		value: string;
		items: readonly { value: string; label: string; swatch?: string }[];
		onselect: (value: string) => void;
		disabled?: boolean;
		swatches?: Record<string, string>;
		container?: HTMLElement | null;
		size?: "sm" | "default";
		class?: string;
	} = $props();
</script>

<Select.Root
	type="single"
	items={[...items]}
	{value}
	{disabled}
	onValueChange={(next) => {
		if (next && next !== value) onselect(next);
	}}
>
	<Select.Trigger {size} aria-label={label} class={className}>
		{@const swatch = items.find((item) => item.value === value)?.swatch}
		{#if swatch}<span
				class="size-3 shrink-0 rounded-[3px] border"
				style:background={swatches[swatch] || "var(" + swatch + ")"}
			></span>{/if}
		<Select.Value />
	</Select.Trigger>
	<Select.Content {container} aria-label={label}>
		{#each items as item (item.value)}
			<Select.Item value={item.value} label={item.label}
				>{#if item.swatch}<span
						class="size-3 shrink-0 rounded-[3px] border"
						style:background={swatches[item.swatch] || "var(" + item.swatch + ")"}
					></span>{/if}{item.label}</Select.Item
			>
		{/each}
	</Select.Content>
</Select.Root>
