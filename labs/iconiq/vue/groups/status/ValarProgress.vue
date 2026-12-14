<script setup lang="ts">
import { computed, useId } from "vue";
import { Progress } from "@valar/vue-ui/progress";
import {
	normalizeProgressValue,
	resolveBounds,
	toProgressPercent,
} from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		value?: number | null;
		min?: number;
		max?: number;
		variant?: "default" | "circular";
		tone?: "default" | "brand" | "destructive" | "success";
		size?: "sm" | "md" | "lg";
		label?: string;
		helper?: string;
		showValue?: boolean;
		indeterminateLabel?: string;
	}>(),
	{
		value: 0,
		min: 0,
		max: 100,
		variant: "default",
		tone: "default",
		size: "md",
		label: "",
		helper: "",
		showValue: true,
		indeterminateLabel: "进行中",
	},
);

const RING_R = 45;
const RING_C = 2 * Math.PI * RING_R;
const uid = useId();

const bounds = computed(() => resolveBounds(props.min, props.max));
const normalized = computed(() => normalizeProgressValue(props.value, bounds.value));
const percent = computed(() =>
	normalized.value === null ? 0 : toProgressPercent(normalized.value, bounds.value.min, bounds.value.max),
);
const rounded = computed(() => Math.round(percent.value));
const valueText = computed(() => (normalized.value === null ? props.indeterminateLabel : `${rounded.value}%`));
const dashOffset = computed(() => RING_C * (1 - percent.value / 100));
</script>

<template>
	<div class="vs-progress" :data-variant="variant" :data-tone="tone">
		<div v-if="label || helper || (showValue && variant === 'default')" class="vs-progress-head">
			<div>
				<span v-if="label" class="vs-progress-label" :id="`${uid}-l`">{{ label }}</span>
				<p v-if="helper" class="vs-progress-helper" :id="`${uid}-h`">{{ helper }}</p>
			</div>
			<span v-if="showValue && variant === 'default'" class="vs-progress-val">{{ valueText }}</span>
		</div>

		<div
			v-if="variant === 'circular'"
			class="vs-progress-ring-box"
			:data-size="size"
			role="progressbar"
			:aria-labelledby="label ? `${uid}-l` : undefined"
			:aria-label="label ? undefined : '进度'"
			:aria-describedby="helper ? `${uid}-h` : undefined"
			:aria-valuemin="bounds.min"
			:aria-valuemax="bounds.max"
			:aria-valuenow="normalized ?? undefined"
			:aria-valuetext="valueText"
		>
			<svg
				aria-hidden="true"
				class="vs-progress-ring-svg"
				:data-indet="normalized === null ? 'true' : 'false'"
				viewBox="0 0 100 100"
				fill="none"
			>
				<circle class="vs-progress-ring-track" cx="50" cy="50" :r="RING_R" stroke-width="9" />
				<circle
					class="vs-progress-ring-arc"
					cx="50"
					cy="50"
					:r="RING_R"
					stroke-width="9"
					stroke-linecap="round"
					:stroke-dasharray="normalized === null ? `${RING_C * 0.28} ${RING_C * 0.72}` : `${RING_C}`"
					:stroke-dashoffset="normalized === null ? 0 : dashOffset"
				/>
			</svg>
			<span v-if="showValue" class="vs-progress-ring-text">{{ valueText }}</span>
		</div>

		<Progress
			v-else
			class="vs-progress-track"
			:data-size="size"
			:min="bounds.min"
			:max="bounds.max"
			:value="normalized"
			:aria-labelledby="label ? `${uid}-l` : undefined"
			:aria-label="label ? undefined : '进度'"
			:aria-describedby="helper ? `${uid}-h` : undefined"
			:aria-valuetext="valueText"
		/>
	</div>
</template>
