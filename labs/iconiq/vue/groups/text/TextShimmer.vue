<script setup lang="ts">
import { computed } from "vue";
import { shimmerSpreadPx } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		text: string;
		as?: string;
		duration?: number;
		spread?: number;
		paused?: boolean;
	}>(),
	{
		as: "p",
		duration: 2,
		spread: 2,
		paused: false,
	},
);

const spreadPx = computed(() => shimmerSpreadPx(props.text, props.spread));
</script>

<template>
	<component
		:is="as"
		:class="paused ? 'vt-shimmer vt-shimmer--paused' : 'vt-shimmer'"
		:style="{
			'--vt-spread': `${spreadPx}px`,
			'--vt-duration': `${duration}s`,
		}"
	>
		{{ text }}
	</component>
</template>
