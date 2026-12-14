<script lang="ts">
	import {
		createInertiaEngine,
		type InertiaPose,
		prefersReducedMotion,
		splitInertiaWords,
	} from "../../../groups/text/logic";

	let {
		text,
		intensity = 1,
		pulseSignal = 0,
		onKick,
	}: {
		text: string;
		intensity?: number;
		pulseSignal?: number;
		onKick?: (word: string, index: number) => void;
	} = $props();

	const words = $derived(splitInertiaWords(text));
	let poses = $state<InertiaPose[]>([]);
	let engine: ReturnType<typeof createInertiaEngine> | null = null;
	let lastPulse = 0;

	$effect(() => {
		const list = words;
		poses = list.map(() => ({ x: 0, y: 0, rotate: 0 }));
		const instance = createInertiaEngine(list.length, (next) => {
			poses = next;
		});
		engine = instance;
		return () => {
			instance.destroy();
			if (engine === instance) engine = null;
		};
	});

	$effect(() => {
		if (pulseSignal > 0 && pulseSignal !== lastPulse && words.length > 0) {
			lastPulse = pulseSignal;
			engine?.pulseAll(intensity, prefersReducedMotion());
			onKick?.(words[0], 0);
		}
	});

	function poseStyle(index: number) {
		const p = poses[index] ?? { x: 0, y: 0, rotate: 0 };
		return `transform: translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) rotate(${p.rotate.toFixed(2)}deg)`;
	}
</script>

{#if words.length > 0}
	<div
		class="vt-inertia"
		role="group"
		aria-label={text}
		onpointermove={(e) => engine?.pointerMove(e.clientX, e.clientY)}
		onpointerleave={() => engine?.pointerLeave()}
	>
		<span class="sr-only">{text}</span>
		{#each words as word, index (`${word}-${index}`)}
			<span
				aria-hidden="true"
				class="vt-inertia-word"
				style={poseStyle(index)}
				onpointerenter={() => {
					engine?.kick(index, intensity, prefersReducedMotion());
					onKick?.(word, index);
				}}
			>
				{word}
			</span>
		{/each}
	</div>
{/if}
