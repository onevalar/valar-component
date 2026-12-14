<script setup lang="ts">
import { computed, useTemplateRef, watch } from "vue";
import { format, roll, type DigitsProps } from "../digits";
const props = defineProps<DigitsProps>();
const next = computed(() => format(props.value, props.pad, props.locale));
const node = useTemplateRef("digits");
watch(
	next,
	(current, previous, cleanup) => {
		const cancel = roll(node.value!, previous, current, props.onComplete, props.rolling);
		if (cancel) cleanup(cancel);
	},
	{ flush: "post" },
);
</script>
<template>
	<div class="readout">
		<span aria-live="polite" class="sr-only">{{ next }}</span
		><span ref="digits" aria-hidden="true"
			><i v-for="(c, i) in next" :key="next.length - i">{{ c }}</i></span
		>
	</div>
</template>
