<script lang="ts">
	import {
		isReducedMotion,
		resolveVerifiedBadgePixelSize,
		resolveVerifiedBadgeStrokeWidth,
		SCALLOP_MASK_URL,
		SCALLOP_PATH,
		type VerifiedBadgeSize,
		type VerifiedBadgeTone,
		type VerifiedBadgeVariant,
	} from "../../../groups/status/data";

	let {
		variant = "shimmer",
		size = "md",
		tone = "brand",
		decorative = false,
		ariaLabel = "已认证",
	}: {
		variant?: VerifiedBadgeVariant;
		size?: VerifiedBadgeSize | number;
		tone?: VerifiedBadgeTone;
		decorative?: boolean;
		ariaLabel?: string;
	} = $props();

	const px = $derived(resolveVerifiedBadgePixelSize(size));
	const checkSize = $derived(px * 0.5);
	const strokeWidth = $derived(resolveVerifiedBadgeStrokeWidth(px));
	const showShimmer = $derived(variant === "shimmer" && !isReducedMotion());
</script>

<span
	class="vs-verified"
	data-tone={tone}
	style="width: {px}px; height: {px}px;"
	aria-hidden={decorative ? true : undefined}
	role={decorative ? undefined : "img"}
	aria-label={decorative ? undefined : ariaLabel}
>
	<svg aria-hidden="true" width={px} height={px} viewBox="0 0 22 22">
		<path d={SCALLOP_PATH} fill="currentColor" />
	</svg>
	{#if showShimmer}
		<span
			aria-hidden="true"
			class="vs-verified-shimmer"
			style="mask-image: {SCALLOP_MASK_URL}; -webkit-mask-image: {SCALLOP_MASK_URL};"
		></span>
	{/if}
	<svg
		aria-hidden="true"
		width={checkSize}
		height={checkSize}
		viewBox="0 0 24 24"
		fill="none"
		stroke="white"
		stroke-width={strokeWidth}
		stroke-linecap="round"
		stroke-linejoin="round"
		style="position: absolute; inset: 0; margin: auto;"
	>
		<polyline points="5 12.5 10 17.5 19 7.5" />
	</svg>
</span>
