<script lang="ts">
	import { Spinner } from "@valar/svelte-ui/spinner";
	import { buildMatrixCells } from "../../../groups/status/data";

	let {
		variant = "ring",
		size = "md",
		decorative = false,
		ariaLabel = "加载中",
	}: {
		variant?: "ring" | "dots" | "matrix";
		size?: "sm" | "md" | "lg";
		decorative?: boolean;
		ariaLabel?: string;
	} = $props();

	const cells = buildMatrixCells(5);
	const ringSizeClass = $derived(size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-6");
</script>

{#if variant === "dots"}
	<span
		class="vs-spinner-dots"
		data-size={size}
		aria-hidden={decorative ? true : undefined}
		role={decorative ? undefined : "status"}
		aria-live={decorative ? undefined : "polite"}
		aria-label={decorative ? undefined : ariaLabel}
	>
		{#each [0, 1, 2] as i (i)}
			<span aria-hidden="true" class="vs-spinner-dot" style="animation-delay: {i * 0.15}s;"></span>
		{/each}
	</span>
{:else if variant === "matrix"}
	<span
		class="vs-spinner-matrix"
		data-size={size}
		aria-hidden={decorative ? true : undefined}
		role={decorative ? undefined : "status"}
		aria-live={decorative ? undefined : "polite"}
		aria-label={decorative ? undefined : ariaLabel}
	>
		{#each cells as cell (cell.index)}
			<span aria-hidden="true" class="vs-spinner-cell" style="--vs-phase: {cell.phase};"></span>
		{/each}
	</span>
{:else}
	<Spinner
		class="vs-spinner-ring {ringSizeClass}"
		data-size={size}
		role={decorative ? "presentation" : "status"}
		aria-live={decorative ? undefined : "polite"}
		aria-label={decorative ? undefined : ariaLabel}
		aria-hidden={decorative ? true : undefined}
	/>
{/if}
