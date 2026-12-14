<script lang="ts">
	import { Skeleton } from "@valar/svelte-ui/skeleton";

	let {
		variant = "shimmer",
		rounded = "md",
		animate = true,
		decorative = true,
		label,
		style = "",
	}: {
		variant?: "shimmer" | "fade";
		rounded?: "none" | "sm" | "md" | "lg" | "full";
		animate?: boolean;
		decorative?: boolean;
		label?: string | null;
		style?: string;
	} = $props();

	const isDecorative = $derived(decorative || label === null);
</script>

<div
	class="vs-skeleton"
	data-variant={variant}
	data-rounded={rounded}
	data-animate={animate ? "true" : "false"}
	{style}
	aria-hidden={isDecorative ? true : undefined}
	role={isDecorative ? undefined : "status"}
	aria-live={isDecorative ? undefined : "polite"}
	aria-label={isDecorative ? undefined : label ?? (animate ? "加载中" : "占位符")}
>
	<Skeleton class="vs-skeleton-base" aria-hidden="true" />
	{#if animate && variant === "shimmer"}
		<span aria-hidden="true" class="vs-skeleton-shimmer"></span>
	{/if}
</div>
