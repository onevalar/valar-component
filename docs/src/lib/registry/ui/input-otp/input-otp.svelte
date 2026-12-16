<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import type { OTPInputPattern } from "@ui-sdk/core/otp-input";
	import { OTPInput as SdkOTPInput } from "@ui-sdk/svelte/otp-input";
	import { cn } from "$lib/utils.js";

	export type InputOTPCell = {
		index: number;
		char: string | null;
		isActive: boolean;
		hasFakeCaret: boolean;
	};

	function resolvePattern(pattern?: string | OTPInputPattern): OTPInputPattern {
		if (!pattern) return /\S/;
		if (pattern instanceof RegExp) return pattern;
		if (pattern === "digits" || pattern === "letters" || pattern === "alphanumeric") {
			return pattern;
		}
		if (pattern === "^\\d+$") return "digits";
		if (pattern === "^[a-zA-Z]+$") return "letters";
		if (pattern === "^[a-zA-Z0-9]+$") return "alphanumeric";
		const inner = pattern.replace(/^\^/, "").replace(/\+?\$$/, "");
		return new RegExp(inner || "\\S");
	}

	let {
		ref = $bindable<HTMLDivElement | null>(null),
		class: className,
		value = $bindable<string | undefined>(undefined),
		defaultValue,
		maxlength,
		maxLength,
		inputId,
		id,
		pattern,
		inputMode,
		inputmode,
		textAlign,
		autoComplete,
		autocomplete,
		disabled,
		readOnly,
		readonly,
		required,
		name,
		form,
		onValueChange,
		onComplete,
		onValueCommit,
		children: renderChildren,
		...restProps
	}: Omit<HTMLAttributes<HTMLDivElement>, "children" | "id"> & {
		ref?: HTMLDivElement | null;
		value?: string;
		defaultValue?: string;
		maxlength?: number;
		maxLength?: number;
		inputId?: string;
		id?: string;
		pattern?: string | OTPInputPattern;
		inputMode?: "numeric" | "text" | "decimal" | "tel" | "none";
		inputmode?: "numeric" | "text" | "decimal" | "tel" | "none";
		textAlign?: "start" | "center" | "end";
		autoComplete?: string;
		autocomplete?: string;
		disabled?: boolean;
		readOnly?: boolean;
		readonly?: boolean;
		required?: boolean;
		name?: string;
		form?: string;
		onValueChange?: (value: string) => void;
		onComplete?: (value: string) => void;
		onValueCommit?: (value: string) => void;
		children?: Snippet<[{ cells: InputOTPCell[] }]>;
	} = $props();

	const resolvedMaxLength = $derived(maxLength ?? maxlength ?? 6);
	const resolvedPattern = $derived(resolvePattern(pattern));
	const resolvedInputMode = $derived(inputMode ?? inputmode);
	const resolvedAutoComplete = $derived(autoComplete ?? autocomplete ?? "one-time-code");
	const resolvedReadOnly = $derived(readOnly ?? readonly);
	const resolvedId = $derived(inputId ?? id);
</script>

<SdkOTPInput
	value={value}
	defaultValue={value === undefined ? defaultValue : undefined}
	maxLength={resolvedMaxLength}
	pattern={resolvedPattern}
	inputMode={resolvedInputMode}
	{textAlign}
	autoComplete={resolvedAutoComplete}
	{disabled}
	readOnly={resolvedReadOnly}
	{required}
	{name}
	{form}
	id={resolvedId}
	onValueChange={(next) => {
		if (value !== undefined) value = next;
		onValueChange?.(next);
	}}
	onValueCommit={(next) => {
		onValueCommit?.(next);
		onComplete?.(next);
	}}
	data-slot="input-otp"
	spellcheck={false}
	class={cn(
		"cn-input-otp flex items-center has-disabled:opacity-50",
		"cn-input-otp-input disabled:cursor-not-allowed",
		className
	)}
	{...restProps}
>
	{#snippet render({ props, children: content, state })}
		<div {...props} bind:this={ref} data-slot="input-otp">
			{@render content?.(state)}
		</div>
	{/snippet}
	{#snippet children(state)}
		{@render renderChildren?.({
			cells: state.slots.map((slot, index) => ({
				index,
				char: slot.char,
				isActive: slot.active,
				hasFakeCaret: slot.hasFakeCaret,
			})),
		})}
	{/snippet}
</SdkOTPInput>
