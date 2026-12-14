<script setup lang="ts">
import { computed } from "vue";
import { TYPOGRAPHY_VARIANT_META, type TypographyVariant } from "../../../groups/text/logic";

const props = withDefaults(
	defineProps<{
		variant?: TypographyVariant;
		as?: string;
	}>(),
	{
		variant: "paragraph-md",
	},
);

const tag = computed(() => props.as ?? TYPOGRAPHY_VARIANT_META[props.variant].element);
</script>

<template>
	<component :is="tag" :class="`vt-typo vt-typo--${variant}`">
		<slot />
	</component>
</template>
