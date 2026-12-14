<script lang="ts">
	import type { Snippet } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import { getCoverDiameter, isReducedMotion, type IconName } from "../../../groups/actions/data";
	import ActionIcon from "./ActionIcon.svelte";

	type RippleItem = { id: number; x: number; y: number; size: number };

	let {
		variant = "default",
		size = "md",
		disabled = false,
		disableRipple = false,
		animateSize = false,
		icon,
		iconPosition = "start",
		onclick,
		children,
	}: {
		variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
		size?: "sm" | "md" | "lg";
		disabled?: boolean;
		disableRipple?: boolean;
		animateSize?: boolean;
		icon?: IconName;
		iconPosition?: "start" | "end";
		onclick?: () => void;
		children?: Snippet;
	} = $props();

	let pressed = $state(false);
	let ripples = $state<RippleItem[]>([]);
	let measuredWidth = $state<number | undefined>(undefined);
	let innerEl = $state<HTMLSpanElement | null>(null);
	let seq = 0;

	const valarSize = $derived(size === "md" ? "default" : size);

	$effect(() => {
		if (!animateSize || !innerEl) {
			measuredWidth = undefined;
			return;
		}
		const target = innerEl;
		const btn = target.closest("button");
		if (!btn) return;
		const update = () => {
			const cs = getComputedStyle(btn);
			const pad =
				(parseFloat(cs.paddingLeft) || 0) +
				(parseFloat(cs.paddingRight) || 0) +
				(parseFloat(cs.borderLeftWidth) || 0) +
				(parseFloat(cs.borderRightWidth) || 0);
			measuredWidth = Math.ceil(target.getBoundingClientRect().width + pad);
		};
		update();
		const ro = new ResizeObserver(update);
		ro.observe(target);
		return () => ro.disconnect();
	});

	function handlePointerDown(e: PointerEvent & { currentTarget: HTMLElement }) {
		if (disabled) return;
		pressed = true;
		if (disableRipple || variant === "link" || e.button !== 0 || isReducedMotion()) return;
		const rect = e.currentTarget.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;
		const rSize = getCoverDiameter(rect.width, rect.height, x, y);
		ripples = [...ripples, { id: ++seq, x, y, size: rSize }];
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (disabled || e.repeat) return;
		if (e.key === " " || e.key === "Enter") pressed = true;
	}

	function handleKeyUp(e: KeyboardEvent) {
		if (e.key === " " || e.key === "Enter") pressed = false;
	}

	function removeRipple(id: number) {
		ripples = ripples.filter((r) => r.id !== id);
	}
</script>

<Button
	{variant}
	size={valarSize}
	{disabled}
	class="act-btn"
	data-pressed={pressed ? "true" : "false"}
	style={animateSize && measuredWidth ? `width:${measuredWidth}px` : undefined}
	{onclick}
	onpointerdown={handlePointerDown}
	onpointerup={() => (pressed = false)}
	onpointerleave={() => (pressed = false)}
	onpointercancel={() => (pressed = false)}
	onblur={() => (pressed = false)}
	onkeydown={handleKeyDown}
	onkeyup={handleKeyUp}
>
	<span class="act-ripple-layer" aria-hidden="true">
		{#each ripples as r (r.id)}
			<span
				class="act-ripple"
				style={`left:${r.x}px;top:${r.y}px;width:${r.size}px;height:${r.size}px`}
				onanimationend={() => removeRipple(r.id)}
			></span>
		{/each}
	</span>
	<span bind:this={innerEl} class="act-btn-inner">
		{#if icon && iconPosition === "start"}
			<ActionIcon name={icon} />
		{/if}
		{@render children?.()}
		{#if icon && iconPosition === "end"}
			<ActionIcon name={icon} />
		{/if}
	</span>
</Button>
