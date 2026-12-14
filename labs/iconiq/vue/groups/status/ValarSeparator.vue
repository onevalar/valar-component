<script setup lang="ts">
import { Separator } from "@valar/vue-ui/separator";

withDefaults(
	defineProps<{
		orientation?: "horizontal" | "vertical";
		variant?: "line" | "dashed" | "dotted";
		tone?: "default" | "muted" | "brand" | "destructive";
		spacing?: "none" | "sm" | "md" | "lg";
		decorative?: boolean;
	}>(),
	{
		orientation: "horizontal",
		variant: "line",
		tone: "default",
		spacing: "none",
		decorative: true,
	},
);
</script>

<template>
	<div v-if="$slots.default" class="vs-sep-label">
		<Separator decorative class="vs-sep" :data-variant="variant" :data-tone="tone" />
		<span class="vs-sep-label-text"><slot /></span>
		<Separator decorative class="vs-sep" :data-variant="variant" :data-tone="tone" />
	</div>
	<Separator
		v-else
		:orientation="orientation"
		:decorative="decorative"
		class="vs-sep"
		:data-variant="variant"
		:data-tone="tone"
		:data-spacing="spacing"
	/>
</template>
