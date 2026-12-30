<script lang="ts" module>
	import { tv, type VariantProps } from "tailwind-variants";

	export const buttonGroupVariants = tv({
		base: "cn-button-group group/button-group flex w-fit items-stretch [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
		variants: {
			variant: {
				default: "",
				pill: "",
			},
			orientation: {
				horizontal: "cn-button-group-orientation-horizontal",
				vertical: "cn-button-group-orientation-vertical flex-col",
			},
		},
		compoundVariants: [
			{ variant: "pill", orientation: "horizontal", class: "cn-button-group-variant-pill" },
		],
		defaultVariants: {
			variant: "default",
			orientation: "horizontal",
		},
	});

	export type ButtonGroupVariant = VariantProps<typeof buttonGroupVariants>["variant"];
	export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>["orientation"];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		orientation = "horizontal",
		variant = "default",
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		orientation?: ButtonGroupOrientation;
		variant?: ButtonGroupVariant;
	} = $props();
</script>

<div
	bind:this={ref}
	role="group"
	data-slot="button-group"
	data-orientation={orientation}
	data-variant={variant}
	class={cn(buttonGroupVariants({ orientation, variant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
