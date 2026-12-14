<script lang="ts">
	import { untrack } from "svelte";
	import { format, roll, type DigitsProps } from "../digits";
	let { value, rolling, pad, locale, onComplete }: DigitsProps = $props();
	let next = $derived(format(value, pad, locale));
	let previous = untrack(() => next);
	let node: HTMLSpanElement;
	$effect(() => {
		const cancel = roll(node, previous, next, onComplete, untrack(() => rolling));
		previous = next;
		return cancel;
	});
</script>

<div class="readout">
	<span class="sr-only" aria-live="polite">{next}</span><span aria-hidden="true" bind:this={node}
		>{#each [...next] as c, i (next.length - i)}<i>{c}</i>{/each}</span
	>
</div>
