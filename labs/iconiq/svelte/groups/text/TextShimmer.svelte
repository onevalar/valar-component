<script lang="ts">
	import { shimmerSpreadPx } from "../../../groups/text/logic";

	let {
		text,
		as = "p",
		duration = 2,
		spread = 2,
		paused = false,
	}: {
		text: string;
		as?: string;
		duration?: number;
		spread?: number;
		paused?: boolean;
	} = $props();

	const spreadPx = $derived(shimmerSpreadPx(text, spread));
</script>

<svelte:element
	this={as}
	class={paused ? "vt-shimmer vt-shimmer--paused" : "vt-shimmer"}
	style={`--vt-spread: ${spreadPx}px; --vt-duration: ${duration}s;`}
>
	{text}
</svelte:element>
