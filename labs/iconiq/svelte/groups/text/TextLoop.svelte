<script lang="ts">
	import { findLongest, prefersReducedMotion } from "../../../groups/text/logic";

	let {
		items,
		interval = 1.5,
		paused = false,
		stepSignal = 0,
		onIndexChange,
	}: {
		items: readonly string[];
		interval?: number;
		paused?: boolean;
		stepSignal?: number;
		onIndexChange?: (index: number, item: string) => void;
	} = $props();

	let index = $state(0);
	let prevIndex = $state<number | null>(null);
	let tick = $state(0);
	const reduced = prefersReducedMotion();
	let lastStep = 0;

	const longest = $derived(findLongest(items));
	const currentItem = $derived(items[index] ?? items[0] ?? "");
	const exitingItem = $derived(prevIndex !== null ? items[prevIndex] : null);

	let exitTimer: ReturnType<typeof setTimeout> | undefined;

	function advance() {
		if (items.length <= 1) return;
		const prev = index;
		const next = (prev + 1) % items.length;
		prevIndex = prev;
		index = next;
		tick += 1;
		onIndexChange?.(next, items[next]);
		if (exitTimer !== undefined) clearTimeout(exitTimer);
		exitTimer = setTimeout(() => {
			prevIndex = null;
		}, 320);
	}

	$effect(() => {
		if (stepSignal > 0 && stepSignal !== lastStep) {
			lastStep = stepSignal;
			advance();
		}
	});

	$effect(() => {
		if (paused || items.length <= 1) return;
		const id = setInterval(advance, interval * 1000);
		return () => clearInterval(id);
	});

	$effect(() => {
		return () => {
			if (exitTimer !== undefined) clearTimeout(exitTimer);
		};
	});
</script>

{#if items.length > 0}
	<span class="vt-loop">
		<span aria-hidden="true" class="vt-loop-sizer">{longest}</span>
		<span class="vt-loop-clip" aria-live="polite">
			{#key tick}
				{#if exitingItem && !reduced}
					<span aria-hidden="true" class="vt-loop-item vt-loop-item--exit">{exitingItem}</span>
				{/if}
				<span class={tick > 0 && !reduced ? "vt-loop-item vt-loop-item--enter" : "vt-loop-item"}>
					{currentItem}
				</span>
			{/key}
		</span>
	</span>
{/if}
