<script lang="ts">
	import { isReducedMotion, watchReducedMotion } from "../../../groups/chat/chat-data";

	const SPARKLE =
		"M 12 3 C 12.9 7.4 16.6 11.1 21 12 C 16.6 12.9 12.9 16.6 12 21 C 11.1 16.6 7.4 12.9 3 12 C 7.4 11.1 11.1 7.4 12 3 Z";
	const TWINKLE =
		"M 19 2.5 C 19.18 4.32 19.68 4.82 21.5 5 C 19.68 5.18 19.18 5.68 19 7.5 C 18.82 5.68 18.32 5.18 16.5 5 C 18.32 4.82 18.82 4.32 19 2.5 Z";

	interface Props {
		words: string[];
		interval?: number;
		showIcon?: boolean;
	}

	let { words, interval = 3200, showIcon = true }: Props = $props();

	let index = $state(0);
	let reduced = $state(isReducedMotion());
	const gradId = `vchat-ti-${Math.random().toString(36).slice(2, 8)}`;

	const word = $derived(words.length > 0 ? words[index % words.length] : "");
	const longest = $derived(words.reduce((a, b) => (a.length >= b.length ? a : b), ""));

	$effect(() => watchReducedMotion((v) => (reduced = v)));

	$effect(() => {
		const _w = words;
		index = 0;
		void _w;
	});

	$effect(() => {
		if (reduced || words.length <= 1) return;
		const timer = window.setInterval(() => {
			index = (index + 1) % words.length;
		}, Math.max(interval, 200));
		return () => window.clearInterval(timer);
	});
</script>

<div class="vchat-think" role="status">
	{#if words.length > 0}<span class="vchat-sr-only">{words[0]}…</span>{/if}
	{#if showIcon}
		<svg class="vchat-think-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
			<defs>
				<linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="5" x2="20" y1="4" y2="20">
					<stop offset="0" stop-color="currentColor" stop-opacity="1" />
					<stop offset="1" stop-color="currentColor" stop-opacity="0.4" />
				</linearGradient>
			</defs>
			<path class={reduced ? undefined : "vchat-think-main"} d={SPARKLE} fill={`url(#${gradId})`} />
			<path
				class={reduced ? undefined : "vchat-think-twinkle"}
				d={TWINKLE}
				fill="currentColor"
				opacity={reduced ? 0.5 : undefined}
			/>
		</svg>
	{/if}
	{#if words.length > 0}
		<span class="vchat-think-slot" aria-hidden="true">
			<span class="vchat-think-reserve">{longest}</span>
			{#if reduced}
				<span class="vchat-think-static">{words[0]}</span>
			{:else}
				{#key word}
					<span class="vchat-think-word" style={`--vchat-spread:${word.length * 2}px`}>{word}</span>
				{/key}
			{/if}
		</span>
	{/if}
</div>
