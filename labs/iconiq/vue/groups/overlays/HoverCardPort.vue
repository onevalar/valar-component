<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@valar/vue-ui/hover-card";
import { isReducedMotion, type Side } from "../../../groups/overlays/data";

const props = withDefaults(
	defineProps<{
		triggerLabel: string;
		side?: Side;
		openDelay?: number;
		closeDelay?: number;
	}>(),
	{
		side: "bottom",
		openDelay: 80,
		closeDelay: 120,
	},
);

const emit = defineEmits<{
	openChange: [open: boolean];
}>();

const reduced = isReducedMotion();
</script>

<template>
	<HoverCard
		:open-delay="reduced ? 0 : props.openDelay"
		:close-delay="reduced ? 0 : props.closeDelay"
		@update:open="(next: boolean) => emit('openChange', next)"
	>
		<HoverCardTrigger as-child>
			<Button variant="ghost">{{ props.triggerLabel }}</Button>
		</HoverCardTrigger>
		<HoverCardContent role="dialog" :side="props.side" :side-offset="8" class="iq-ov-card-content">
			<slot />
		</HoverCardContent>
	</HoverCard>
</template>
