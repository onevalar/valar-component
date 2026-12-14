<script setup lang="ts">
import { computed } from "vue";
import { Badge } from "@valar/vue-ui/badge";
import { isReducedMotion } from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		variant?: "default" | "dot";
		color?: "gray" | "success" | "warning" | "error" | "info" | "purple";
		size?: "sm" | "md" | "lg";
		shimmer?: boolean;
		animate?: boolean;
		clickable?: boolean;
		dismissible?: boolean;
		dismissLabel?: string;
	}>(),
	{
		variant: "default",
		color: "gray",
		size: "md",
		shimmer: true,
		animate: true,
		clickable: false,
		dismissible: false,
	},
);

const emit = defineEmits<{
	activate: [];
	dismiss: [];
}>();

const showDismiss = computed(() => props.dismissible && props.variant === "default");
const showShimmer = computed(() => props.shimmer && props.variant === "default" && !isReducedMotion());

function onKeyDown(e: KeyboardEvent) {
	if (!props.clickable) return;
	if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		emit("activate");
	}
}
</script>

<template>
	<Badge
		:variant="variant === 'dot' ? 'outline' : 'secondary'"
		class="vs-badge"
		:data-variant="variant"
		:data-color="color"
		:data-size="size"
		:data-clickable="clickable ? 'true' : 'false'"
		:data-dismissible="showDismiss ? 'true' : 'false'"
		:role="clickable ? 'button' : undefined"
		:tabindex="clickable ? 0 : undefined"
		@click="clickable && emit('activate')"
		@keydown="onKeyDown"
	>
		<span v-if="showShimmer" aria-hidden="true" class="vs-badge-shimmer" />
		<span v-if="variant === 'dot'" aria-hidden="true" class="vs-badge-dot" :data-animate="animate ? 'true' : 'false'" />
		<span><slot /></span>
		<button
			v-if="showDismiss"
			type="button"
			class="vs-badge-x"
			:aria-label="dismissLabel ?? '移除'"
			@click.stop="emit('dismiss')"
		>
			<svg aria-hidden="true" width="10" height="10" viewBox="0 0 14 14" fill="none">
				<path d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
			</svg>
		</button>
	</Badge>
</template>
