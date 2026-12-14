<script lang="ts">
	import { Slider } from "@valar/svelte-ui/slider";
	import { untrack } from "svelte";
	import {
		formatSliderValue,
		isRtlDocument,
		sliderValueToPercent,
		snapSliderRange,
		snapSliderValue,
		type SliderMark,
	} from "../../../groups/controls/data";

	let {
		value = $bindable<number | [number, number] | undefined>(undefined),
		defaultValue,
		min = 0,
		max = 100,
		step = 1,
		range = false,
		label = "",
		showValue = true,
		formatValue,
		marks = [],
		marksInteractive = true,
		disabled = false,
		readOnly = false,
		invalid = false,
		description = "",
		errorMessage = "",
		name = "",
		onChange,
		onValueCommit,
	}: {
		value?: number | [number, number];
		defaultValue?: number | [number, number];
		min?: number;
		max?: number;
		step?: number;
		range?: boolean;
		label?: string;
		showValue?: boolean;
		formatValue?: (n: number) => string;
		marks?: SliderMark[];
		marksInteractive?: boolean;
		disabled?: boolean;
		readOnly?: boolean;
		invalid?: boolean;
		description?: string;
		errorMessage?: string;
		name?: string;
		onChange?: (value: number | [number, number]) => void;
		onValueCommit?: (value: number | [number, number]) => void;
	} = $props();

	const uid = $props.id();
	let internal = $state<number | [number, number]>(
		untrack(() => {
			if (range) {
				const init = Array.isArray(defaultValue) ? defaultValue : ([25, 75] as [number, number]);
				return snapSliderRange(init, min, max, step);
			}
			const init = typeof defaultValue === "number" ? defaultValue : 50;
			return snapSliderValue(init, min, max, step);
		}),
	);

	const current = $derived<number | [number, number]>(value !== undefined ? value : internal);
	const isRtl = isRtlDocument();
	const dir = isRtl ? "rtl" : "ltr";
	const displayText = $derived(formatSliderValue(current, range, 0, formatValue));
	const labelId = $derived(label ? `${uid}-label` : undefined);
	const descId = $derived(description ? `${uid}-desc` : undefined);
	const errId = $derived(errorMessage ? `${uid}-err` : undefined);
	const describedBy = $derived([descId, errId].filter(Boolean).join(" ") || undefined);
	const showInvalid = $derived(invalid || Boolean(errorMessage));
	const blocked = $derived(disabled || readOnly);

	function commitChange(next: number | [number, number], commit = false) {
		if (value !== undefined) value = next;
		else internal = next;
		onChange?.(next);
		if (commit) onValueCommit?.(next);
	}

	function handleSingleChange(next: number) {
		if (blocked) return;
		commitChange(next);
	}

	function handleRangeChange(next: number[]) {
		if (blocked) return;
		const tuple: [number, number] = [next[0] ?? min, next[1] ?? max];
		commitChange(tuple);
	}

	function handleMarkClick(markVal: number) {
		if (blocked || !marksInteractive) return;
		const snapped = snapSliderValue(markVal, min, max, step);
		if (range && Array.isArray(current)) {
			const chosen: 0 | 1 =
				Math.abs(snapped - current[0]) <= Math.abs(snapped - current[1]) ? 0 : 1;
			const nextTuple: [number, number] =
				chosen === 0
					? [Math.min(snapped, current[1]), current[1]]
					: [current[0], Math.max(snapped, current[0])];
			commitChange(nextTuple, true);
		} else {
			commitChange(snapped, true);
		}
	}
</script>

<div class="vc-slider">
	{#if label || showValue}
		<div class="vc-slider-head">
			{#if label}
				<span id={labelId} class="vc-slider-label">{label}</span>
			{/if}
			{#if showValue}
				<span class="vc-slider-value">{displayText}</span>
			{/if}
		</div>
	{/if}
	<div class="vc-slider-fx" data-invalid={showInvalid ? "true" : undefined}>
		{#if range}
			<Slider
				type="multiple"
				{min}
				{max}
				{step}
				{dir}
				disabled={blocked}
				value={Array.isArray(current) ? current : [min, max]}
				aria-labelledby={labelId}
				aria-label={label ? undefined : "滑块"}
				aria-describedby={describedBy}
				aria-invalid={showInvalid || undefined}
				aria-valuetext={displayText}
				thumbLabels={label ? [`${label}下限`, `${label}上限`] : ["下限", "上限"]}
				onValueChange={handleRangeChange}
				onValueCommit={(next) => {
					const tuple: [number, number] = [next[0] ?? min, next[1] ?? max];
					onValueCommit?.(tuple);
				}}
			/>
		{:else}
			<Slider
				type="single"
				{min}
				{max}
				{step}
				{dir}
				disabled={blocked}
				value={typeof current === "number" ? current : min}
				aria-labelledby={labelId}
				aria-label={label ? undefined : "滑块"}
				aria-describedby={describedBy}
				aria-invalid={showInvalid || undefined}
				aria-valuetext={displayText}
				onValueChange={handleSingleChange}
				onValueCommit={(next) => onValueCommit?.(next)}
			/>
		{/if}
	</div>
	{#if marks.length > 0}
		<div class="vc-slider-marks">
			{#each marks as mark (mark.value)}
				{@const pct = sliderValueToPercent(mark.value, min, max)}
				{@const pos = isRtl ? 100 - pct : pct}
				{@const edge = pos <= 2 ? "start" : pos >= 98 ? "end" : undefined}
				<button
					type="button"
					class="vc-slider-mark"
					data-edge={edge}
					disabled={blocked || !marksInteractive}
					style="left: {pos}%;"
					onclick={() => handleMarkClick(mark.value)}
				>
					{mark.label ?? mark.value}
				</button>
			{/each}
		</div>
	{/if}
	{#if name}
		{#if range && Array.isArray(current)}
			<input type="hidden" name="{name}[0]" value={current[0]} {disabled} />
			<input type="hidden" name="{name}[1]" value={current[1]} {disabled} />
		{:else}
			<input type="hidden" {name} value={current as number} {disabled} />
		{/if}
	{/if}
	{#if description}
		<p id={descId} class="vc-slider-desc">{description}</p>
	{/if}
	{#if errorMessage}
		<p id={errId} class="vc-slider-error" role="alert">{errorMessage}</p>
	{/if}
</div>
