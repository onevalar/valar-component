<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@valar/vue-ui/alert";

export type AlertAppearance = "default" | "success" | "info" | "warning" | "destructive";

const props = withDefaults(
	defineProps<{
		appearance?: AlertAppearance;
		variant?: "inline" | "toast";
		title?: string;
		description?: string;
		dismissible?: boolean;
		timeout?: number;
		open?: boolean;
	}>(),
	{
		appearance: "default",
		variant: "inline",
		title: "",
		description: "",
		dismissible: true,
		timeout: 0,
		open: true,
	},
);

const emit = defineEmits<{
	"update:open": [value: boolean];
	dismiss: [];
}>();

const paused = ref(false);
let remaining = props.timeout;
let startedAt: number | null = null;
let timerId: number | null = null;

const uid = useId();
const titleId = `${uid}-t`;
const descId = `${uid}-d`;

function clearTimer() {
	if (timerId !== null) {
		window.clearTimeout(timerId);
		timerId = null;
	}
	startedAt = null;
}

function dismiss() {
	clearTimer();
	emit("update:open", false);
	emit("dismiss");
}

function schedule() {
	if (!props.open || props.timeout <= 0) {
		clearTimer();
		return;
	}
	if (paused.value) {
		if (timerId !== null && startedAt !== null) {
			remaining = Math.max(0, remaining - (Date.now() - startedAt));
		}
		clearTimer();
		return;
	}
	if (remaining <= 0) {
		dismiss();
		return;
	}
	startedAt = Date.now();
	timerId = window.setTimeout(dismiss, remaining);
}

watch(() => props.timeout, (t) => {
	remaining = t;
	clearTimer();
	schedule();
});

watch([() => props.open, paused], () => {
	if (props.open && !paused.value) schedule();
	else schedule();
}, { immediate: true });

function onVis() {
	paused.value = document.hidden;
}

function onKey(e: KeyboardEvent) {
	if (props.open && props.dismissible && e.key === "Escape") {
		e.preventDefault();
		dismiss();
	}
}

function onFocusOut(e: FocusEvent) {
	const current = e.currentTarget as HTMLElement | null;
	if (!current?.contains(e.relatedTarget as Node | null)) paused.value = false;
}

onMounted(() => {
	document.addEventListener("visibilitychange", onVis);
	document.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
	clearTimer();
	document.removeEventListener("visibilitychange", onVis);
	document.removeEventListener("keydown", onKey);
});
</script>

<template>
	<Alert
		v-if="open"
		:variant="appearance === 'destructive' ? 'destructive' : 'default'"
		:class="['vs-alert', variant === 'toast' ? 'vs-alert-toast' : '']"
		:role="variant === 'toast' ? 'status' : 'alert'"
		:aria-live="variant === 'toast' ? 'polite' : undefined"
		:aria-labelledby="title ? titleId : undefined"
		:aria-describedby="description ? descId : undefined"
		:data-tone="appearance"
		data-has-icon="true"
		:data-dismissible="dismissible ? 'true' : 'false'"
		@pointerenter="paused = true"
		@pointerleave="paused = false"
		@focusin="paused = true"
		@focusout="onFocusOut"
	>
		<span class="vs-alert-icon" aria-hidden="true">
			<svg v-if="appearance === 'success'" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
				<path d="M5.2 8.2L7.2 10.2L10.8 6.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
			</svg>
			<svg v-else-if="appearance === 'warning'" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<path d="M8 2.2L14 13H2L8 2.2Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
				<path d="M8 6.2V9.2M8 11.2H8.01" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
			</svg>
			<svg v-else-if="appearance === 'destructive'" width="16" height="16" viewBox="0 0 16 16" fill="none">
				<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
				<path d="M8 4.8V8.5M8 10.8H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
			</svg>
			<svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none">
				<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
				<path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
			</svg>
		</span>
		<div class="vs-alert-body">
			<AlertTitle v-if="title" class="vs-alert-title" :id="titleId">{{ title }}</AlertTitle>
			<AlertDescription v-if="description" class="vs-alert-desc" :id="descId">{{ description }}</AlertDescription>
			<div v-if="$slots.action" class="vs-alert-actions"><slot name="action" /></div>
		</div>
		<AlertAction v-if="dismissible" class="vs-alert-action-slot">
			<button
				type="button"
				class="vs-alert-dismiss"
				aria-label="关闭提示"
				@click="dismiss"
			>
				<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
					<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
				</svg>
			</button>
		</AlertAction>
	</Alert>
</template>
