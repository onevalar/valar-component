<script lang="ts">
	import {
		firstEnabledIndex,
		isRtl,
		lastEnabledIndex,
		nextEnabledIndex,
		type SegmentedOption,
	} from "../../../groups/actions/data";

	let {
		options,
		value,
		orientation = "horizontal",
		disabled = false,
		name,
		ariaLabel = "分段选择",
		onValueChange,
	}: {
		options: SegmentedOption[];
		value: string;
		orientation?: "horizontal" | "vertical";
		disabled?: boolean;
		name?: string;
		ariaLabel?: string;
		onValueChange: (val: string) => void;
	} = $props();

	let groupEl = $state<HTMLDivElement | null>(null);
	let btnEls = $state<Record<string, HTMLButtonElement | null>>({});
	let rect = $state<{ left: number; top: number; width: number; height: number } | null>(null);

	function measure() {
		const active = btnEls[value];
		if (!active) {
			rect = null;
			return;
		}
		rect = {
			left: active.offsetLeft,
			top: active.offsetTop,
			width: active.offsetWidth,
			height: active.offsetHeight,
		};
	}

	$effect(() => {
		void value;
		void orientation;
		measure();
		const container = groupEl;
		if (!container) return;
		const ro = new ResizeObserver(measure);
		ro.observe(container);
		return () => ro.disconnect();
	});

	function onkeydown(e: KeyboardEvent, idx: number) {
		if (disabled) return;
		const rtl = isRtl(groupEl);
		let target = -1;
		if (e.key === "ArrowRight") target = nextEnabledIndex(options, idx, orientation === "horizontal" && rtl ? -1 : 1);
		else if (e.key === "ArrowLeft") target = nextEnabledIndex(options, idx, orientation === "horizontal" && rtl ? 1 : -1);
		else if (e.key === "ArrowDown") target = nextEnabledIndex(options, idx, 1);
		else if (e.key === "ArrowUp") target = nextEnabledIndex(options, idx, -1);
		else if (e.key === "Home") target = firstEnabledIndex(options);
		else if (e.key === "End") target = lastEnabledIndex(options);
		else return;
		e.preventDefault();
		if (target >= 0) {
			const next = options[target];
			onValueChange(next.value);
			btnEls[next.value]?.focus();
		}
	}
</script>

<div
	bind:this={groupEl}
	role="radiogroup"
	aria-label={ariaLabel}
	aria-orientation={orientation}
	aria-disabled={disabled || undefined}
	data-orientation={orientation}
	class="act-segmented"
>
	{#if name && !disabled}
		<input type="hidden" {name} {value} />
	{/if}
	{#if rect}
		<span
			aria-hidden="true"
			class="act-segmented-indicator"
			style={`left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`}
		></span>
	{/if}
	{#each options as opt, idx (opt.value)}
		{@const selected = opt.value === value}
		{@const optDisabled = disabled || Boolean(opt.disabled)}
		<button
			bind:this={btnEls[opt.value]}
			type="button"
			role="radio"
			aria-checked={selected}
			aria-disabled={optDisabled || undefined}
			disabled={optDisabled}
			tabindex={selected && !optDisabled ? 0 : -1}
			class="act-segmented-option"
			onclick={() => !optDisabled && !selected && onValueChange(opt.value)}
			onkeydown={(e) => onkeydown(e, idx)}
		>
			{opt.label}
		</button>
	{/each}
</div>
