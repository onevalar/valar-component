<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@valar/vue-ui/popover";
import type { Align, Side } from "../../../groups/overlays/data";

const props = withDefaults(
	defineProps<{
		triggerLabel: string;
		side?: Side;
		align?: Align;
		disabled?: boolean;
	}>(),
	{
		side: "bottom",
		align: "center",
	},
);

const emit = defineEmits<{
	openChange: [open: boolean];
}>();
</script>

<template>
	<Popover @update:open="(next: boolean) => emit('openChange', next)">
		<PopoverTrigger as-child>
			<Button variant="outline" :disabled="props.disabled">{{ props.triggerLabel }}</Button>
		</PopoverTrigger>
		<PopoverContent
			:side="props.side"
			:align="props.align"
			:side-offset="8"
			class="iq-ov-popover-content"
		>
			<slot />
		</PopoverContent>
	</Popover>
</template>
