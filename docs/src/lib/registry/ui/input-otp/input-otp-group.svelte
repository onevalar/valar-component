<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import { OTPInputGroup as SdkOTPInputGroup } from "@ui-sdk/svelte/otp-input";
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

<SdkOTPInputGroup
	class={cn("cn-input-otp-group flex items-center", className)}
	{...restProps}
>
	{#snippet render({ props })}
		<div {...props} bind:this={ref} data-slot="input-otp-group">
			{@render renderChildren?.()}
		</div>
	{/snippet}
</SdkOTPInputGroup>
