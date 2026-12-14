<script setup lang="ts">
import { computed, useTemplateRef, watch } from "vue";
import { format, roll, type NumberDisplayProps } from "./digits.js";
const props = defineProps<NumberDisplayProps>();
const next = computed(() => format(props.value, props.pad, props.locale));
const node = useTemplateRef("digits");
watch(
	() => props.rolling,
	(rolling) => {
		if (!rolling)
			node.value?.getAnimations?.({ subtree: true }).forEach((animation) => animation.finish());
	}
);
watch(
	next,
	(current, previous, cleanup) => {
		const cancel = roll(node.value!, previous, current, props.onComplete, props.rolling);
		if (cancel) cleanup(cancel);
	},
	{ flush: "post" }
);
</script>
<template>
	<span data-slot="number-display" class="inline-block overflow-hidden align-bottom tabular-nums">
		<span aria-live="polite" class="sr-only">{{ next }}</span
		><span ref="digits" dir="ltr" aria-hidden="true" style="display: flex"
			><i
				class="relative not-italic before:absolute before:left-0 before:top-[var(--outgoing)] before:content-[attr(data-old)]"
				v-for="(c, i) in next"
				:key="next.length - i"
				>{{ c }}</i
			></span
		>
	</span>
</template>
