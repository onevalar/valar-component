<script lang="ts">
	import {
		InputOTP as ValarInputOTP,
		InputOTPGroup,
		InputOTPSeparator,
		InputOTPSlot,
	} from "@valar/svelte-ui/input-otp";
	import { Label as ValarLabel } from "@valar/svelte-ui/label";
	import { sanitizeOtpDigits } from "../../../groups/fields/data";

	let {
		length = 6,
		separatorAfter = 3,
		value = $bindable(""),
		mask = false,
		invalid = false,
		disabled = false,
		label = "安全验证码",
		description = "输入或粘贴 6 位数字",
		errorMessage,
		onValueChange,
		onValueComplete,
	}: {
		length?: number;
		separatorAfter?: number;
		value?: string;
		mask?: boolean;
		invalid?: boolean;
		disabled?: boolean;
		label?: string;
		description?: string;
		errorMessage?: string;
		onValueChange?: (value: string) => void;
		onValueComplete?: (value: string) => void;
	} = $props();

	const id = $props.id();
	const descId = `${id}-desc`;
	const errId = `${id}-err`;

	const showInvalid = $derived(invalid || Boolean(errorMessage));
	const describedBy = $derived(errorMessage ? errId : description ? descId : undefined);
</script>

<div class="vlf-stage" style="align-items: center">
	{#if label}
		<ValarLabel class="vlf-label" for={id}>{label}</ValarLabel>
	{/if}
	<ValarInputOTP
		inputId={id}
		maxlength={length}
		pattern="^\d+$"
		inputmode="numeric"
		autocomplete="one-time-code"
		pasteTransformer={(text) => sanitizeOtpDigits(text, length)}
		aria-label={label}
		aria-invalid={showInvalid || undefined}
		aria-describedby={describedBy}
		data-masked={mask ? "true" : undefined}
		bind:value
		{disabled}
		onValueChange={(next) => {
			const clean = sanitizeOtpDigits(next, length);
			if (clean !== value) value = clean;
			onValueChange?.(clean);
		}}
		onComplete={(next) => onValueComplete?.(sanitizeOtpDigits(next, length))}
	>
		{#snippet children({ cells })}
			<InputOTPGroup>
				{#each cells.slice(0, Math.min(separatorAfter, length)) as cell, idx (idx)}
					<InputOTPSlot
						cell={mask && cell.char ? { ...cell, char: "•" } : cell}
						aria-invalid={showInvalid || undefined}
						data-masked={mask ? "true" : undefined}
					/>
				{/each}
			</InputOTPGroup>
			{#if length > separatorAfter}
				<InputOTPSeparator>
					<span class="vlf-otp-sep" aria-hidden="true"><i></i><i></i></span>
				</InputOTPSeparator>
				<InputOTPGroup>
					{#each cells.slice(separatorAfter, length) as cell, idx (idx + separatorAfter)}
						<InputOTPSlot
							cell={mask && cell.char ? { ...cell, char: "•" } : cell}
							aria-invalid={showInvalid || undefined}
							data-masked={mask ? "true" : undefined}
						/>
					{/each}
				</InputOTPGroup>
			{/if}
		{/snippet}
	</ValarInputOTP>
	{#if description}
		<p id={descId} class="vlf-desc">{description}</p>
	{/if}
	{#if errorMessage}
		<p id={errId} class="vlf-err" role="alert">{errorMessage}</p>
	{/if}
</div>
