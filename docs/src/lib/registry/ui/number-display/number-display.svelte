<script lang="ts">
	import { untrack } from "svelte";
	import { format, roll, type NumberDisplayProps } from "./digits.js";
	let { value, rolling, pad, locale, onComplete }: NumberDisplayProps = $props();
	let next = $derived(format(value, pad, locale));
	let previous = untrack(() => next);
	let node: HTMLSpanElement;
	$effect(() => {
		if (!rolling)
			node.getAnimations?.({ subtree: true }).forEach((animation) => animation.finish());
	});
	$effect(() => {
		const cancel = roll(
			node,
			previous,
			next,
			untrack(() => onComplete),
			untrack(() => rolling)
		);
		previous = next;
		return cancel;
	});
</script>

<span data-slot="number-display" class="inline-block overflow-hidden align-bottom tabular-nums">
	<span class="sr-only" aria-live="polite">{next}</span><span
		dir="ltr"
		aria-hidden="true"
		style="display:flex"
		bind:this={node}
		>{#each [...next] as c, i (next.length - i)}<i
				class="relative not-italic before:absolute before:left-0 before:top-[var(--outgoing)] before:content-[attr(data-old)]"
				>{c}</i
			>{/each}</span
	>
</span>
