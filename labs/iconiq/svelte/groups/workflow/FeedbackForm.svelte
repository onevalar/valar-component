<script lang="ts">
	import { Button } from "@valar/svelte-ui/button";
	import { Kbd, KbdGroup } from "@valar/svelte-ui/kbd";
	import { Spinner } from "@valar/svelte-ui/spinner";
	import { Textarea } from "@valar/svelte-ui/textarea";
	import { isComposing } from "../../../keyboard";
	import { tick } from "svelte";

	let {
		label = "Valar UI",
		placeholder,
		onSubmit,
	}: {
		label?: string;
		placeholder?: string;
		onSubmit?: (value: string) => void | Promise<void>;
	} = $props();

	let open = $state(false);
	let value = $state("");
	let submitting = $state(false);
	let errorMsg = $state<string | null>(null);
	let containerEl = $state<HTMLDivElement | null>(null);
	let triggerEl = $state<HTMLButtonElement | null>(null);
	let textareaEl = $state<HTMLTextAreaElement | null>(null);
	let mounted = true;

	const hasValue = $derived(value.trim() !== "");

	function focusTextarea() {
		textareaEl?.focus();
	}

	function close(restoreFocus: boolean) {
		if (submitting) return;
		open = false;
		if (restoreFocus) {
			tick().then(() => {
				if (mounted) triggerEl?.focus();
			});
		}
	}

	async function submit() {
		if (submitting || !hasValue) return;
		submitting = true;
		errorMsg = null;
		try {
			await onSubmit?.(value.trim());
			if (!mounted) return;
			open = false;
			value = "";
			submitting = false;
			tick().then(() => {
				if (mounted) triggerEl?.focus();
			});
		} catch (err) {
			if (!mounted) return;
			errorMsg = err instanceof Error ? err.message : "提交失败，请重试";
			submitting = false;
			tick().then(() => {
				if (mounted) focusTextarea();
			});
		}
	}

	$effect(() => {
		mounted = true;
		return () => {
			mounted = false;
		};
	});

	$effect(() => {
		if (textareaEl && textareaEl.value !== value) {
			textareaEl.value = value;
		}
	});

	$effect(() => {
		if (!open) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!containerEl?.contains(event.target as Node)) close(false);
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape" && !isComposing(event)) {
				event.preventDefault();
				close(true);
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		const frame = requestAnimationFrame(() => {
			if (mounted) focusTextarea();
		});
		return () => {
			cancelAnimationFrame(frame);
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	});
</script>

<div class="wf-center">
	<div
		bind:this={containerEl}
		class="wf-fb-box"
		data-slot="feedback-form"
		data-open={open ? "true" : "false"}
	>
		{#if open}
			<div class="wf-fb-panel" role="dialog" aria-label="Feedback">
				<div class="wf-fb-head">
					<span class="wf-fb-dot" aria-hidden="true"></span>
					<span>Feedback</span>
				</div>
				<Textarea
					bind:ref={textareaEl}
					bind:value
					defaultValue={value}
					class="wf-fb-textarea"
					aria-label="Feedback message"
					aria-invalid={errorMsg ? "true" : undefined}
					{placeholder}
					disabled={submitting}
					onkeydown={(e) => {
						if (isComposing(e)) return;
						if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
							e.preventDefault();
							submit();
						}
					}}
				/>
				{#if errorMsg}
					<p class="wf-fb-err" role="alert">{errorMsg}</p>
				{/if}
				<div class="wf-fb-foot">
					<span class="wf-fb-shortcut">
						<KbdGroup>
							<Kbd appearance="compact">⌘</Kbd>
							<Kbd appearance="compact">Enter</Kbd>
						</KbdGroup>
						<span>发送</span>
					</span>
					<Button
						size="xs"
						disabled={submitting || !hasValue}
						aria-label={submitting ? "Sending feedback" : "Send feedback"}
						onclick={submit}
					>
						{#if submitting}
							<Spinner class="size-3" role={undefined} aria-label={undefined} aria-hidden="true" />
						{:else}
							<svg
								aria-hidden="true"
								width="12"
								height="12"
								viewBox="0 0 14 14"
								fill="none"
								stroke="currentColor"
								stroke-width="1.75"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path d="M7 12V2M7 2L2.5 6.5M7 2L11.5 6.5" />
							</svg>
						{/if}
						{submitting ? "Sending" : "Send"}
					</Button>
				</div>
			</div>
		{:else}
			<button
				bind:this={triggerEl}
				type="button"
				class="wf-fb-trigger wf-focusable"
				aria-expanded={false}
				data-slot="feedback-form-trigger"
				onclick={() => (open = true)}
			>
				<span class="wf-fb-dot" aria-hidden="true"></span>
				<span class="wf-fb-brand">{label}</span>
				<span class="wf-fb-sep" aria-hidden="true"></span>
				<span class="wf-fb-muted">Feedback</span>
			</button>
		{/if}
	</div>
</div>
