<script lang="ts">
	import {
		resolveStatusDotConfig,
		STATUS_DOT_SIZE_CONFIG,
		type StatusDotSize,
		type StatusDotState,
		type StatusDotTone,
	} from "../../../groups/status/data";

	let {
		state,
		tone,
		animate,
		size = "md",
		label,
		showLabel = false,
		inline = true,
	}: {
		state?: StatusDotState;
		tone?: StatusDotTone;
		animate?: boolean;
		size?: StatusDotSize;
		label?: string;
		showLabel?: boolean;
		inline?: boolean;
	} = $props();

	const cfg = $derived(resolveStatusDotConfig({ state, tone, animate }));
	const sz = $derived(STATUS_DOT_SIZE_CONFIG[size]);
	const text = $derived(label && label.length > 0 ? label : cfg.label);
</script>

<span
	class="vs-status-dot"
	data-inline={inline ? "true" : "false"}
	role="status"
	aria-live="polite"
	aria-label={showLabel ? undefined : text}
	style="--vs-dot-color: {cfg.color};"
>
	<span aria-hidden="true" class="vs-status-dot-box" style="width: {sz.container}px; height: {sz.container}px;">
		{#if cfg.animate}
			{#each [0, 1.125] as delay (delay)}
				<span
					class="vs-status-dot-ripple"
					style="width: {sz.dot}px; height: {sz.dot}px; animation-delay: {delay}s; --vs-ripple-spread: {sz.rippleSpread};"
				></span>
			{/each}
		{/if}
		<span class="vs-status-dot-core" style="width: {sz.dot}px; height: {sz.dot}px;"></span>
	</span>
	{#if showLabel}
		<span class="vs-status-dot-label">{text}</span>
	{/if}
</span>
