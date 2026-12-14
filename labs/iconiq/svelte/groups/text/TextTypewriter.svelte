<script lang="ts">
	import { createTypewriterEngine, prefersReducedMotion } from "../../../groups/text/logic";

	let {
		text,
		duration = 3,
		glitch = true,
		loop = true,
		paused = false,
		replayKey = 0,
		onComplete,
	}: {
		text: string;
		duration?: number;
		glitch?: boolean;
		loop?: boolean;
		paused?: boolean;
		replayKey?: number;
		onComplete?: () => void;
	} = $props();

	let displayed = $state("");
	let showCursor = $state(false);
	let engine: ReturnType<typeof createTypewriterEngine> | null = null;

	$effect(() => {
		void replayKey;
		const instance = createTypewriterEngine({
			text,
			durationSec: duration,
			glitch,
			loop,
			reduced: prefersReducedMotion(),
			onText: (v) => {
				displayed = v;
			},
			onCursor: (v) => {
				showCursor = v;
			},
			onComplete,
		});
		engine = instance;
		if (paused) instance.setPaused(true);
		return () => {
			instance.destroy();
			if (engine === instance) engine = null;
		};
	});

	$effect(() => {
		engine?.setPaused(paused);
	});
</script>

<div class="vt-typewriter">
	<span aria-live="polite">
		{displayed}{#if showCursor}<span aria-hidden="true" class="vt-typewriter-cursor">|</span>{/if}
	</span>
</div>
