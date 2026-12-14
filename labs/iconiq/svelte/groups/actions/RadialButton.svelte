<script lang="ts">
	import type { Snippet } from "svelte";
	import { Button } from "@valar/svelte-ui/button";
	import { getCoverDiameter } from "../../../groups/actions/data";

	let {
		disabled = false,
		loading = false,
		onclick,
		children,
	}: {
		disabled?: boolean;
		loading?: boolean;
		onclick?: () => void;
		children?: Snippet;
	} = $props();

	let hovered = $state(false);
	let pressed = $state(false);
	let origin = $state({ x: 0, y: 0, size: 0 });
	const isDisabled = $derived(disabled || loading);
	const showFill = $derived(!isDisabled && (hovered || pressed));

	function updateOrigin(el: HTMLElement | null, x: number, y: number) {
		if (!el) return;
		const rect = el.getBoundingClientRect();
		origin = { x, y, size: getCoverDiameter(rect.width, rect.height, x, y) };
	}

	function updateCenter(el: HTMLElement | null) {
		if (!el) return;
		const rect = el.getBoundingClientRect();
		updateOrigin(el, rect.width / 2, rect.height / 2);
	}
</script>

<Button
	variant="outline"
	size="default"
	class="act-radial"
	disabled={isDisabled}
	aria-busy={loading || undefined}
	data-fill={showFill ? "true" : "false"}
	data-pressed={pressed ? "true" : "false"}
	{onclick}
	onpointerenter={(e) => {
		if (isDisabled) return;
		const r = e.currentTarget.getBoundingClientRect();
		updateOrigin(e.currentTarget, e.clientX - r.left, e.clientY - r.top);
		hovered = true;
	}}
	onpointerleave={() => {
		hovered = false;
		pressed = false;
	}}
	onpointerdown={(e) => {
		if (isDisabled || e.button !== 0) return;
		const r = e.currentTarget.getBoundingClientRect();
		updateOrigin(e.currentTarget, e.clientX - r.left, e.clientY - r.top);
		pressed = true;
		hovered = true;
	}}
	onpointerup={() => (pressed = false)}
	onpointercancel={() => (pressed = false)}
	onfocus={(e) => {
		if (isDisabled) return;
		if (e.currentTarget.matches(":focus-visible")) {
			updateCenter(e.currentTarget);
			hovered = true;
		}
	}}
	onblur={() => {
		hovered = false;
		pressed = false;
	}}
	onkeydown={(e) => {
		if (isDisabled || e.repeat) return;
		if (e.key === " " || e.key === "Enter") {
			updateCenter(e.currentTarget);
			pressed = true;
			hovered = true;
		}
	}}
	onkeyup={(e) => {
		if (e.key === " " || e.key === "Enter") {
			pressed = false;
			if (!e.currentTarget.matches(":focus-visible")) hovered = false;
		}
	}}
>
	<span
		aria-hidden="true"
		class="act-radial-fill"
		style={`left:${origin.x}px;top:${origin.y}px;width:${origin.size}px;height:${origin.size}px`}
	></span>
	<span class="act-radial-label">{@render children?.()}</span>
</Button>
