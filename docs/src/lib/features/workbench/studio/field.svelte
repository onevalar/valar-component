<script lang="ts">
	import LockIcon from "@lucide/svelte/icons/lock";
	import UnlockIcon from "@lucide/svelte/icons/lock-open";
	import ResetIcon from "@lucide/svelte/icons/rotate-ccw";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { ColorPicker } from "$lib/registry/ui/color-picker/index.js";
	import Choice from "./choice.svelte";
	import NumberControl from "./number-control.svelte";
	import { numericCss, numericValue, pickerValue, pickerColor, type Field } from "./theme.js";
	import { wb, workbenchChinese } from "../copy.js";

	let {
		field,
		value,
		baseline,
		locked,
		onedit,
		onlock,
		onreset,
		simple = false,
	}: {
		field: Field;
		value: string;
		baseline: string;
		locked: boolean;
		onedit: (value: string) => void;
		onlock: () => void;
		onreset: () => void;
		simple?: boolean;
	} = $props();
	const zh = $derived(workbenchChinese());
	const label = $derived(field.title[zh ? 0 : 1]);
	const changed = $derived(value !== baseline);
	const number = $derived(field.kind === "number" ? numericValue(value) : 0);
	const options = $derived(
		field.optionsByLocale?.map((choice) => ({
			value: choice.value,
			label: choice.title[zh ? 0 : 1],
		})) ?? []
	);
	const unitLabel = $derived(
		field.kind === "number"
			? zh
				? label + "（" + field.unit + "）"
				: label + " (" + field.unit + ")"
			: label
	);
</script>

<div
	class="parameter"
	data-parameter={field.key}
	data-changed={changed || undefined}
	title={"--" + field.token}
>
	<div class="flex min-w-0 items-center gap-1">
		{#if changed}
			<span class="size-1.5 shrink-0 rounded-full bg-primary" aria-label={wb("已修改", "Modified")}
			></span>
		{/if}
		<span class="min-w-0 flex-1 text-[13px] leading-snug">{label}</span>
		{#if changed}
			<Button
				variant="ghost"
				size="icon-xs"
				class="text-muted-foreground"
				disabled={locked}
				aria-label={wb("重置", "Reset ") + label}
				title={wb("恢复至 ", "Restore ") + baseline}
				onclick={onreset}><ResetIcon class="size-3" /></Button
			>
		{/if}
		{#if !simple || locked}
			<Button
				variant="ghost"
				size="icon-xs"
				class={locked ? "text-primary" : "lock text-muted-foreground"}
				aria-label={(locked ? wb("解锁", "Unlock ") : wb("锁定", "Lock ")) + label}
				title={locked ? wb("解锁", "Unlock") : wb("锁定", "Lock")}
				aria-pressed={locked}
				onclick={onlock}
			>
				{#if locked}<LockIcon class="size-3" />{:else}<UnlockIcon class="size-3" />{/if}
			</Button>
		{/if}
	</div>
	{#if field.kind === "color"}
		<ColorPicker
			{label}
			locale={zh ? "zh" : "en"}
			value={pickerValue(value)}
			disabled={locked}
			alpha
			showRecent={false}
			contentProps={{ align: "end", collisionPadding: 10 }}
			class="color-input min-w-0 gap-0 [&>button]:h-7 [&>button]:px-2 [&>button_svg]:hidden [&>span]:sr-only"
			onValueChange={(hex) => onedit(pickerColor(hex, value))}
		/>
	{:else if field.kind === "select"}
		<Choice
			{label}
			{value}
			disabled={locked}
			class="w-full min-w-0"
			items={options.some((o) => o.value === value)
				? options
				: [{ value, label: value }, ...options]}
			onselect={onedit}
		/>
	{:else if field.kind === "number"}
		<NumberControl
			label={unitLabel}
			value={number}
			min={field.min}
			max={field.max}
			step={field.step}
			unit={field.unit}
			disabled={locked}
			onedit={(n) => onedit(numericCss(field, n))}
		/>
	{/if}
</div>

<style>
	.parameter {
		display: grid;
		align-items: center;
		gap: 6px;
		min-width: 0;
	}
	.parameter:has(:global([data-slot="color-picker"])) {
		grid-template-columns: minmax(0, 1fr) 128px;
	}
	.parameter :global([data-slot="color-picker"] > button) {
		font-variant-numeric: tabular-nums;
		justify-content: flex-start;
	}
	.parameter :global([data-slot="color-picker"] > button .font-mono) {
		font-size: 11px;
	}
	@media (hover: hover) {
		.parameter:not(:hover):not(:focus-within) :global(.lock) {
			opacity: 0;
		}
	}
</style>
