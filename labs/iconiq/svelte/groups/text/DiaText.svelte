<script lang="ts">
	import {
		buildDiaGradient,
		DIA_DEFAULT_COLORS,
		DIA_SWEEP_START,
		prefersReducedMotion,
		runDiaSweep,
	} from "../../../groups/text/logic";

	let {
		text,
		colors = DIA_DEFAULT_COLORS,
		textColor = "var(--foreground)",
		duration = 1.5,
		delay = 0,
		repeat = false,
		repeatDelay = 0.5,
		fixedWidth = false,
		replayKey = 0,
		onCycle,
	}: {
		text: string | readonly string[];
		colors?: readonly string[];
		textColor?: string;
		duration?: number;
		delay?: number;
		repeat?: boolean;
		repeatDelay?: number;
		fixedWidth?: boolean;
		replayKey?: number;
		onCycle?: (index: number, value: string) => void;
	} = $props();

	let rootEl: HTMLSpanElement | undefined = $state();
	let activeIndex = $state(0);
	let pos = $state(DIA_SWEEP_START);
	let widths = $state<number[]>([]);
	let swapTick = $state(0);

	const texts = $derived((Array.isArray(text) ? text : [text]).filter(Boolean));
	const textKey = $derived(texts.join("\0"));
	const isMulti = $derived(texts.length > 1);
	const currentText = $derived(texts[activeIndex] ?? texts[0] ?? "");
	const gradient = $derived(buildDiaGradient(pos, colors, textColor));
	const containerWidth = $derived.by(() => {
		if (!isMulti || widths.length === 0) return undefined;
		if (fixedWidth) return `${Math.ceil(Math.max(...widths))}px`;
		const w = widths[activeIndex];
		return w != null ? `${Math.ceil(w)}px` : undefined;
	});

	$effect(() => {
		void textKey;
		activeIndex = 0;
	});

	$effect(() => {
		const el = rootEl;
		const list = texts;
		if (!el || list.length <= 1) {
			widths = [];
			return;
		}
		const ghost = document.createElement("span");
		ghost.className = el.className;
		Object.assign(ghost.style, {
			position: "absolute",
			visibility: "hidden",
			pointerEvents: "none",
			width: "auto",
			whiteSpace: "nowrap",
		});
		el.parentElement?.appendChild(ghost);
		widths = list.map((entry) => {
			ghost.textContent = entry;
			return ghost.getBoundingClientRect().width;
		});
		ghost.remove();
	});

	$effect(() => {
		void replayKey;
		void textKey;
		const list = texts;
		const idx = activeIndex;
		if (list.length === 0) return;

		let repeatTimer: ReturnType<typeof setTimeout> | undefined;
		const stop = runDiaSweep({
			durationSec: duration,
			delaySec: delay,
			reduced: prefersReducedMotion(),
			onFrame: (p) => {
				pos = p;
			},
			onComplete() {
				if (!repeat || list.length <= 1) return;
				repeatTimer = setTimeout(() => {
					const next = (idx + 1) % list.length;
					activeIndex = next;
					swapTick += 1;
					onCycle?.(next, list[next]);
				}, repeatDelay * 1000);
			},
		});

		return () => {
			stop();
			if (repeatTimer !== undefined) clearTimeout(repeatTimer);
		};
	});
</script>

{#if texts.length > 0}
	<span
		bind:this={rootEl}
		class={isMulti ? "vt-dia vt-dia--multi" : "vt-dia"}
		style={containerWidth ? `width: ${containerWidth}` : undefined}
	>
		{#key swapTick}
			<span
				aria-hidden="true"
				class={swapTick > 0 ? "vt-dia-ink vt-dia-ink--swap" : "vt-dia-ink"}
				style={`background-image: ${gradient}`}
			>
				{currentText}
			</span>
		{/key}
		<span class="sr-only">{currentText}</span>
	</span>
{/if}
