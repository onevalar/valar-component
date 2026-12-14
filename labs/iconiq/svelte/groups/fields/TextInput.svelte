<script lang="ts">
	import { tick } from "svelte";
	import { Input as ValarInput } from "@valar/svelte-ui/input";
	import { Label as ValarLabel } from "@valar/svelte-ui/label";
	import { isReducedMotion } from "../../../groups/fields/data";

	let {
		label,
		description,
		errorMessage,
		invalid = false,
		required = false,
		disabled = false,
		type = "text",
		placeholder,
		value = $bindable(""),
		showClear = false,
		showPasswordToggle = false,
		startText,
		onValueChange,
	}: {
		label?: string;
		description?: string;
		errorMessage?: string;
		invalid?: boolean;
		required?: boolean;
		disabled?: boolean;
		type?: "text" | "password";
		placeholder?: string;
		value?: string;
		showClear?: boolean;
		showPasswordToggle?: boolean;
		startText?: string;
		onValueChange?: (value: string) => void;
	} = $props();

	const id = $props.id();
	const descId = `${id}-desc`;
	const errId = `${id}-err`;
	let inputEl = $state<HTMLInputElement | null>(null);
	let measureEl: HTMLSpanElement | undefined;

	let passwordVisible = $state(false);
	let focused = $state(false);
	let caretX = $state(0);
	let caretVisible = $state(false);

	const resolvedType = $derived(type === "password" && passwordVisible ? "text" : type);
	const useSmoothCaret = $derived(!isReducedMotion() && resolvedType !== "password");
	const showInvalid = $derived(invalid || Boolean(errorMessage));
	const describedBy = $derived(
		[description ? descId : "", errorMessage ? errId : ""].filter(Boolean).join(" ") || undefined
	);

	function syncCaret() {
		if (!inputEl || !measureEl || !useSmoothCaret) {
			caretVisible = false;
			return;
		}
		const start = inputEl.selectionStart ?? 0;
		const end = inputEl.selectionEnd ?? 0;
		if (start !== end) {
			caretVisible = false;
			return;
		}
		measureEl.textContent = inputEl.value.slice(0, start);
		caretX = Math.max(0, Math.min(measureEl.offsetWidth - inputEl.scrollLeft, inputEl.clientWidth - 2));
		caretVisible = true;
	}

	$effect(() => {
		const _v = value;
		if (focused && _v !== undefined) {
			tick().then(syncCaret);
		}
	});

	function updateValue(next: string) {
		value = next;
		onValueChange?.(next);
	}
</script>

<div class="vlf-stage">
	{#if label}
		<ValarLabel class="vlf-label" for={id} {required}>{label}</ValarLabel>
	{/if}
	<div
		class="vlf-shell"
		data-invalid={showInvalid ? "true" : undefined}
		data-disabled={disabled ? "true" : undefined}
	>
		{#if startText}
			<span class="vlf-adorn">{startText}</span>
		{/if}
		<div class="vlf-input-wrap">
			<span bind:this={measureEl} class="vlf-measure" aria-hidden="true"></span>
			<ValarInput
				bind:ref={inputEl}
				{id}
				type={resolvedType}
				class="vlf-input"
				data-smooth-caret={useSmoothCaret && focused && caretVisible ? "true" : undefined}
				{placeholder}
				{disabled}
				{required}
				aria-invalid={showInvalid || undefined}
				aria-describedby={describedBy}
				bind:value={
					() => value,
					(next) => {
						updateValue(String(next ?? ""));
						requestAnimationFrame(syncCaret);
					}
				}
				onfocus={() => {
					focused = true;
					requestAnimationFrame(syncCaret);
				}}
				onblur={() => {
					focused = false;
					caretVisible = false;
				}}
				onkeyup={syncCaret}
				onclick={syncCaret}
				onselect={syncCaret}
				onscroll={syncCaret}
			/>
			{#if useSmoothCaret && focused && caretVisible}
				<span class="vlf-caret" aria-hidden="true" style={`transform: translateX(${caretX}px)`}></span>
			{/if}
		</div>
		{#if showClear && value && !disabled}
			<button
				type="button"
				class="vlf-icon-btn"
				aria-label="清空内容"
				onmousedown={(e) => e.preventDefault()}
				onclick={() => {
					updateValue("");
					inputEl?.focus();
				}}
			>
				×
			</button>
		{/if}
		{#if showPasswordToggle && type === "password" && !disabled}
			<button
				type="button"
				class="vlf-icon-btn"
				aria-label={passwordVisible ? "隐藏密码" : "显示密码"}
				aria-pressed={passwordVisible}
				onmousedown={(e) => e.preventDefault()}
				onclick={() => (passwordVisible = !passwordVisible)}
			>
				{passwordVisible ? "隐" : "显"}
			</button>
		{/if}
	</div>
	{#if description}
		<p id={descId} class="vlf-desc">{description}</p>
	{/if}
	{#if errorMessage}
		<p id={errId} class="vlf-err" role="alert">{errorMessage}</p>
	{/if}
</div>
