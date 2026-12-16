<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	import { OTPInputSlot as SdkOTPInputSlot } from "@ui-sdk/svelte/otp-input";
	import { cn } from "$lib/utils.js";
	import type { InputOTPCell } from "./input-otp.svelte";

	let {
		ref = $bindable<HTMLDivElement | null>(null),
		cell,
		class: className,
		...restProps
	}: Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
		ref?: HTMLDivElement | null;
		cell: InputOTPCell;
	} = $props();
</script>

<SdkOTPInputSlot
	index={cell.index}
	class={cn(
		"cn-input-otp-slot relative flex items-center justify-center data-[active=true]:z-10",
		className
	)}
	{...restProps}
>
	{#snippet render({ props, state: slotState })}
		<div
			{...props}
			bind:this={ref}
			data-slot="input-otp-slot"
			data-active={slotState.active ? "true" : "false"}
		>
			{slotState.char ?? ""}
			{#if slotState.hasFakeCaret}
				<div
					class="cn-input-otp-caret pointer-events-none absolute inset-0 flex items-center justify-center"
				>
					<div class="cn-input-otp-caret-line"></div>
				</div>
			{/if}
		</div>
	{/snippet}
</SdkOTPInputSlot>
