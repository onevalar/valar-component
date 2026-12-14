<script setup lang="ts">
import { computed } from "vue";
import {
	isReducedMotion,
	resolveVerifiedBadgePixelSize,
	resolveVerifiedBadgeStrokeWidth,
	SCALLOP_MASK_URL,
	SCALLOP_PATH,
	type VerifiedBadgeSize,
	type VerifiedBadgeTone,
	type VerifiedBadgeVariant,
} from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		variant?: VerifiedBadgeVariant;
		size?: VerifiedBadgeSize | number;
		tone?: VerifiedBadgeTone;
		decorative?: boolean;
		ariaLabel?: string;
	}>(),
	{
		variant: "shimmer",
		size: "md",
		tone: "brand",
		decorative: false,
		ariaLabel: "已认证",
	},
);

const px = computed(() => resolveVerifiedBadgePixelSize(props.size));
const checkSize = computed(() => px.value * 0.5);
const strokeWidth = computed(() => resolveVerifiedBadgeStrokeWidth(px.value));
const showShimmer = computed(() => props.variant === "shimmer" && !isReducedMotion());
</script>

<template>
	<span
		class="vs-verified"
		:data-tone="tone"
		:style="{ width: `${px}px`, height: `${px}px` }"
		:aria-hidden="decorative ? true : undefined"
		:role="decorative ? undefined : 'img'"
		:aria-label="decorative ? undefined : ariaLabel"
	>
		<svg aria-hidden="true" :width="px" :height="px" viewBox="0 0 22 22">
			<path :d="SCALLOP_PATH" fill="currentColor" />
		</svg>
		<span
			v-if="showShimmer"
			aria-hidden="true"
			class="vs-verified-shimmer"
			:style="{ maskImage: SCALLOP_MASK_URL, WebkitMaskImage: SCALLOP_MASK_URL }"
		/>
		<svg
			aria-hidden="true"
			:width="checkSize"
			:height="checkSize"
			viewBox="0 0 24 24"
			fill="none"
			stroke="white"
			:stroke-width="strokeWidth"
			stroke-linecap="round"
			stroke-linejoin="round"
			style="position: absolute; inset: 0; margin: auto;"
		>
			<polyline points="5 12.5 10 17.5 19 7.5" />
		</svg>
	</span>
</template>
