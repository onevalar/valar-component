<script lang="ts">
	import { onMount } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import {
		distributeIntoColumns,
		isReducedMotion,
		type LogoEntry,
	} from "../../../groups/content/data";

	let {
		logos,
		columnCount = 3,
		direction = "ltr",
		intervalMs = 1600,
		onCycle,
	}: {
		logos: LogoEntry[];
		columnCount?: number;
		direction?: "ltr" | "rtl";
		intervalMs?: number;
		onCycle?: (step: number) => void;
	} = $props();

	const columns = $derived(distributeIntoColumns(logos, columnCount));
	let step = $state(0);
	let inView = $state(true);
	let gridEl: HTMLDivElement | undefined = $state();
	const reduced = isReducedMotion();

	onMount(() => {
		let observer: IntersectionObserver | undefined;
		if (gridEl && typeof IntersectionObserver !== "undefined") {
			observer = new IntersectionObserver(([entry]) => {
				inView = entry.isIntersecting;
			});
			observer.observe(gridEl);
		}
		let timer: number | undefined;
		if (!reduced) {
			timer = window.setInterval(() => {
				if (document.hidden || !inView) return;
				step += 1;
			}, intervalMs);
		}
		return () => {
			observer?.disconnect();
			if (timer !== undefined) window.clearInterval(timer);
		};
	});

	function handleNext() {
		step += 1;
		onCycle?.(step);
	}
</script>

<div class="vc-logos-wrap">
	<div
		bind:this={gridEl}
		class="vc-logos-grid"
		style:grid-template-columns={`repeat(${columns.length}, minmax(0, 1fr))`}
	>
		{#each columns as col, colIdx (colIdx)}
			{@const active = col[step % col.length]}
			{@const delayMs = reduced
				? 0
				: (direction === "rtl" ? columns.length - 1 - colIdx : colIdx) * 125}
			<div class="vc-logos-col">
				<div aria-hidden="true" class="vc-logos-spacer">
					<span class="vc-logo-chip">
						<span class="vc-logo-mark">{col[0]?.mark}</span>
						<span>{col[0]?.name}</span>
					</span>
				</div>
				{#key `${colIdx}-${step}`}
					<div class="vc-logos-slot" style={`--vc-logo-delay:${delayMs}ms`}>
						<span class="vc-logo-chip">
							<span class="vc-logo-mark">{active.mark}</span>
							<span>{active.name}</span>
						</span>
					</div>
				{/key}
			</div>
		{/each}
	</div>
	<div class="vc-ribbon-bar">
		<span class="vc-ribbon-status">
			{reduced ? "减动模式（点击手动轮换）" : `第 ${step + 1} 轮 · ${columns.length} 列`}
		</span>
		<Button onclick={handleNext} size="sm" variant="outline">下一组</Button>
	</div>
</div>
