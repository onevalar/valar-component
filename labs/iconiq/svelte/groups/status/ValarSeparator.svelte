<script lang="ts">
	import type { Snippet } from "svelte";
	import { Separator } from "@valar/svelte-ui/separator";

	let {
		orientation = "horizontal",
		variant = "line",
		tone = "default",
		spacing = "none",
		decorative = true,
		label,
	}: {
		orientation?: "horizontal" | "vertical";
		variant?: "line" | "dashed" | "dotted";
		tone?: "default" | "muted" | "brand" | "destructive";
		spacing?: "none" | "sm" | "md" | "lg";
		decorative?: boolean;
		label?: Snippet;
	} = $props();
</script>

{#if label}
	<div class="vs-sep-label">
		<Separator decorative class="vs-sep" data-variant={variant} data-tone={tone} />
		<span class="vs-sep-label-text">{@render label()}</span>
		<Separator decorative class="vs-sep" data-variant={variant} data-tone={tone} />
	</div>
{:else}
	<Separator
		{orientation}
		{decorative}
		class="vs-sep"
		data-variant={variant}
		data-tone={tone}
		data-spacing={spacing}
	/>
{/if}
