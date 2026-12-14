<script setup lang="ts">
import { computed } from "vue";
import { Spinner } from "@valar/vue-ui/spinner";
import { buildMatrixCells } from "../../../groups/status/data";

const props = withDefaults(
	defineProps<{
		variant?: "ring" | "dots" | "matrix";
		size?: "sm" | "md" | "lg";
		decorative?: boolean;
		ariaLabel?: string;
	}>(),
	{
		variant: "ring",
		size: "md",
		decorative: false,
		ariaLabel: "加载中",
	},
);

const cells = buildMatrixCells(5);
const ringSizeClass = computed(() =>
	props.size === "sm" ? "size-4" : props.size === "lg" ? "size-8" : "size-6",
);
</script>

<template>
	<span
		v-if="variant === 'dots'"
		class="vs-spinner-dots"
		:data-size="size"
		:aria-hidden="decorative ? true : undefined"
		:role="decorative ? undefined : 'status'"
		:aria-live="decorative ? undefined : 'polite'"
		:aria-label="decorative ? undefined : ariaLabel"
	>
		<span
			v-for="i in [0, 1, 2]"
			:key="i"
			aria-hidden="true"
			class="vs-spinner-dot"
			:style="{ animationDelay: `${i * 0.15}s` }"
		/>
	</span>
	<span
		v-else-if="variant === 'matrix'"
		class="vs-spinner-matrix"
		:data-size="size"
		:aria-hidden="decorative ? true : undefined"
		:role="decorative ? undefined : 'status'"
		:aria-live="decorative ? undefined : 'polite'"
		:aria-label="decorative ? undefined : ariaLabel"
	>
		<span
			v-for="cell in cells"
			:key="cell.index"
			aria-hidden="true"
			class="vs-spinner-cell"
			:style="{ '--vs-phase': cell.phase }"
		/>
	</span>
	<Spinner
		v-else
		:class="['vs-spinner-ring', ringSizeClass]"
		:data-size="size"
		:role="decorative ? 'presentation' : 'status'"
		:aria-live="decorative ? undefined : 'polite'"
		:aria-label="decorative ? undefined : ariaLabel"
		:aria-hidden="decorative ? 'true' : undefined"
	/>
</template>
