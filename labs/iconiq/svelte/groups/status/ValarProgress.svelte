<script lang="ts">
	import { Progress } from "@valar/svelte-ui/progress";
	import {
		normalizeProgressValue,
		resolveBounds,
		toProgressPercent,
	} from "../../../groups/status/data";

	let {
		value = 0,
		min = 0,
		max = 100,
		variant = "default",
		tone = "default",
		size = "md",
		label = "",
		helper = "",
		showValue = true,
		indeterminateLabel = "进行中",
	}: {
		value?: number | null;
		min?: number;
		max?: number;
		variant?: "default" | "circular";
		tone?: "default" | "brand" | "destructive" | "success";
		size?: "sm" | "md" | "lg";
		label?: string;
		helper?: string;
		showValue?: boolean;
		indeterminateLabel?: string;
	} = $props();

	const RING_R = 45;
	const RING_C = 2 * Math.PI * RING_R;
	const uid = $props.id();
	const bounds = $derived(resolveBounds(min, max));
	const normalized = $derived(normalizeProgressValue(value, bounds));
	const percent = $derived(normalized === null ? 0 : toProgressPercent(normalized, bounds.min, bounds.max));
	const rounded = $derived(Math.round(percent));
	const valueText = $derived(normalized === null ? indeterminateLabel : `${rounded}%`);
	const dashOffset = $derived(RING_C * (1 - percent / 100));
</script>

<div class="vs-progress" data-variant={variant} data-tone={tone}>
	{#if label || helper || (showValue && variant === "default")}
		<div class="vs-progress-head">
			<div>
				{#if label}
					<span class="vs-progress-label" id={`${uid}-l`}>{label}</span>
				{/if}
				{#if helper}
					<p class="vs-progress-helper" id={`${uid}-h`}>{helper}</p>
				{/if}
			</div>
			{#if showValue && variant === "default"}
				<span class="vs-progress-val">{valueText}</span>
			{/if}
		</div>
	{/if}

	{#if variant === "circular"}
		<div
			class="vs-progress-ring-box"
			data-size={size}
			role="progressbar"
			aria-labelledby={label ? `${uid}-l` : undefined}
			aria-label={label ? undefined : "进度"}
			aria-describedby={helper ? `${uid}-h` : undefined}
			aria-valuemin={bounds.min}
			aria-valuemax={bounds.max}
			aria-valuenow={normalized ?? undefined}
			aria-valuetext={valueText}
		>
			<svg
				aria-hidden="true"
				class="vs-progress-ring-svg"
				data-indet={normalized === null ? "true" : "false"}
				viewBox="0 0 100 100"
				fill="none"
			>
				<circle class="vs-progress-ring-track" cx="50" cy="50" r={RING_R} stroke-width="9" />
				<circle
					class="vs-progress-ring-arc"
					cx="50"
					cy="50"
					r={RING_R}
					stroke-width="9"
					stroke-linecap="round"
					stroke-dasharray={normalized === null ? `${RING_C * 0.28} ${RING_C * 0.72}` : `${RING_C}`}
					stroke-dashoffset={normalized === null ? 0 : dashOffset}
				/>
			</svg>
			{#if showValue}
				<span class="vs-progress-ring-text">{valueText}</span>
			{/if}
		</div>
	{:else}
		<Progress
			class="vs-progress-track"
			data-size={size}
			min={bounds.min}
			max={bounds.max}
			value={normalized}
			aria-labelledby={label ? `${uid}-l` : undefined}
			aria-label={label ? undefined : "进度"}
			aria-describedby={helper ? `${uid}-h` : undefined}
			aria-valuetext={valueText}
		/>
	{/if}
</div>
