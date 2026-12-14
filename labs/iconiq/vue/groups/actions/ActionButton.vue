<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Button } from "@valar/vue-ui/button";
import { getCoverDiameter, isReducedMotion, type IconName } from "../../../groups/actions/data";
import ActionIcon from "./ActionIcon.vue";

type RippleItem = { id: number; x: number; y: number; size: number };

const props = withDefaults(
	defineProps<{
		variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "link";
		size?: "sm" | "md" | "lg";
		disabled?: boolean;
		disableRipple?: boolean;
		animateSize?: boolean;
		icon?: IconName;
		iconPosition?: "start" | "end";
	}>(),
	{
		variant: "default",
		size: "md",
		disabled: false,
		disableRipple: false,
		animateSize: false,
		iconPosition: "start",
	},
);

const emit = defineEmits<{ click: [] }>();
const innerEl = ref<HTMLSpanElement | null>(null);
const pressed = ref(false);
const ripples = ref<RippleItem[]>([]);
const measuredWidth = ref<number | undefined>(undefined);
const valarSize = computed(() => (props.size === "md" ? "default" : props.size));
let seq = 0;
let ro: ResizeObserver | null = null;

function updateWidth() {
	if (!props.animateSize || !innerEl.value) return;
	const btn = innerEl.value.closest("button");
	if (!btn) return;
	const cs = getComputedStyle(btn);
	const pad =
		(parseFloat(cs.paddingLeft) || 0) +
		(parseFloat(cs.paddingRight) || 0) +
		(parseFloat(cs.borderLeftWidth) || 0) +
		(parseFloat(cs.borderRightWidth) || 0);
	measuredWidth.value = Math.ceil(innerEl.value.getBoundingClientRect().width + pad);
}

onMounted(() => {
	if (!props.animateSize || !innerEl.value) return;
	updateWidth();
	ro = new ResizeObserver(updateWidth);
	ro.observe(innerEl.value);
});

onBeforeUnmount(() => {
	ro?.disconnect();
});

function onPointerDown(e: PointerEvent) {
	if (props.disabled) return;
	pressed.value = true;
	if (props.disableRipple || props.variant === "link" || e.button !== 0 || isReducedMotion()) return;
	const target = e.currentTarget as HTMLElement | null;
	if (!target) return;
	const rect = target.getBoundingClientRect();
	const x = e.clientX - rect.left;
	const y = e.clientY - rect.top;
	const rSize = getCoverDiameter(rect.width, rect.height, x, y);
	ripples.value = [...ripples.value, { id: ++seq, x, y, size: rSize }];
}

function onKeyDown(e: KeyboardEvent) {
	if (props.disabled || e.repeat) return;
	if (e.key === " " || e.key === "Enter") pressed.value = true;
}

function onKeyUp(e: KeyboardEvent) {
	if (e.key === " " || e.key === "Enter") pressed.value = false;
}

function removeRipple(id: number) {
	ripples.value = ripples.value.filter((item) => item.id !== id);
}
</script>

<template>
	<Button
		:variant="variant"
		:size="valarSize"
		:disabled="disabled"
		class="act-btn"
		:data-pressed="pressed ? 'true' : 'false'"
		:style="animateSize && measuredWidth ? { width: `${measuredWidth}px` } : undefined"
		@click="emit('click')"
		@pointerdown="onPointerDown"
		@pointerup="pressed = false"
		@pointerleave="pressed = false"
		@pointercancel="pressed = false"
		@blur="pressed = false"
		@keydown="onKeyDown"
		@keyup="onKeyUp"
	>
		<span class="act-ripple-layer" aria-hidden="true">
			<span
				v-for="r in ripples"
				:key="r.id"
				class="act-ripple"
				:style="{ left: `${r.x}px`, top: `${r.y}px`, width: `${r.size}px`, height: `${r.size}px` }"
				@animationend="removeRipple(r.id)"
			/>
		</span>
		<span ref="innerEl" class="act-btn-inner">
			<ActionIcon v-if="icon && iconPosition === 'start'" :name="icon" />
			<slot />
			<ActionIcon v-if="icon && iconPosition === 'end'" :name="icon" />
		</span>
	</Button>
</template>
