<script lang="ts">
	import ComponentTuner from "./component-tuner.svelte";
	import AuraPreview from "./studio/aura-preview.svelte";
	import TunerFrame from "./tuner-frame.svelte";
	import { EDGE_AURA_SPEC, type AuraValues } from "./edge-aura-tuning.js";
	import type { TunerCanvasState } from "./tuner.js";
	import type { Snippet } from "svelte";
	let { children: example }: { children: Snippet } = $props();
</script>

{#snippet canvas(_pane: "current" | "before", state: TunerCanvasState<AuraValues>)}
	{#if state.overrides.mode === "viewport"}<TunerFrame
			component="edge-aura"
			{state}
		/>{:else}<AuraPreview {state} />{/if}
{/snippet}
<ComponentTuner spec={EDGE_AURA_SPEC} {canvas} focused>
	{#snippet children(state)}
		{#if Object.keys(state.overrides).length}
			{@render canvas("current", state)}
		{:else}
			{@render example()}
		{/if}
	{/snippet}
</ComponentTuner>
