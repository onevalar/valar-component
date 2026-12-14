<script lang="ts">
	import { buttonVariants } from "@valar/svelte-ui/button";
	import * as Popover from "@valar/svelte-ui/popover";
	import type { Snippet } from "svelte";
	import type { Align, Side } from "../../../groups/overlays/data";

	let {
		triggerLabel,
		side = "bottom",
		align = "center",
		disabled = false,
		onOpenChange,
		children,
	}: {
		triggerLabel: string;
		side?: Side;
		align?: Align;
		disabled?: boolean;
		onOpenChange?: (open: boolean) => void;
		children?: Snippet;
	} = $props();
</script>

<Popover.Root onOpenChange={(next) => onOpenChange?.(next)}>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })} {disabled}>
		{triggerLabel}
	</Popover.Trigger>
	<Popover.Content {side} {align} sideOffset={8} class="iq-ov-popover-content">
		{@render children?.()}
	</Popover.Content>
</Popover.Root>
