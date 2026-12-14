<script setup lang="ts">
import { computed, ref, useId } from "vue";
import {
	InputOTP as ValarInputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
	REGEXP_ONLY_DIGITS,
} from "@valar/vue-ui/input-otp";
import { Label as ValarLabel } from "@valar/vue-ui/label";
import { sanitizeOtpDigits } from "../../../groups/fields/data";

const props = withDefaults(
	defineProps<{
		length?: number;
		separatorAfter?: number;
		modelValue?: string;
		defaultValue?: string;
		mask?: boolean;
		invalid?: boolean;
		disabled?: boolean;
		label?: string;
		description?: string;
		errorMessage?: string;
	}>(),
	{
		length: 6,
		separatorAfter: 3,
		defaultValue: "",
		mask: false,
		invalid: false,
		disabled: false,
		label: "安全验证码",
		description: "输入或粘贴 6 位数字",
	}
);

const emit = defineEmits<{
	"update:modelValue": [value: string];
	complete: [value: string];
}>();

const id = useId();
const descId = `${id}-desc`;
const errId = `${id}-err`;
const internal = ref(sanitizeOtpDigits(props.defaultValue, props.length));
const value = computed(() =>
	sanitizeOtpDigits(props.modelValue !== undefined ? props.modelValue : internal.value, props.length)
);
const showInvalid = computed(() => props.invalid || Boolean(props.errorMessage));
const describedBy = computed(() =>
	props.errorMessage ? errId : props.description ? descId : undefined
);

const firstGroup = computed(() =>
	Array.from({ length: Math.min(props.separatorAfter, props.length) }, (_, i) => i)
);
const secondGroup = computed(() =>
	Array.from(
		{ length: Math.max(0, props.length - props.separatorAfter) },
		(_, i) => i + props.separatorAfter
	)
);

function handleValueChange(next: string) {
	const clean = sanitizeOtpDigits(next, props.length);
	if (props.modelValue === undefined) internal.value = clean;
	emit("update:modelValue", clean);
}
</script>

<template>
	<div class="vlf-stage" style="align-items: center">
		<ValarLabel v-if="label" class="vlf-label" :for="id">{{ label }}</ValarLabel>
		<ValarInputOTP
			:input-id="id"
			:maxlength="length"
			:pattern="REGEXP_ONLY_DIGITS"
			inputmode="numeric"
			autocomplete="one-time-code"
			:paste-transformer="(text: string) => sanitizeOtpDigits(text, length)"
			:aria-label="label"
			:aria-invalid="showInvalid || undefined"
			:aria-describedby="describedBy"
			:model-value="value"
			:disabled="disabled"
			@update:model-value="handleValueChange"
			@complete="(next) => emit('complete', sanitizeOtpDigits(next, length))"
		>
			<InputOTPGroup>
				<InputOTPSlot
					v-for="idx in firstGroup"
					:key="idx"
					:index="idx"
					:data-masked="mask ? 'true' : undefined"
				>
					{{ mask && value[idx] ? "•" : value[idx] ?? "" }}
				</InputOTPSlot>
			</InputOTPGroup>
			<template v-if="secondGroup.length">
				<InputOTPSeparator>
					<span class="vlf-otp-sep" aria-hidden="true"><i /><i /></span>
				</InputOTPSeparator>
				<InputOTPGroup>
					<InputOTPSlot
						v-for="idx in secondGroup"
						:key="idx"
						:index="idx"
						:data-masked="mask ? 'true' : undefined"
					>
						{{ mask && value[idx] ? "•" : value[idx] ?? "" }}
					</InputOTPSlot>
				</InputOTPGroup>
			</template>
		</ValarInputOTP>
		<p v-if="description" :id="descId" class="vlf-desc">{{ description }}</p>
		<p v-if="errorMessage" :id="errId" class="vlf-err" role="alert">{{ errorMessage }}</p>
	</div>
</template>
