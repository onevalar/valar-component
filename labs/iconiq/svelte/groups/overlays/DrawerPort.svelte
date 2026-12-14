<script lang="ts">
	import { buttonVariants } from "@valar/svelte-ui/button";
	import * as Drawer from "@valar/svelte-ui/drawer";
	import type { Snippet } from "svelte";

	let {
		open = $bindable(false),
		onOpenChange,
		direction = "bottom",
		showCloseButton = false,
		triggerLabel,
		title,
		description,
		disabled = false,
		children,
		footer,
	}: {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		direction?: "bottom" | "right";
		showCloseButton?: boolean;
		triggerLabel: string;
		title: string;
		description: string;
		disabled?: boolean;
		children?: Snippet;
		footer?: Snippet;
	} = $props();
</script>

<Drawer.Root
	bind:open
	{direction}
	shouldScaleBackground={false}
	onOpenChange={(next) => onOpenChange?.(next)}
>
	<Drawer.Trigger class={buttonVariants()} {disabled}>{triggerLabel}</Drawer.Trigger>
	<Drawer.Content class="iq-ov-drawer-content">
		{#if showCloseButton}
			<Drawer.Close class="iq-ov-close" aria-label="关闭">×</Drawer.Close>
		{/if}
		<Drawer.Header class="iq-ov-drawer-header-row">
			<div class="iq-ov-media" data-tone="neutral">D</div>
			<div>
				<Drawer.Title>{title}</Drawer.Title>
				<Drawer.Description>{description}</Drawer.Description>
			</div>
		</Drawer.Header>
		<div class="iq-ov-drawer-body">
			{@render children?.()}
		</div>
		<Drawer.Footer class="iq-ov-drawer-footer-row">
			{@render footer?.()}
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
