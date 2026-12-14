<script lang="ts">
	import * as AlertDialog from "@valar/svelte-ui/alert-dialog";
	import { buttonVariants } from "@valar/svelte-ui/button";

	let {
		triggerLabel,
		title,
		description,
		media = "",
		actionLabel,
		cancelLabel = "取消",
		actionVariant = "destructive",
		closeOnActionClick = true,
		disabled = false,
		onOpenChange,
		onAction,
		onCancel,
	}: {
		triggerLabel: string;
		title: string;
		description: string;
		media?: string;
		actionLabel: string;
		cancelLabel?: string;
		actionVariant?: "default" | "destructive";
		closeOnActionClick?: boolean;
		disabled?: boolean;
		onOpenChange?: (open: boolean) => void;
		onAction?: () => void;
		onCancel?: () => void;
	} = $props();

	let open = $state(false);

	function handleOpenChange(next: boolean) {
		open = next;
		onOpenChange?.(next);
	}
</script>

<AlertDialog.Root bind:open onOpenChange={handleOpenChange}>
	<AlertDialog.Trigger
		class={buttonVariants({
			variant: actionVariant === "destructive" ? "destructive" : "default",
		})}
		{disabled}
	>
		{triggerLabel}
	</AlertDialog.Trigger>
	<AlertDialog.Content
		appearance={actionVariant === "destructive" ? "danger" : "confirmation"}
		class="iq-ov-stagger"
	>
		<AlertDialog.Header>
			{#if media}
				<AlertDialog.Media
					class="iq-ov-media"
					data-tone={actionVariant === "destructive" ? "destructive" : "neutral"}
				>
					{media}
				</AlertDialog.Media>
			{/if}
			<AlertDialog.Title>{title}</AlertDialog.Title>
			<AlertDialog.Description>{description}</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel onclick={() => onCancel?.()}>
				{cancelLabel}
			</AlertDialog.Cancel>
			<AlertDialog.Action
				variant={actionVariant === "destructive" ? "destructive" : "default"}
				onclick={() => {
					const shouldClose = closeOnActionClick;
					onAction?.();
					if (shouldClose) handleOpenChange(false);
				}}
			>
				{actionLabel}
			</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
