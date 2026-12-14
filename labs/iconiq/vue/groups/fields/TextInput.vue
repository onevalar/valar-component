<script setup lang="ts">
import { computed, nextTick, ref, useId, watch } from "vue";
import { Input as ValarInput } from "@valar/vue-ui/input";
import { Label as ValarLabel } from "@valar/vue-ui/label";
import { isReducedMotion } from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		label?: string;
		description?: string;
		errorMessage?: string;
		invalid?: boolean;
		required?: boolean;
		disabled?: boolean;
		type?: "text" | "password";
		placeholder?: string;
		modelValue?: string;
		defaultValue?: string;
		showClear?: boolean;
		showPasswordToggle?: boolean;
		startText?: string;
	}>(),
	{
		invalid: false,
		required: false,
		disabled: false,
		type: "text",
		defaultValue: "",
		showClear: false,
		showPasswordToggle: false,
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
}>();

const id = useId();
const descId = `${id}-desc`;
const errId = `${id}-err`;
const wrapRef = ref<HTMLDivElement | null>(null);
const measureRef = ref<HTMLSpanElement | null>(null);

function getInputEl(): HTMLInputElement | null {
	return wrapRef.value?.querySelector("input") ?? null;
}

const internal = ref(props.defaultValue);
const value = computed(() => (props.modelValue !== undefined ? props.modelValue : internal.value));
const passwordVisible = ref(false);
const focused = ref(false);
const caretX = ref(0);
const caretVisible = ref(false);

const resolvedType = computed(() =>
	props.type === "password" && passwordVisible.value ? "text" : props.type
);
const useSmoothCaret = computed(() => !isReducedMotion() && resolvedType.value !== "password");
const showInvalid = computed(() => props.invalid || Boolean(props.errorMessage));
const describedBy = computed(
	() =>
		[props.description ? descId : "", props.errorMessage ? errId : ""].filter(Boolean).join(" ") ||
		undefined
);

function syncCaret() {
	const el = getInputEl();
	const span = measureRef.value;
	if (!el || !span || !useSmoothCaret.value) {
		caretVisible.value = false;
		return;
	}
	const start = el.selectionStart ?? 0;
	const end = el.selectionEnd ?? 0;
	if (start !== end) {
		caretVisible.value = false;
		return;
	}
	span.textContent = el.value.slice(0, start);
	caretX.value = Math.max(0, Math.min(span.offsetWidth - el.scrollLeft, el.clientWidth - 2));
	caretVisible.value = true;
}

watch([value, focused], async () => {
	if (focused.value) {
		await nextTick();
		syncCaret();
	}
});

function updateValue(next: string) {
	if (props.modelValue === undefined) internal.value = next;
	emit("update:modelValue", next);
}
</script>

<template>
	<div class="vlf-stage">
		<ValarLabel v-if="label" class="vlf-label" :for="id" :required="required">{{ label }}</ValarLabel>
		<div
			class="vlf-shell"
			:data-invalid="showInvalid ? 'true' : undefined"
			:data-disabled="disabled ? 'true' : undefined"
		>
			<span v-if="startText" class="vlf-adorn">{{ startText }}</span>
			<div ref="wrapRef" class="vlf-input-wrap">
				<span ref="measureRef" class="vlf-measure" aria-hidden="true" />
				<ValarInput
					:id="id"
					:type="resolvedType"
					class="vlf-input"
					:data-smooth-caret="useSmoothCaret && focused && caretVisible ? 'true' : undefined"
					:placeholder="placeholder"
					:disabled="disabled"
					:required="required"
					:aria-invalid="showInvalid || undefined"
					:aria-describedby="describedBy"
					:model-value="value"
					@focus="
						focused = true;
						syncCaret();
					"
					@blur="
						focused = false;
						caretVisible = false;
					"
					@update:model-value="
						(next) => {
							updateValue(String(next ?? ''));
							syncCaret();
						}
					"
					@keyup="syncCaret"
					@click="syncCaret"
					@select="syncCaret"
					@scroll="syncCaret"
				/>
				<span
					v-if="useSmoothCaret && focused && caretVisible"
					class="vlf-caret"
					aria-hidden="true"
					:style="{ transform: `translateX(${caretX}px)` }"
				/>
			</div>
			<button
				v-if="showClear && value && !disabled"
				type="button"
				class="vlf-icon-btn"
				aria-label="清空内容"
				@mousedown.prevent
				@click="
					updateValue('');
					getInputEl()?.focus();
				"
			>
				×
			</button>
			<button
				v-if="showPasswordToggle && type === 'password' && !disabled"
				type="button"
				class="vlf-icon-btn"
				:aria-label="passwordVisible ? '隐藏密码' : '显示密码'"
				:aria-pressed="passwordVisible"
				@mousedown.prevent
				@click="passwordVisible = !passwordVisible"
			>
				{{ passwordVisible ? "隐" : "显" }}
			</button>
		</div>
		<p v-if="description" :id="descId" class="vlf-desc">{{ description }}</p>
		<p v-if="errorMessage" :id="errId" class="vlf-err" role="alert">{{ errorMessage }}</p>
	</div>
</template>
