<script setup lang="ts">
import { computed, ref } from "vue";
import { Button } from "@valar/vue-ui/button";
import { getCoverDiameter } from "../../../groups/actions/data";

const props = withDefaults(defineProps<{ disabled?: boolean; loading?: boolean }>(), {
	disabled: false,
	loading: false,
});

const emit = defineEmits<{ click: [] }>();
const hovered = ref(false);
const pressed = ref(false);
const origin = ref({ x: 0, y: 0, size: 0 });
const isDisabled = computed(() => props.disabled || props.loading);
const showFill = computed(() => !isDisabled.value && (hovered.value || pressed.value));

function updateOrigin(el: HTMLElement | null, x: number, y: number) {
	if (!el) return;
	const rect = el.getBoundingClientRect();
	origin.value = { x, y, size: getCoverDiameter(rect.width, rect.height, x, y) };
}

function updateCenter(el: HTMLElement | null) {
	if (!el) return;
	const rect = el.getBoundingClientRect();
	updateOrigin(el, rect.width / 2, rect.height / 2);
}

function onPointerEnter(e: PointerEvent) {
	if (isDisabled.value) return;
	const el = e.currentTarget as HTMLElement | null;
	if (!el) return;
	const r = el.getBoundingClientRect();
	updateOrigin(el, e.clientX - r.left, e.clientY - r.top);
	hovered.value = true;
}

function onPointerDown(e: PointerEvent) {
	if (isDisabled.value || e.button !== 0) return;
	const el = e.currentTarget as HTMLElement | null;
	if (!el) return;
	const r = el.getBoundingClientRect();
	updateOrigin(el, e.clientX - r.left, e.clientY - r.top);
	pressed.value = true;
	hovered.value = true;
}

function onFocus(e: FocusEvent) {
	if (isDisabled.value) return;
	const el = e.currentTarget as HTMLElement | null;
	if (el?.matches(":focus-visible")) {
		updateCenter(el);
		hovered.value = true;
	}
}

function onKeyDown(e: KeyboardEvent) {
	if (isDisabled.value || e.repeat) return;
	if (e.key === " " || e.key === "Enter") {
		updateCenter(e.currentTarget as HTMLElement | null);
		pressed.value = true;
		hovered.value = true;
	}
}

function onKeyUp(e: KeyboardEvent) {
	if (e.key === " " || e.key === "Enter") {
		pressed.value = false;
		const el = e.currentTarget as HTMLElement | null;
		if (!el?.matches(":focus-visible")) hovered.value = false;
	}
}
</script>

<template>
	<Button
		variant="outline"
		size="default"
		class="act-radial"
		:disabled="isDisabled"
		:aria-busy="loading || undefined"
		:data-fill="showFill ? 'true' : 'false'"
		:data-pressed="pressed ? 'true' : 'false'"
		@click="emit('click')"
		@pointerenter="onPointerEnter"
		@pointerleave="hovered = false; pressed = false"
		@pointerdown="onPointerDown"
		@pointerup="pressed = false"
		@pointercancel="pressed = false"
		@focus="onFocus"
		@blur="hovered = false; pressed = false"
		@keydown="onKeyDown"
		@keyup="onKeyUp"
	>
		<span
			aria-hidden="true"
			class="act-radial-fill"
			:style="{ left: `${origin.x}px`, top: `${origin.y}px`, width: `${origin.size}px`, height: `${origin.size}px` }"
		/>
		<span class="act-radial-label"><slot /></span>
	</Button>
</template>
