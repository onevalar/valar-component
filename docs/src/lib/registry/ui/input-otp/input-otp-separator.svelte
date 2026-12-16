<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import { OTPInputSeparator as SdkOTPInputSeparator } from "@ui-sdk/svelte/otp-input";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";

	let {
		ref = $bindable<HTMLDivElement | null>(null),
		class: className,
		children: renderChildren,
		...restProps
	}: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
		ref?: HTMLDivElement | null;
		children?: Snippet;
	} = $props();
</script>

<SdkOTPInputSeparator
	role="separator"
	class={cn("cn-input-otp-separator flex items-center", className)}
	{...restProps}
>
	{#snippet render({ props })}
		<div {...props} bind:this={ref} data-slot="input-otp-separator" role="separator">
			{#if renderChildren}
				{@render renderChildren?.()}
			{:else}
				<IconPlaceholder
					lucide="MinusIcon"
					tabler="IconMinus"
					hugeicons="MinusSignIcon"
					phosphor="MinusIcon"
					remixicon="RiSubtractLine"
				/>
			{/if}
		</div>
	{/snippet}
</SdkOTPInputSeparator>
