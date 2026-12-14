<script lang="ts">
	import { buttonVariants } from "@valar/svelte-ui/button";
	import * as Dialog from "@valar/svelte-ui/dialog";
	import type { Snippet } from "svelte";

	let {
		open = $bindable(false),
		onOpenChange,
		triggerLabel,
		title,
		description,
		disabled = false,
		children,
	}: {
		open?: boolean;
		onOpenChange?: (open: boolean) => void;
		triggerLabel: string;
		title: string;
		description: string;
		disabled?: boolean;
		children?: Snippet;
	} = $props();
</script>

<Dialog.Root bind:open onOpenChange={(next) => onOpenChange?.(next)}>
	<Dialog.Trigger class={buttonVariants()} {disabled}>{triggerLabel}</Dialog.Trigger>
	<Dialog.Content class="iq-ov-stagger">
		<Dialog.Header>
			<Dialog.Title>{title}</Dialog.Title>
			<Dialog.Description>{description}</Dialog.Description>
		</Dialog.Header>
		{@render children?.()}
	</Dialog.Content>
</Dialog.Root>
