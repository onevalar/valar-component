<script lang="ts">
	import { buttonVariants } from "@valar/svelte-ui/button";
	import * as HoverCard from "@valar/svelte-ui/hover-card";
	import type { Snippet } from "svelte";
	import { isReducedMotion, type Side } from "../../../groups/overlays/data";

	let {
		triggerLabel,
		side = "bottom",
		openDelay = 80,
		closeDelay = 120,
		onOpenChange,
		children,
	}: {
		triggerLabel: string;
		side?: Side;
		openDelay?: number;
		closeDelay?: number;
		onOpenChange?: (open: boolean) => void;
		children?: Snippet;
	} = $props();

	const reduced = isReducedMotion();
</script>

<HoverCard.Root
	openDelay={reduced ? 0 : openDelay}
	closeDelay={reduced ? 0 : closeDelay}
	onOpenChange={(next) => onOpenChange?.(next)}
>
	<HoverCard.Trigger>
		{#snippet child({ props })}
			<button {...props} type="button" class={buttonVariants({ variant: "ghost" })}>
				{triggerLabel}
			</button>
		{/snippet}
	</HoverCard.Trigger>
	<HoverCard.Content role="dialog" {side} sideOffset={8} class="iq-ov-card-content">
		{@render children?.()}
	</HoverCard.Content>
</HoverCard.Root>
