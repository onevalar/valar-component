<script setup lang="ts">
import { computed } from "vue";
import { Skeleton } from "@valar/vue-ui/skeleton";

const props = withDefaults(
	defineProps<{
		variant?: "shimmer" | "fade";
		rounded?: "none" | "sm" | "md" | "lg" | "full";
		animate?: boolean;
		decorative?: boolean;
		label?: string | null;
	}>(),
	{
		variant: "shimmer",
		rounded: "md",
		animate: true,
		decorative: true,
	},
);

const isDecorative = computed(() => props.decorative || props.label === null);
</script>

<template>
	<div
		class="vs-skeleton"
		:data-variant="variant"
		:data-rounded="rounded"
		:data-animate="animate ? 'true' : 'false'"
		:aria-hidden="isDecorative ? true : undefined"
		:role="isDecorative ? undefined : 'status'"
		:aria-live="isDecorative ? undefined : 'polite'"
		:aria-label="isDecorative ? undefined : label ?? (animate ? '加载中' : '占位符')"
	>
		<Skeleton class="vs-skeleton-base" />
		<span v-if="animate && variant === 'shimmer'" aria-hidden="true" class="vs-skeleton-shimmer" />
	</div>
</template>
