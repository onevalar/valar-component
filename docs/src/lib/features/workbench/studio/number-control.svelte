<script lang="ts">
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";
	import { wb } from "../copy.js";

	let {
		label,
		value,
		min,
		max,
		step = 1,
		unit = "",
		compact = false,
		disabled = false,
		onedit,
	}: {
		label: string;
		value: number;
		min: number;
		max: number;
		step?: number;
		unit?: string;
		compact?: boolean;
		disabled?: boolean;
		onedit: (next: number) => void;
	} = $props();
	let input = $state<HTMLInputElement | null>(null);
	let track = $state<HTMLElement>();
	function edit(n: number) {
		const next = Number((min + Math.round((n - min) / step) * step).toFixed(6));
		const bounded = Math.max(min, Math.min(next, max));
		if (bounded !== value) onedit(bounded);
		return bounded;
	}
	function commit(el: HTMLInputElement) {
		const n = Number(el.value.trim());
		el.value = String(el.value.trim() && Number.isFinite(n) ? edit(n) : value);
	}
	function focusTrack() {
		track?.querySelector<HTMLElement>('[role="slider"]')?.focus({ preventScroll: true });
	}
</script>

<div
	class={["flex min-w-0 items-center", compact ? "gap-2" : "gap-3"]}
	role="group"
	aria-label={label}
	bind:this={track}
>
	<Slider
		type="single"
		{min}
		{max}
		{step}
		{disabled}
		{value}
		class="min-w-0 flex-1"
		aria-label={label}
		aria-valuetext={(value + " " + unit).trim()}
		onValueChange={edit}
		onkeydown={(event) => {
			if (event.key !== "Enter") return;
			event.preventDefault();
			input?.focus();
			input?.select();
		}}
	/>
	<div class={["relative shrink-0", compact ? "w-[68px]" : "w-[72px]"]}>
		<Input
			bind:ref={input}
			type="text"
			inputmode="decimal"
			{disabled}
			class={["h-7 pl-1.5 text-right text-xs tabular-nums md:text-xs", unit ? "pr-6" : "pr-2"]}
			value={String(value)}
			aria-label={label + wb("数值", " value")}
			onblur={(e) => commit(e.currentTarget)}
			onkeydown={(e) => {
				if (e.isComposing) return;
				if (e.key === "Enter" || e.key === "Escape") {
					e.preventDefault();
					e.stopPropagation();
					if (e.key === "Escape") e.currentTarget.value = String(value);
					focusTrack();
				} else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
					e.preventDefault();
					e.currentTarget.value = String(edit(value + (e.key === "ArrowUp" ? step : -step)));
				}
			}}
		/>
		{#if unit}<span
				class="pointer-events-none absolute inset-y-0 right-1.5 flex items-center text-[11px] text-muted-foreground"
				>{unit}</span
			>{/if}
	</div>
</div>
