<script lang="ts">
	import {
		buildRevealUnits,
		isCoarsePointer,
		prefersReducedMotion,
		type RevealSplitMode,
	} from "../../../groups/text/logic";

	let {
		text,
		as = "p",
		split = "word",
		stagger = 0.09,
		delay = 0,
		blur = 12,
		yOffset = "40%",
		replayKey = 0,
	}: {
		text: string | readonly string[];
		as?: string;
		split?: RevealSplitMode;
		stagger?: number;
		delay?: number;
		blur?: number;
		yOffset?: string | number;
		replayKey?: number;
	} = $props();

	const parsed = $derived(buildRevealUnits(text, split, delay, stagger));
	const useBlur = $derived(!isCoarsePointer() && !prefersReducedMotion() && blur > 0);
	const yVal = $derived(typeof yOffset === "number" ? `${yOffset}px` : yOffset);
</script>

{#if parsed.accessibleText}
	<span class="sr-only">{parsed.accessibleText}</span>
	{#key `${replayKey}-${split}`}
		<svelte:element this={as} class="vt-reveal" aria-hidden="true">
			{#each parsed.unitsByLine as row, lineIdx (lineIdx)}
				<span class="vt-reveal-line">
					{#each row as item (item.key)}
						<span
							class={useBlur ? "vt-reveal-unit" : "vt-reveal-unit vt-reveal-unit--noblur"}
							style={`--vt-delay: ${item.delaySec}s; --vt-blur: ${blur}px; --vt-y: ${yVal};`}
						>
							{item.unit}{#if item.spaceAfter}<span class="vt-reveal-space">&nbsp;</span>{/if}
						</span>
					{/each}
				</span>
			{/each}
		</svelte:element>
	{/key}
{/if}
