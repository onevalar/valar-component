<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Kbd, KbdGroup } from "@valar/vue-ui/kbd";
import { Spinner } from "@valar/vue-ui/spinner";
import { Textarea } from "@valar/vue-ui/textarea";
import { isComposing } from "../../../keyboard";
import { computed, nextTick, onUnmounted, ref, watch } from "vue";

const props = withDefaults(
	defineProps<{
		label?: string;
		placeholder?: string;
		onSubmit?: (value: string) => void | Promise<void>;
	}>(),
	{ label: "Valar UI" },
);

const open = ref(false);
const value = ref("");
const submitting = ref(false);
const errorMsg = ref<string | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
let mounted = true;

const hasValue = computed(() => value.value.trim() !== "");

function focusTextarea() {
	containerRef.value?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
}

function close(restoreFocus: boolean) {
	if (submitting.value) return;
	open.value = false;
	if (restoreFocus) {
		nextTick(() => {
			if (mounted) triggerRef.value?.focus();
		});
	}
}

async function submit() {
	if (submitting.value || !hasValue.value) return;
	submitting.value = true;
	errorMsg.value = null;
	try {
		await props.onSubmit?.(value.value.trim());
		if (!mounted) return;
		open.value = false;
		value.value = "";
		submitting.value = false;
		nextTick(() => {
			if (mounted) triggerRef.value?.focus();
		});
	} catch (err) {
		if (!mounted) return;
		errorMsg.value = err instanceof Error ? err.message : "提交失败，请重试";
		submitting.value = false;
		nextTick(() => {
			if (mounted) focusTextarea();
		});
	}
}

function onPointerDown(event: PointerEvent) {
	if (!containerRef.value?.contains(event.target as Node)) close(false);
}

function onKeyDown(event: KeyboardEvent) {
	if (event.key === "Escape" && !isComposing(event)) {
		event.preventDefault();
		close(true);
	}
}

function cleanupListeners() {
	document.removeEventListener("pointerdown", onPointerDown);
	document.removeEventListener("keydown", onKeyDown);
}

watch(open, (isOpen) => {
	cleanupListeners();
	if (isOpen) {
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		nextTick(() => {
			if (mounted) focusTextarea();
		});
	}
});

onUnmounted(() => {
	mounted = false;
	cleanupListeners();
});
</script>

<template>
	<div class="wf-center">
		<div
			ref="containerRef"
			class="wf-fb-box"
			data-slot="feedback-form"
			:data-open="open ? 'true' : 'false'"
		>
			<div v-if="open" class="wf-fb-panel" role="dialog" aria-label="Feedback">
				<div class="wf-fb-head">
					<span class="wf-fb-dot" aria-hidden="true" />
					<span>Feedback</span>
				</div>
				<Textarea
					v-model="value"
					class="wf-fb-textarea"
					aria-label="Feedback message"
					:aria-invalid="errorMsg ? 'true' : undefined"
					:placeholder="placeholder"
					:disabled="submitting"
					@keydown="
						(e: KeyboardEvent) => {
							if (isComposing(e)) return;
							if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
								e.preventDefault();
								submit();
							}
						}
					"
				/>
				<p v-if="errorMsg" class="wf-fb-err" role="alert">{{ errorMsg }}</p>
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
						:disabled="submitting || !hasValue"
						:aria-label="submitting ? 'Sending feedback' : 'Send feedback'"
						@click="submit"
					>
						<Spinner v-if="submitting" class="size-3" role="presentation" aria-hidden="true" />
						<svg
							v-else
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
						{{ submitting ? "Sending" : "Send" }}
					</Button>
				</div>
			</div>
			<button
				v-else
				ref="triggerRef"
				type="button"
				class="wf-fb-trigger wf-focusable"
				:aria-expanded="false"
				data-slot="feedback-form-trigger"
				@click="open = true"
			>
				<span class="wf-fb-dot" aria-hidden="true" />
				<span class="wf-fb-brand">{{ label }}</span>
				<span class="wf-fb-sep" aria-hidden="true" />
				<span class="wf-fb-muted">Feedback</span>
			</button>
		</div>
	</div>
</template>
