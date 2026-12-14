<script lang="ts">
	import { onMount } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import { isReducedMotion } from "../../../groups/content/data";

	let {
		items,
		duration = 12,
		reverse = false,
		fadeEdges = false,
		variant = "default",
		pauseOnHover = true,
		onPauseChange,
	}: {
		items: string[];
		duration?: number;
		reverse?: boolean;
		fadeEdges?: boolean;
		variant?: "default" | "brand" | "warning";
		pauseOnHover?: boolean;
		onPauseChange?: (paused: boolean) => void;
	} = $props();

	let manualPaused = $state(false);
	let hiddenPaused = $state(false);
	const reduced = isReducedMotion();
	const paused = $derived(manualPaused || hiddenPaused || reduced);

	onMount(() => {
		const onVis = () => (hiddenPaused = document.hidden);
		onVis();
		document.addEventListener("visibilitychange", onVis);
		return () => document.removeEventListener("visibilitychange", onVis);
	});

	function togglePause() {
		manualPaused = !manualPaused;
		onPauseChange?.(manualPaused);
	}
</script>

<div class="vc-stage">
	<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
	<div
		aria-label={items.join("，")}
		class="vc-ribbon vc-focus"
		data-pause-hover={pauseOnHover}
		data-variant={variant}
		role="region"
		tabindex={0}
	>
		{#if reduced}
			<div class="vc-ribbon-static">
				{#each items as item (item)}
					<span>{item}</span>
				{/each}
			</div>
		{:else}
			<div class="vc-ribbon-viewport" data-fade={fadeEdges}>
				<div
					class="vc-ribbon-track"
					data-direction={reverse ? "reverse" : "forward"}
					data-paused={paused}
					style={`--vc-ribbon-duration:${duration}s`}
				>
					{#each [0, 1] as half (half)}
						<div aria-hidden={half === 1 || undefined} class="vc-ribbon-half">
							{#each [0, 1] as rep (rep)}
								<span class="vc-ribbon-seg">
									{#each items as text, idx (text)}
										<span>
											{#if idx > 0}<span class="vc-ribbon-sep">·</span>{/if}{text}
										</span>
									{/each}
								</span>
							{/each}
						</div>
					{/each}
				</div>
			</div>
		{/if}
	</div>
	<div class="vc-ribbon-bar">
		<span class="vc-ribbon-status">
			{reduced ? "已开启减动（静态展示）" : manualPaused ? "已暂停滚动" : "连续滚动中"}
		</span>
		<Button disabled={reduced} onclick={togglePause} size="sm" variant="outline">
			{manualPaused ? "恢复滚动" : "暂停滚动"}
		</Button>
	</div>
</div>
