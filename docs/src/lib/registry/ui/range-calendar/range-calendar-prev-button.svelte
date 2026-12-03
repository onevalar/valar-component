<script lang="ts">
	import { RangeCalendar as RangeCalendarPrimitive } from "bits-ui";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { buttonVariants, type ButtonVariant } from "$lib/registry/ui/button/index.js";
	import { cn } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		child: renderChild,
		"aria-label": label,
		variant = "ghost",
		...restProps
	}: RangeCalendarPrimitive.PrevButtonProps & {
		variant?: ButtonVariant;
	} = $props();
</script>

{#snippet Fallback()}
	<IconPlaceholder
		lucide="ChevronLeftIcon"
		tabler="IconChevronLeft"
		hugeicons="ArrowLeftIcon"
		phosphor="CaretLeftIcon"
		remixicon="RiArrowLeftSLine"
		class={cn("cn-rtl-flip size-4", className)}
	/>
{/snippet}

<RangeCalendarPrimitive.PrevButton
	bind:ref
	class={cn(
		buttonVariants({ variant, shape: "square" }),
		"size-(--cell-size) rounded-md bg-transparent p-0 select-none disabled:opacity-50",
		// parity-ignore: keep rtl utilities until the CLI rewrites them
		"rtl:rotate-180",
		className
	)}
	{...restProps}
>
	{#snippet child({ props })}
		{@const buttonProps = label ? { ...props, "aria-label": label } : props}
		{#if renderChild}
			{@render renderChild({ props: buttonProps })}
		{:else}
			<button {...buttonProps}>{@render (children ?? Fallback)()}</button>
		{/if}
	{/snippet}
</RangeCalendarPrimitive.PrevButton>
