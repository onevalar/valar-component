<script lang="ts">
	import { computeScrollPercent } from "../../../groups/data/data";

	let {
		container,
		position = "right",
		tickCount = 28,
		showLabel = true,
	}: {
		container: HTMLElement | null;
		position?: "left" | "right" | "bottom-right";
		tickCount?: number;
		showLabel?: boolean;
	} = $props();

	let pct = $state(0);
	const ticks = $derived(Array.from({ length: tickCount }, (_, i) => i));
	const rounded = $derived(Math.round(pct));
	const labelSide = $derived(position === "left" ? "right" : "left");

	$effect(() => {
		const el = container;
		if (!el) return;
		const update = () => {
			pct = computeScrollPercent(el);
		};
		update();
		el.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update, { passive: true });
		const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
		ro?.observe(el);
		return () => {
			el.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			ro?.disconnect();
		};
	});
</script>

<div
	class="dg-sp"
	data-position={position}
	role="progressbar"
	aria-label="Scroll progress"
	aria-valuemin={0}
	aria-valuemax={100}
	aria-valuenow={rounded}
	aria-valuetext="{rounded}%"
>
	<div class="dg-sp-track">
		<div class="dg-sp-ticks" aria-hidden="true">
			{#each ticks as i (i)}
				<span class="dg-sp-tick dg-sp-tick-muted"></span>
			{/each}
		</div>
		<div class="dg-sp-fill" style="height: {pct}%" aria-hidden="true">
			<div class="dg-sp-ticks">
				{#each ticks as i (i)}
					<span class="dg-sp-tick dg-sp-tick-solid"></span>
				{/each}
			</div>
		</div>
		{#if showLabel}
			<div class="dg-sp-label" data-side={labelSide} style="top: {pct}%">
				<span class="dg-sp-dash" aria-hidden="true"></span>
				<span>{rounded}</span>
			</div>
		{/if}
	</div>
</div>
