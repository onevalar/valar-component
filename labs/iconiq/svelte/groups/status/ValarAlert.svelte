<script lang="ts">
	import type { Snippet } from "svelte";
	import { Alert, AlertAction, AlertDescription, AlertTitle } from "@valar/svelte-ui/alert";

	export type AlertAppearance = "default" | "success" | "info" | "warning" | "destructive";

	let {
		appearance = "default",
		variant = "inline",
		title = "",
		description = "",
		dismissible = true,
		timeout = 0,
		open = $bindable(true),
		onDismiss,
		onOpenChange,
		action,
	}: {
		appearance?: AlertAppearance;
		variant?: "inline" | "toast";
		title?: string;
		description?: string;
		dismissible?: boolean;
		timeout?: number;
		open?: boolean;
		onDismiss?: () => void;
		onOpenChange?: (next: boolean) => void;
		action?: Snippet;
	} = $props();

	let paused = $state(false);
	let remaining = $state(0);
	let startedAt: number | null = null;
	let timerId: number | null = null;

	const uid = $props.id();
	const titleId = `${uid}-t`;
	const descId = `${uid}-d`;

	function clearTimer() {
		if (timerId !== null) {
			window.clearTimeout(timerId);
			timerId = null;
		}
		startedAt = null;
	}

	function dismiss() {
		clearTimer();
		open = false;
		onOpenChange?.(false);
		onDismiss?.();
	}

	$effect(() => {
		remaining = timeout;
	});

	$effect(() => {
		const onVis = () => {
			paused = document.hidden;
		};
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	});

	$effect(() => {
		if (!open || timeout <= 0) {
			clearTimer();
			return;
		}
		if (paused) {
			if (timerId !== null && startedAt !== null) {
				remaining = Math.max(0, remaining - (Date.now() - startedAt));
			}
			clearTimer();
			return;
		}
		if (remaining <= 0) {
			dismiss();
			return;
		}
		startedAt = Date.now();
		timerId = window.setTimeout(dismiss, remaining);
		return clearTimer;
	});

	$effect(() => {
		if (!open || !dismissible) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				e.preventDefault();
				dismiss();
			}
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	});
</script>

{#if open}
	<Alert
		variant={appearance === "destructive" ? "destructive" : "default"}
		class="vs-alert{variant === 'toast' ? ' vs-alert-toast' : ''}"
		role={variant === "toast" ? "status" : "alert"}
		aria-live={variant === "toast" ? "polite" : undefined}
		aria-labelledby={title ? titleId : undefined}
		aria-describedby={description ? descId : undefined}
		data-tone={appearance}
		data-has-icon="true"
		data-dismissible={dismissible ? "true" : "false"}
		onpointerenter={() => (paused = true)}
		onpointerleave={() => (paused = false)}
		onfocusin={() => (paused = true)}
		onfocusout={(e) => {
			if (!e.currentTarget.contains(e.relatedTarget as Node | null)) paused = false;
		}}
	>
		<span class="vs-alert-icon" aria-hidden="true">
			{#if appearance === "success"}
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
					<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
					<path d="M5.2 8.2L7.2 10.2L10.8 6.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
				</svg>
			{:else if appearance === "warning"}
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
					<path d="M8 2.2L14 13H2L8 2.2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
					<path d="M8 6.2V9.2M8 11.2H8.01" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
				</svg>
			{:else if appearance === "destructive"}
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
					<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
					<path d="M8 4.8V8.5M8 10.8H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
				</svg>
			{:else}
				<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
					<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
					<path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
				</svg>
			{/if}
		</span>
		<div class="vs-alert-body">
			{#if title}
				<AlertTitle class="vs-alert-title" id={titleId}>{title}</AlertTitle>
			{/if}
			{#if description}
				<AlertDescription class="vs-alert-desc" id={descId}>{description}</AlertDescription>
			{/if}
			{#if action}
				<div class="vs-alert-actions">{@render action()}</div>
			{/if}
		</div>
		{#if dismissible}
			<AlertAction class="vs-alert-action-slot">
				<button type="button" class="vs-alert-dismiss" aria-label="关闭提示" onclick={dismiss}>
					<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
						<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
					</svg>
				</button>
			</AlertAction>
		{/if}
	</Alert>
{/if}
