<script lang="ts">
	import {
		isReducedMotion,
		streamGradientOffset,
		tokenizeStreamText,
		watchReducedMotion,
	} from "../../../groups/chat/chat-data";

	interface Props {
		text: string;
		live?: boolean;
		speed?: number;
		delay?: number;
		settleDelay?: number;
		showCursor?: boolean;
		onComplete?: () => void;
	}

	let {
		text,
		live = false,
		speed = 120,
		delay = 0,
		settleDelay = 300,
		showCursor = true,
		onComplete,
	}: Props = $props();

	let count = $state(0);
	let reduced = $state(isReducedMotion());
	let startTime = 0;
	let completedFor: string | null = null;

	const tokens = $derived(live ? [] : tokenizeStreamText(text));
	const streaming = $derived(!reduced && count < tokens.length);

	$effect(() => watchReducedMotion((v) => (reduced = v)));

	$effect(() => {
		const _t = text;
		count = 0;
		completedFor = null;
		startTime = performance.now();
		void _t;
	});

	$effect(() => {
		const currentText = text;
		const total = tokens.length;
		if (reduced) {
			if (total > 0) count = total;
			if (total > 0 && completedFor !== currentText) {
				completedFor = currentText;
				onComplete?.();
			}
			return;
		}
		if (total === 0 || count >= total) return;
		if (count === 0) startTime = performance.now();
		const target = startTime + delay + (count + 1) * Math.max(speed, 16);
		const timer = window.setTimeout(() => {
			const next = count + 1;
			count = next;
			if (next >= total && completedFor !== currentText) {
				completedFor = currentText;
				onComplete?.();
			}
		}, Math.max(0, target - performance.now()));
		return () => window.clearTimeout(timer);
	});
</script>

<span class="vchat-stream-root">
	{#if live}
		<span style="white-space: pre-wrap">{text}</span>
	{:else if reduced}
		{text}
	{:else}
		<span class="vchat-sr-only">{text}</span>
		<span aria-hidden="true">
			{#each tokens.slice(0, count) as token, idx (`${text}-${idx}`)}
				{#if token.type === "break"}
					<span>{token.value}</span>
				{:else}
					<span class="vchat-stream-word" style={`--vchat-settle:${settleDelay}ms`}>
						<span class="vchat-stream-word-fg">{token.value}</span>
						<span class="vchat-stream-word-grad" style={`background-position:${streamGradientOffset(idx)}`}>
							{token.value}
						</span>
					</span>{" "}
				{/if}
			{/each}
			{#if showCursor && streaming}
				<span class="vchat-stream-cursor"></span>
			{/if}
		</span>
	{/if}
</span>
