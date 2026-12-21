<script lang="ts" module>
	import type { WithElementRef } from "$lib/utils.js";
	import type { HTMLInputAttributes } from "svelte/elements";

	export type NumberFieldProps = WithElementRef<
		Omit<
			HTMLInputAttributes,
			"value" | "defaultValue" | "type" | "min" | "max" | "step" | "children"
		>,
		HTMLInputElement
	> & {
		value?: number;
		defaultValue?: number;
		min?: number;
		max?: number;
		step?: number;
		locale?: string;
		formatOptions?: Intl.NumberFormatOptions;
		onValueChange?: (value: number | undefined) => void;
		decrementLabel?: string;
		incrementLabel?: string;
		invalidMessage?: string;
		/** Layout of the input and controls: `"split"` (left/right, centered value), `"inline"` (left-aligned value, side-by-side buttons on the right), `"stacked"` (left-aligned value, compact up/down buttons on the right), or `"scrub"` (left-aligned value, single unified vertical drag handle on the right). */
		layout?: "split" | "inline" | "stacked" | "scrub";
		/** Controls visibility of the step/scrub controls. `"hover"` reveals them on hover or focus (always visible on touch). */
		controls?: "always" | "hover";
		/** Stepper icon style for `"split"` and `"inline"` layouts: `"plus-minus"` (− / +) or `"arrows"` (‹ / ›). */
		stepperIcon?: "plus-minus" | "arrows";
		/** Whether to show inner vertical divider lines. Defaults to `true` when `layout="split"` and `controls="always"`, `false` otherwise. */
		dividers?: boolean;
		/** Optional short prefix label shown inside the leading edge (for example `"W"` or `"X"`). When `scrub` is enabled, dragging the prefix adjusts the value without interfering with text selection. */
		prefix?: string;
		/** Enables horizontal drag-to-adjust on the `prefix` label (never attaches drag to step buttons or intercepts text selection inside the input). For a right-side vertical drag handle, use `layout="scrub"`. */
		scrub?: boolean;
		/** Enables press-and-hold auto-repeat on the step buttons (380 ms delay, 65 ms interval). */
		repeat?: boolean;
	};
</script>

<script lang="ts">
	import { NumberParser } from "@internationalized/number";
	import { onMount, untrack } from "svelte";
	import { cn } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		defaultValue,
		value = $bindable<number | undefined>(defaultValue),
		min,
		max,
		step = 1,
		locale = "zh-CN",
		formatOptions,
		onValueChange,
		decrementLabel = "减小",
		incrementLabel = "增大",
		invalidMessage = "请输入有效的数字。",
		layout = "split",
		controls = "always",
		stepperIcon = "plus-minus",
		dividers,
		prefix,
		scrub = false,
		repeat = false,
		class: className,
		name,
		form,
		disabled = false,
		readonly = false,
		required = false,
		oninput,
		onblur,
		onkeydown,
		oncompositionstart,
		oncompositionend,
		...restProps
	}: NumberFieldProps = $props();

	const showDividers = $derived(dividers ?? (layout === "split" && controls === "always"));
	const initialValue = untrack(() => value);
	const formatter = $derived(
		new Intl.NumberFormat(locale, {
			...(!formatOptions?.style || formatOptions.style === "decimal"
				? { maximumFractionDigits: 12 }
				: {}),
			...formatOptions,
		})
	);
	const parser = $derived(new NumberParser(locale, formatOptions));
	let text = $state(untrack(() => (value === undefined ? "" : formatter.format(value))));
	let lastValue: number | undefined = untrack(() => value);
	let lastFormatter = untrack(() => formatter);
	let composing = false;
	const parsed = $derived(text.trim() === "" ? undefined : parser.parse(text));
	const invalid = $derived(
		text.trim() !== "" && (parsed === undefined || !Number.isFinite(parsed))
	);
	const outOfRange = $derived(
		parsed !== undefined &&
			((min !== undefined && parsed < min) || (max !== undefined && parsed > max))
	);

	// Do not reformat an edit echoed through bind:value. External updates still win.
	$effect(() => {
		const next = value;
		const currentFormatter = formatter;
		untrack(() => {
			if (!Object.is(next, lastValue) || currentFormatter !== lastFormatter)
				text = next === undefined ? "" : currentFormatter.format(next);
			lastValue = next;
			lastFormatter = currentFormatter;
		});
	});
	$effect(() => {
		if (ref)
			ref.setCustomValidity(
				!disabled && !readonly && (invalid || outOfRange) ? invalidMessage : ""
			);
	});

	function update(next: number | undefined) {
		if (Object.is(value, next)) return;
		lastValue = next;
		value = next;
		onValueChange?.(next);
	}
	function edit() {
		if (composing || disabled || readonly) return;
		update(parsed !== undefined && Number.isFinite(parsed) ? parsed : undefined);
	}
	function normalize(number: number) {
		const increment = Number.isFinite(step) && step > 0 ? step : 1;
		const base = min ?? 0;
		const snapped = base + Math.round((number - base) / increment) * increment;
		// Remove floating-point addition noise without implying arbitrary precision.
		const rounded = Number(snapped.toPrecision(15));
		return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, rounded));
	}
	function commit() {
		if (composing || disabled || readonly) return;
		if (text.trim() === "") {
			update(undefined);
			return;
		}
		if (parsed === undefined || !Number.isFinite(parsed)) return;
		const next = normalize(parsed);
		text = formatter.format(next);
		update(parser.parse(text));
	}
	function spin(direction: number) {
		if (disabled || readonly || composing) return;
		const current = parsed !== undefined && Number.isFinite(parsed) ? parsed : undefined;
		const increment = Number.isFinite(step) && step > 0 ? step : 1;
		const base = min ?? 0;
		const position = ((current ?? base) - base) / increment;
		const grid =
			direction > 0
				? Math.floor(position + 1e-10) + direction
				: Math.ceil(position - 1e-10) + direction;
		const next = normalize(
			current === undefined ? (min ?? Math.min(0, max ?? 0)) : base + grid * increment
		);
		text = formatter.format(next);
		update(parser.parse(text));
		ref?.focus();
	}
	let repeatDelay: ReturnType<typeof setTimeout> | undefined;
	let repeatInterval: ReturnType<typeof setInterval> | undefined;
	let handledByPointer = false;
	let scrubbing = $state(false);
	let scrubState: {
		pointerId: number;
		axis: "x" | "y";
		startPos: number;
		startValue: number;
		moved: boolean;
	} | null = null;

	function stopRepeat() {
		clearTimeout(repeatDelay);
		clearInterval(repeatInterval);
		repeatDelay = undefined;
		repeatInterval = undefined;
	}
	function canStep(direction: number) {
		if (disabled || readonly || composing) return false;
		if (direction < 0 && value !== undefined && min !== undefined && value <= min) return false;
		if (direction > 0 && value !== undefined && max !== undefined && value >= max) return false;
		return true;
	}
	function handleStepPointerDown(
		direction: number,
		event: PointerEvent & { currentTarget: HTMLButtonElement }
	) {
		event.preventDefault();
		if (!repeat || event.button !== 0 || !canStep(direction)) return;
		handledByPointer = true;
		stopRepeat();
		try {
			event.currentTarget.setPointerCapture(event.pointerId);
		} catch {
			// Synthetic events in tests may not have an active pointerId.
		}
		spin(direction);
		repeatDelay = setTimeout(() => {
			repeatInterval = setInterval(() => {
				if (!canStep(direction)) {
					stopRepeat();
					return;
				}
				spin(direction);
			}, 65);
		}, 380);
	}
	function handleStepClick(direction: number) {
		if (handledByPointer) {
			handledByPointer = false;
			return;
		}
		spin(direction);
	}
	let rootEl: HTMLDivElement | null = null;
	let hovered = $state(false);
	let focused = $state(false);
	let overflowing = $state(false);
	let tooltipPos = $state<{ left: number; top: number } | null>(null);

	function measureOverflow() {
		if (!ref) {
			overflowing = false;
			return;
		}
		overflowing = ref.scrollWidth > ref.clientWidth + 1;
	}

	function updateTooltipPosition() {
		if (!rootEl) {
			tooltipPos = null;
			return;
		}
		const rect = rootEl.getBoundingClientRect();
		const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
		tooltipPos = {
			left: Math.min(vw - 12, Math.max(12, rect.left + rect.width / 2)),
			top: rect.top - 6,
		};
	}

	const showOverflowFade = $derived(overflowing && !focused);
	const showValueTooltip = $derived(
		overflowing && (hovered || scrubbing) && text.trim().length > 0
	);

	$effect(() => {
		text;
		hovered;
		focused;
		scrubbing;
		measureOverflow();
		if (showValueTooltip) updateTooltipPosition();
	});

	function handleScrubPointerDown(
		axis: "x" | "y",
		event: PointerEvent & { currentTarget: HTMLElement }
	) {
		if ((axis === "x" && (!scrub || layout === "scrub")) || disabled || readonly || event.button !== 0) return;
		event.preventDefault();
		const base = parsed !== undefined && Number.isFinite(parsed) ? parsed : (min ?? 0);
		scrubState = {
			pointerId: event.pointerId,
			axis,
			startPos: axis === "x" ? event.clientX : event.clientY,
			startValue: base,
			moved: false,
		};
		try {
			event.currentTarget.setPointerCapture(event.pointerId);
		} catch {
			// Synthetic pointer events may omit pointer capture support.
		}
	}
	function handleScrubPointerMove(event: PointerEvent) {
		if (!scrubState || event.pointerId !== scrubState.pointerId) return;
		const delta =
			scrubState.axis === "x"
				? event.clientX - scrubState.startPos
				: scrubState.startPos - event.clientY;
		if (!scrubState.moved && Math.abs(delta) < 3) return;
		scrubState.moved = true;
		scrubbing = true;
		const increment = Number.isFinite(step) && step > 0 ? step : 1;
		const multiplier = event.shiftKey ? 10 : 1;
		const pixelsPerStep = scrubState.axis === "x" ? 6 : 5;
		const deltaSteps = Math.round(delta / pixelsPerStep) * multiplier;
		const next = normalize(scrubState.startValue + deltaSteps * increment);
		text = formatter.format(next);
		update(parser.parse(text));
	}
	function handleScrubPointerEnd(event: PointerEvent & { currentTarget: HTMLElement }) {
		if (!scrubState || event.pointerId !== scrubState.pointerId) return;
		const wasMoved = scrubState.moved;
		scrubState = null;
		scrubbing = false;
		try {
			if (event.currentTarget.hasPointerCapture(event.pointerId)) {
				event.currentTarget.releasePointerCapture(event.pointerId);
			}
		} catch {
			// Ignore capture release errors on synthetic events.
		}
		if (!wasMoved) {
			ref?.focus();
			ref?.select();
		}
	}

	function keydown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
		onkeydown?.(event);
		if (event.defaultPrevented || event.isComposing || composing || disabled || readonly) return;
		if (event.key === "ArrowUp" || event.key === "ArrowDown") {
			event.preventDefault();
			spin(event.key === "ArrowUp" ? 1 : -1);
		} else if (event.key === "PageUp" || event.key === "PageDown") {
			event.preventDefault();
			spin(event.key === "PageUp" ? 10 : -10);
		} else if (event.key === "Home" && min !== undefined) {
			event.preventDefault();
			update(min);
			text = formatter.format(min);
		} else if (event.key === "End" && max !== undefined) {
			event.preventDefault();
			update(max);
			text = formatter.format(max);
		} else if (event.key === "Enter") commit();
	}
	onMount(() => {
		const owner = ref?.form;
		let resetTimer: ReturnType<typeof setTimeout>;
		function reset(event: Event) {
			clearTimeout(resetTimer);
			// Native reset buttons may run microtasks before the browser resets input.value.
			resetTimer = setTimeout(() => {
				if (event.defaultPrevented) return;
				update(initialValue);
				text = initialValue === undefined ? "" : formatter.format(initialValue);
				// Reset also clears the DOM when the reactive value was already the initial value.
				if (ref) ref.value = text;
			}, 0);
		}
		owner?.addEventListener("reset", reset);
		let ro: ResizeObserver | undefined;
		if (typeof ResizeObserver !== "undefined" && ref) {
			ro = new ResizeObserver(() => measureOverflow());
			ro.observe(ref);
		}
		measureOverflow();
		return () => {
			ro?.disconnect();
			stopRepeat();
			clearTimeout(resetTimer);
			owner?.removeEventListener("reset", reset);
		};
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	bind:this={rootEl}
	data-slot="number-field"
	data-layout={layout}
	data-controls={controls}
	data-stepper-icon={stepperIcon}
	data-dividers={showDividers ? "true" : "false"}
	data-scrub={scrub && layout !== "scrub" ? "true" : undefined}
	data-scrubbing={scrubbing ? "true" : undefined}
	data-overflowing={overflowing ? "true" : undefined}
	data-disabled={disabled || undefined}
	class={cn(
		"group/number-field flex h-8 min-h-8 w-full items-center rounded-md border-[0.5px] border-input bg-white text-foreground transition-colors duration-150 has-aria-invalid:border-destructive has-aria-invalid:ring-1 has-aria-invalid:ring-destructive/20 has-aria-invalid:ring-inset has-[>[data-slot=number-field-input]:focus-visible]:border-ring has-[>[data-slot=number-field-input]:focus-visible]:outline-1 has-[>[data-slot=number-field-input]:focus-visible]:-outline-offset-1 has-[>[data-slot=number-field-input]:focus-visible]:outline-ring has-[>[data-slot=number-field-input]:focus-visible]:outline-solid data-[scrubbing=true]:border-ring data-[scrubbing=true]:outline-1 data-[scrubbing=true]:-outline-offset-1 data-[scrubbing=true]:outline-ring data-[scrubbing=true]:outline-solid motion-reduce:transition-none dark:bg-[#141518] dark:has-aria-invalid:ring-destructive/40 data-[controls=hover]:not-hover:not-focus-within:not-data-[scrubbing=true]:[&>[data-slot=number-field-controls]]:pointer-events-none data-[controls=hover]:not-hover:not-focus-within:not-data-[scrubbing=true]:[&>[data-slot=number-field-controls]]:opacity-0 pointer-coarse:[&>[data-slot=number-field-controls]]:pointer-events-auto! pointer-coarse:[&>[data-slot=number-field-controls]]:opacity-100! data-[controls=hover]:not-hover:not-focus-within:[&>button]:pointer-events-none data-[controls=hover]:not-hover:not-focus-within:[&>button]:opacity-0 pointer-coarse:[&>button]:pointer-events-auto! pointer-coarse:[&>button]:opacity-100!",
		"cn-number-field",
		className
	)}
	onpointerenter={() => {
		hovered = true;
		measureOverflow();
		updateTooltipPosition();
	}}
	onpointerleave={() => {
		hovered = false;
	}}
>
	{#if layout === "split"}
		<button
			type="button"
			data-slot="number-field-decrement"
			aria-label={decrementLabel}
			disabled={disabled || readonly || (value !== undefined && min !== undefined && value <= min)}
			class={cn(
				"inline-flex aspect-square size-full w-auto shrink-0 items-center justify-center rounded-s-md text-[14px] text-muted-foreground transition-[opacity,background-color,color] duration-150 group-data-[dividers=true]/number-field:border-e-[0.5px] group-data-[dividers=true]/number-field:border-input hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-40 motion-reduce:transition-none",
				"cn-number-field-decrement"
			)}
			onpointerdown={(event) => handleStepPointerDown(-1, event)}
			onpointerup={stopRepeat}
			onpointercancel={stopRepeat}
			onlostpointercapture={stopRepeat}
			onclick={() => handleStepClick(-1)}
		>
			{#if stepperIcon === "arrows"}
				<svg
					viewBox="0 0 24 24"
					class="size-3.5 rtl:rotate-180"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m15 18-6-6 6-6" />
				</svg>
			{:else}
				−
			{/if}
		</button>
	{/if}
	{#if prefix}
		<span
			data-slot="number-field-scrub"
			aria-hidden="true"
			class={cn(
				"inline-flex h-full shrink-0 items-center ps-2.5 pe-0.5 text-xs font-medium text-muted-foreground transition-colors duration-150 select-none motion-reduce:transition-none",
				scrub && layout !== "scrub" && !disabled && !readonly && "cursor-ew-resize hover:text-foreground",
				scrubbing && "text-foreground"
			)}
			onpointerdown={(event) => handleScrubPointerDown("x", event)}
			onpointermove={handleScrubPointerMove}
			onpointerup={handleScrubPointerEnd}
			onpointercancel={handleScrubPointerEnd}
		>
			{prefix}
		</span>
	{/if}
	<input
		{...restProps}
		bind:this={ref}
		type="text"
		role="spinbutton"
		inputmode="decimal"
		data-slot="number-field-input"
		class={cn(
			"h-full w-full min-w-0 bg-transparent px-2 text-center text-[13px] tabular-nums outline-none group-has-[>[data-slot=number-field-scrub]]/number-field:ps-1.5 group-data-[layout=inline]/number-field:ps-3 group-data-[layout=inline]/number-field:pe-1 group-data-[layout=inline]/number-field:text-start group-data-[layout=scrub]/number-field:ps-3 group-data-[layout=scrub]/number-field:pe-1 group-data-[layout=scrub]/number-field:text-start group-data-[layout=stacked]/number-field:ps-3 group-data-[layout=stacked]/number-field:pe-1 group-data-[layout=stacked]/number-field:text-start disabled:cursor-not-allowed disabled:opacity-50",
			showOverflowFade && "[mask-image:linear-gradient(to_right,#000_calc(100%-16px),transparent_100%)]",
			"cn-number-field-input"
		)}
		{form}
		{disabled}
		{readonly}
		{required}
		value={text}
		aria-valuemin={min}
		aria-valuemax={max}
		aria-valuenow={value}
		aria-valuetext={text}
		aria-invalid={invalid || outOfRange || restProps["aria-invalid"] || undefined}
		oninput={(event) => {
			text = event.currentTarget.value;
			edit();
			oninput?.(event);
		}}
		onfocus={() => {
			focused = true;
		}}
		onblur={(event) => {
			focused = false;
			commit();
			onblur?.(event);
		}}
		onkeydown={keydown}
		oncompositionstart={(event) => {
			composing = true;
			oncompositionstart?.(event);
		}}
		oncompositionend={(event) => {
			composing = false;
			text = event.currentTarget.value;
			edit();
			oncompositionend?.(event);
		}}
	/>
	{#if layout === "split"}
		<button
			type="button"
			data-slot="number-field-increment"
			aria-label={incrementLabel}
			disabled={disabled || readonly || (value !== undefined && max !== undefined && value >= max)}
			class={cn(
				"inline-flex aspect-square size-full w-auto shrink-0 items-center justify-center rounded-e-md text-[14px] text-muted-foreground transition-[opacity,background-color,color] duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-40 motion-reduce:transition-none",
				"cn-number-field-increment"
			)}
			onpointerdown={(event) => handleStepPointerDown(1, event)}
			onpointerup={stopRepeat}
			onpointercancel={stopRepeat}
			onlostpointercapture={stopRepeat}
			onclick={() => handleStepClick(1)}
		>
			{#if stepperIcon === "arrows"}
				<svg
					viewBox="0 0 24 24"
					class="size-3.5 rtl:rotate-180"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m9 18 6-6-6-6" />
				</svg>
			{:else}
				+
			{/if}
		</button>
	{:else if layout === "inline"}
		<div
			data-slot="number-field-controls"
			class="flex shrink-0 items-center gap-0.5 pe-1 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-1 motion-reduce:transition-none"
		>
			<button
				type="button"
				data-slot="number-field-decrement"
				aria-label={decrementLabel}
				disabled={disabled ||
					readonly ||
					(value !== undefined && min !== undefined && value <= min)}
				class="inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-[14px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				onpointerdown={(event) => handleStepPointerDown(-1, event)}
				onpointerup={stopRepeat}
				onpointercancel={stopRepeat}
				onlostpointercapture={stopRepeat}
				onclick={() => handleStepClick(-1)}
			>
				{#if stepperIcon === "arrows"}
					<svg
						viewBox="0 0 24 24"
						class="size-3.5 rtl:rotate-180"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="m15 18-6-6 6-6" />
					</svg>
				{:else}
					−
				{/if}
			</button>
			<button
				type="button"
				data-slot="number-field-increment"
				aria-label={incrementLabel}
				disabled={disabled ||
					readonly ||
					(value !== undefined && max !== undefined && value >= max)}
				class="inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-[14px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				onpointerdown={(event) => handleStepPointerDown(1, event)}
				onpointerup={stopRepeat}
				onpointercancel={stopRepeat}
				onlostpointercapture={stopRepeat}
				onclick={() => handleStepClick(1)}
			>
				{#if stepperIcon === "arrows"}
					<svg
						viewBox="0 0 24 24"
						class="size-3.5 rtl:rotate-180"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="m9 18 6-6-6-6" />
					</svg>
				{:else}
					+
				{/if}
			</button>
		</div>
	{:else if layout === "scrub"}
		<div
			data-slot="number-field-controls"
			class="flex shrink-0 items-center pe-1 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-1 motion-reduce:transition-none"
		>
			<span
				data-slot="number-field-scrub-handle"
				aria-hidden="true"
				class={cn(
					"inline-flex size-6 shrink-0 items-center justify-center rounded-[5px] text-muted-foreground transition-colors duration-150 select-none motion-reduce:transition-none",
					!disabled && !readonly && "cursor-ns-resize hover:bg-accent hover:text-foreground",
					scrubbing && "bg-accent text-foreground",
					(disabled || readonly) && "opacity-35"
				)}
				onpointerdown={(event) => handleScrubPointerDown("y", event)}
				onpointermove={handleScrubPointerMove}
				onpointerup={handleScrubPointerEnd}
				onpointercancel={handleScrubPointerEnd}
			>
				<svg
					viewBox="0 0 24 24"
					class="size-3.5"
					fill="none"
					stroke="currentColor"
					stroke-width="1.75"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="m7 15 5 5 5-5" />
					<path d="m7 9 5-5 5 5" />
				</svg>
			</span>
		</div>
	{:else}
		<div
			data-slot="number-field-controls"
			class="flex w-6 shrink-0 flex-col self-stretch py-0.5 pe-0.5 transition-opacity duration-150 group-data-[dividers=true]/number-field:border-s-[0.5px] group-data-[dividers=true]/number-field:border-input group-data-[dividers=true]/number-field:ps-0.5 motion-reduce:transition-none"
		>
			<button
				type="button"
				data-slot="number-field-increment"
				aria-label={incrementLabel}
				disabled={disabled ||
					readonly ||
					(value !== undefined && max !== undefined && value >= max)}
				class="inline-flex w-full flex-1 items-center justify-center rounded-t-[5px] rounded-b-[2px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				onpointerdown={(event) => handleStepPointerDown(1, event)}
				onpointerup={stopRepeat}
				onpointercancel={stopRepeat}
				onlostpointercapture={stopRepeat}
				onclick={() => handleStepClick(1)}
			>
				<svg
					viewBox="0 0 24 24"
					class="size-2.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m18 15-6-6-6 6" />
				</svg>
			</button>
			<button
				type="button"
				data-slot="number-field-decrement"
				aria-label={decrementLabel}
				disabled={disabled ||
					readonly ||
					(value !== undefined && min !== undefined && value <= min)}
				class="inline-flex w-full flex-1 items-center justify-center rounded-t-[2px] rounded-b-[5px] text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid disabled:opacity-35 motion-reduce:transition-none"
				onpointerdown={(event) => handleStepPointerDown(-1, event)}
				onpointerup={stopRepeat}
				onpointercancel={stopRepeat}
				onlostpointercapture={stopRepeat}
				onclick={() => handleStepClick(-1)}
			>
				<svg
					viewBox="0 0 24 24"
					class="size-2.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="m6 9 6 6 6-6" />
				</svg>
			</button>
		</div>
	{/if}
</div>
{#if showValueTooltip && tooltipPos}
	<div
		role="tooltip"
		data-slot="number-field-overflow-tooltip"
		class="cn-tooltip-content pointer-events-none fixed z-[9999] w-fit max-w-[min(20rem,calc(100vw-1rem))] -translate-x-1/2 -translate-y-full rounded-md border border-border bg-popover px-2 py-1 font-mono text-xs tabular-nums text-popover-foreground shadow-md"
		style={`left:${tooltipPos.left}px;top:${tooltipPos.top}px;`}
	>
		{text}
	</div>
{/if}
{#if name}
	<input type="hidden" {name} {form} {disabled} value={value ?? ""} />
{/if}
