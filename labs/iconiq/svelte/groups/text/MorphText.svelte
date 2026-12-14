<script lang="ts">
	import { findLongest, MORPH_DURATION_MS, nextUid, prefersReducedMotion } from "../../../groups/text/logic";

	let {
		words,
		interval = 2800,
		subtext,
		paused = false,
		stepSignal = 0,
		onChange,
	}: {
		words: readonly string[];
		interval?: number;
		subtext?: string;
		paused?: boolean;
		stepSignal?: number;
		onChange?: (index: number, word: string) => void;
	} = $props();

	const filterId = nextUid("vt-morph");
	let activeIndex = $state(0);
	let prevIndex = $state<number | null>(null);
	let tick = $state(0);
	const reduced = prefersReducedMotion();
	let lastStep = 0;

	const longest = $derived(findLongest(words));
	const currentWord = $derived(words[activeIndex] ?? words[0] ?? "");
	const exitingWord = $derived(prevIndex !== null ? words[prevIndex] : null);

	let exitTimer: ReturnType<typeof setTimeout> | undefined;

	function advance() {
		if (words.length <= 1) return;
		const prev = activeIndex;
		const next = (prev + 1) % words.length;
		prevIndex = prev;
		activeIndex = next;
		tick += 1;
		onChange?.(next, words[next]);
		if (exitTimer !== undefined) clearTimeout(exitTimer);
		exitTimer = setTimeout(() => {
			prevIndex = null;
		}, MORPH_DURATION_MS);
	}

	$effect(() => {
		if (stepSignal > 0 && stepSignal !== lastStep) {
			lastStep = stepSignal;
			advance();
		}
	});

	$effect(() => {
		if (paused || words.length <= 1) return;
		const id = setInterval(advance, interval);
		return () => clearInterval(id);
	});

	$effect(() => {
		return () => {
			if (exitTimer !== undefined) clearTimeout(exitTimer);
		};
	});
</script>

{#if words.length > 0}
	<div class="vt-morph-root">
		<svg aria-hidden="true" focusable="false" class="vt-morph-svg">
			<defs>
				<filter id={filterId}>
					<feColorMatrix
						in="SourceGraphic"
						result="goo"
						type="matrix"
						values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9"
					/>
					<feComposite in="SourceGraphic" in2="goo" operator="atop" />
				</filter>
			</defs>
		</svg>
		<span class="vt-morph-box" style={reduced ? undefined : `filter: url(#${filterId})`}>
			<span aria-hidden="true" class="vt-morph-sizer">{longest}</span>
			<span aria-live="polite" class="vt-morph-layer">
				{#key tick}
					{#if exitingWord && !reduced}
						<span aria-hidden="true" class="vt-morph-word vt-morph-word--exit">{exitingWord}</span>
					{/if}
					<span class={tick > 0 && !reduced ? "vt-morph-word vt-morph-word--enter" : "vt-morph-word"}>
						{currentWord}
					</span>
				{/key}
			</span>
		</span>
		{#if subtext}
			<p class="vt-morph-subtext">{subtext}</p>
		{/if}
	</div>
{/if}
