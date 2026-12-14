<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";

const props = withDefaults(
	defineProps<{
		variant?: "default" | "info" | "success" | "error";
		hideIcon?: boolean;
		actionLabel?: string;
		actionHref?: string;
		morphMessage?: string;
		morphDuration?: number;
		dismissible?: boolean;
		open?: boolean;
		fixed?: boolean;
	}>(),
	{
		variant: "default",
		hideIcon: false,
		morphDuration: 2400,
		dismissible: true,
		open: undefined,
		fixed: false,
	},
);

const emit = defineEmits<{
	action: [];
	dismiss: [];
	"update:open": [value: boolean];
}>();

const internalOpen = ref(true);
const isControlled = computed(() => props.open !== undefined);
const visible = computed(() => (isControlled.value ? Boolean(props.open) : internalOpen.value));
const phase = ref<"bar" | "pill">("bar");
let timerId: number | null = null;

function clearTimer() {
	if (timerId !== null) {
		window.clearTimeout(timerId);
		timerId = null;
	}
}

function close() {
	clearTimer();
	if (!isControlled.value) internalOpen.value = false;
	emit("update:open", false);
	emit("dismiss");
}

function handleAction(e?: MouseEvent) {
	if (props.actionHref?.startsWith("#")) e?.preventDefault();
	emit("action");
	if (props.morphMessage) {
		phase.value = "pill";
	}
}

watch(visible, (next) => {
	if (next) phase.value = "bar";
	else clearTimer();
});

watch(phase, (p) => {
	clearTimer();
	if (p !== "pill" || props.morphDuration <= 0 || !visible.value) return;
	timerId = window.setTimeout(close, props.morphDuration);
});

onBeforeUnmount(clearTimer);
</script>

<template>
	<div v-if="visible" class="vs-banner-wrap" data-slot="banner" :data-fixed="fixed ? 'true' : 'false'">
		<div
			class="vs-banner"
			:data-variant="variant"
			:data-phase="phase"
			:role="phase === 'pill' ? 'status' : undefined"
			:aria-live="phase === 'pill' ? 'polite' : undefined"
		>
			<template v-if="phase === 'bar'">
				<span aria-hidden="true" class="vs-banner-sheen" />
				<span v-if="!hideIcon" aria-hidden="true" class="vs-banner-ring">
					<slot name="icon">
						<svg v-if="variant === 'success'" width="14" height="14" viewBox="0 0 16 16" fill="none">
							<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
							<path d="M5.2 8.2L7.2 10.2L10.8 6.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
						</svg>
						<svg v-else-if="variant === 'error'" width="14" height="14" viewBox="0 0 16 16" fill="none">
							<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
							<path d="M8 4.8V8.5M8 10.8H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
						</svg>
						<svg v-else width="14" height="14" viewBox="0 0 16 16" fill="none">
							<circle cx="8" cy="8" r="6.5" stroke="currentColor" stroke-width="1.4" />
							<path d="M8 7.2V11M8 5.2H8.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
						</svg>
					</slot>
				</span>
				<span class="vs-banner-msg"><slot /></span>
				<span v-if="actionLabel || dismissible" class="vs-banner-controls">
					<a
						v-if="actionLabel && actionHref"
						class="vs-banner-act"
						:href="actionHref"
						@click="handleAction"
					>
						<span>{{ actionLabel }}</span>
						<span aria-hidden="true" class="vs-banner-act-arrow">
							<svg width="12" height="12" viewBox="0 0 16 16" fill="none">
								<path d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
							</svg>
						</span>
					</a>
					<button v-else-if="actionLabel" type="button" class="vs-banner-act" @click="handleAction()">
						{{ actionLabel }}
					</button>
					<button v-if="dismissible" type="button" class="vs-banner-x" aria-label="关闭横幅" @click="close">
						<svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
							<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
						</svg>
					</button>
				</span>
			</template>
			<template v-else>
				<slot name="morph-icon">
					<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
						<path d="M3.5 8.5L6.5 11.5L12.5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</slot>
				<span>{{ morphMessage }}</span>
			</template>
		</div>
	</div>
</template>
