<script lang="ts">
	import type { Snippet } from "svelte";

	let {
		variant = "default",
		hideIcon = false,
		icon,
		actionLabel,
		actionHref,
		onAction,
		morphMessage,
		morphIcon,
		morphDuration = 2400,
		dismissible = true,
		onDismiss,
		open = $bindable(true),
		onOpenChange,
		fixed = false,
		children,
	}: {
		variant?: "default" | "info" | "success" | "error";
		hideIcon?: boolean;
		icon?: Snippet;
		actionLabel?: string;
		actionHref?: string;
		onAction?: () => void;
		morphMessage?: string;
		morphIcon?: Snippet;
		morphDuration?: number;
		dismissible?: boolean;
		onDismiss?: () => void;
		open?: boolean;
		onOpenChange?: (next: boolean) => void;
		fixed?: boolean;
		children?: Snippet;
	} = $props();

	let phase = $state<"bar" | "pill">("bar");

	function close() {
		open = false;
		onOpenChange?.(false);
		onDismiss?.();
	}

	function handleAction(e?: MouseEvent) {
		if (actionHref?.startsWith("#")) e?.preventDefault();
		onAction?.();
		if (morphMessage) phase = "pill";
	}

	$effect(() => {
		if (open) phase = "bar";
	});

	$effect(() => {
		if (!open || phase !== "pill" || morphDuration <= 0) return;
		const id = window.setTimeout(close, morphDuration);
		return () => window.clearTimeout(id);
	});
</script>

{#if open}
	<div class="vs-banner-wrap" data-slot="banner" data-fixed={fixed ? "true" : "false"}>
		<div
			class="vs-banner"
			data-variant={variant}
			data-phase={phase}
			role={phase === "pill" ? "status" : undefined}
			aria-live={phase === "pill" ? "polite" : undefined}
		>
			{#if phase === "bar"}
				<span aria-hidden="true" class="vs-banner-sheen"></span>
				{#if !hideIcon}
					<span aria-hidden="true" class="vs-banner-ring">
						{#if icon}
							{@render icon()}
						{:else if variant === "success"}
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
								<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
								<path d="M5.2 8.2L7.2 10.2L10.8 6.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						{:else if variant === "error"}
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
								<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
								<path d="M8 4.8V8.5M8 10.8H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
							</svg>
						{:else}
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none">
								<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
								<path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
							</svg>
						{/if}
					</span>
				{/if}
				<span class="vs-banner-msg">{@render children?.()}</span>
				{#if actionLabel || dismissible}
					<span class="vs-banner-controls">
						{#if actionLabel}
							{#if actionHref}
								<a class="vs-banner-act" href={actionHref} onclick={(e) => handleAction(e)}>
									<span>{actionLabel}</span>
									<span aria-hidden="true" class="vs-banner-act-arrow">
										<svg width="12" height="12" viewBox="0 0 16 16" fill="none">
											<path d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
										</svg>
									</span>
								</a>
							{:else}
								<button type="button" class="vs-banner-act" onclick={() => handleAction()}>
									{actionLabel}
								</button>
							{/if}
						{/if}
						{#if dismissible}
							<button type="button" class="vs-banner-x" aria-label="关闭横幅" onclick={close}>
								<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
									<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
								</svg>
							</button>
						{/if}
					</span>
				{/if}
			{:else}
				{#if morphIcon}
					{@render morphIcon()}
				{:else}
					<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
						<path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				{/if}
				<span>{morphMessage}</span>
			{/if}
		</div>
	</div>
{/if}
