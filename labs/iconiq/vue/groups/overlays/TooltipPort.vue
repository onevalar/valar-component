<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@valar/vue-ui/tooltip";
import { computed } from "vue";
import { isReducedMotion, type Side } from "../../../groups/overlays/data";

const props = withDefaults(
	defineProps<{
		content: string;
		side?: Side;
		delay?: number;
		label: string;
	}>(),
	{
		side: "top",
		delay: 0.15,
	},
);

const emit = defineEmits<{
	click: [];
}>();

const normalized = computed(() => props.content.trim());
const delayMs = computed(() => (isReducedMotion() ? 0 : Math.max(0, Math.round(props.delay * 1000))));
</script>

<template>
	<Button v-if="!normalized" variant="outline" @click="emit('click')">
		{{ props.label }}
	</Button>
	<TooltipProvider v-else :delay-duration="delayMs">
		<Tooltip :delay="delayMs">
			<TooltipTrigger as-child>
				<Button variant="outline" @click="emit('click')">{{ props.label }}</Button>
			</TooltipTrigger>
			<TooltipContent :side="props.side" :side-offset="8" arrow-classes="">
				{{ normalized }}
			</TooltipContent>
		</Tooltip>
	</TooltipProvider>
</template>
