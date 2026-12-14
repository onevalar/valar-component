<script setup lang="ts">
import { computed } from "vue";
import {
	resolveStatusDotConfig,
	STATUS_DOT_SIZE_CONFIG,
	type StatusDotSize,
	type StatusDotState,
	type StatusDotTone,
} from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		state?: StatusDotState;
		tone?: StatusDotTone;
		animate?: boolean;
		size?: StatusDotSize;
		label?: string;
		showLabel?: boolean;
		inline?: boolean;
	}>(),
	{
		size: "md",
		showLabel: false,
		inline: true,
		animate: undefined,
	},
);

const cfg = computed(() =>
	resolveStatusDotConfig({ state: props.state, tone: props.tone, animate: props.animate }),
);
const sz = computed(() => STATUS_DOT_SIZE_CONFIG[props.size]);
const text = computed(() => (props.label && props.label.length > 0 ? props.label : cfg.value.label));
</script>

<template>
	<span
		class="vs-status-dot"
		:data-inline="inline ? 'true' : 'false'"
		role="status"
		aria-live="polite"
		:aria-label="showLabel ? undefined : text"
		:style="{ '--vs-dot-color': cfg.color }"
	>
		<span aria-hidden="true" class="vs-status-dot-box" :style="{ width: `${sz.container}px`, height: `${sz.container}px` }">
			<template v-if="cfg.animate">
				<span
					v-for="delay in [0, 1.125]"
					:key="delay"
					class="vs-status-dot-ripple"
					:style="{
						width: `${sz.dot}px`,
						height: `${sz.dot}px`,
						animationDelay: `${delay}s`,
						'--vs-ripple-spread': sz.rippleSpread,
					}"
				/>
			</template>
			<span class="vs-status-dot-core" :style="{ width: `${sz.dot}px`, height: `${sz.dot}px` }" />
		</span>
		<span v-if="showLabel" class="vs-status-dot-label">{{ text }}</span>
	</span>
</template>
