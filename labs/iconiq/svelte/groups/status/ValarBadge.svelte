<script lang="ts">
	import type { Snippet } from "svelte";
	import { Badge } from "@valar/svelte-ui/badge";
	import { isReducedMotion } from "../../../groups/status/data";

	let {
		variant = "default",
		color = "gray",
		size = "md",
		shimmer = true,
		animate = true,
		onClick,
		onDismiss,
		dismissLabel,
		children,
	}: {
		variant?: "default" | "dot";
		color?: "gray" | "success" | "warning" | "error" | "info" | "purple";
		size?: "sm" | "md" | "lg";
		shimmer?: boolean;
		animate?: boolean;
		onClick?: () => void;
		onDismiss?: () => void;
		dismissLabel?: string;
		children?: Snippet;
	} = $props();

	const clickable = $derived(Boolean(onClick));
	const showDismiss = $derived(Boolean(onDismiss) && variant === "default");
	const showShimmer = $derived(shimmer && variant === "default" && !isReducedMotion());

	function onKeyDown(e: KeyboardEvent) {
		if (!clickable) return;
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onClick?.();
		}
	}
</script>

<Badge
	variant={variant === "dot" ? "outline" : "secondary"}
	class="vs-badge"
	data-variant={variant}
	data-color={color}
	data-size={size}
	data-clickable={clickable ? "true" : "false"}
	data-dismissible={showDismiss ? "true" : "false"}
	role={clickable ? "button" : undefined}
	tabindex={clickable ? 0 : undefined}
	onclick={clickable ? onClick : undefined}
	onkeydown={clickable ? onKeyDown : undefined}
>
	{#if showShimmer}
		<span aria-hidden="true" class="vs-badge-shimmer"></span>
	{/if}
	{#if variant === "dot"}
		<span aria-hidden="true" class="vs-badge-dot" data-animate={animate ? "true" : "false"}></span>
	{/if}
	<span>{@render children?.()}</span>
	{#if showDismiss}
		<button
			type="button"
			class="vs-badge-x"
			aria-label={dismissLabel ?? "移除"}
			onclick={(e) => {
				e.stopPropagation();
				onDismiss?.();
			}}
		>
			<svg aria-hidden="true" width="10" height="10" viewBox="0 0 14 14" fill="none">
				<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
			</svg>
		</button>
	{/if}
</Badge>
