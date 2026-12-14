<script setup lang="ts">
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@valar/vue-ui/accordion";
import type { AccordionEntry } from "../../../groups/content/data";

withDefaults(
	defineProps<{
		items: AccordionEntry[];
		multiple?: boolean;
		variant?: "default" | "quiet";
		defaultOpen?: string[];
	}>(),
	{
		multiple: false,
		variant: "default",
		defaultOpen: () => [],
	},
);

const emit = defineEmits<{ valueChange: [openIds: string[]] }>();

function handleValueChange(next: string | string[] | undefined) {
	if (Array.isArray(next)) {
		emit("valueChange", next);
	} else {
		emit("valueChange", next ? [next] : []);
	}
}
</script>

<template>
	<Accordion
		class="vc-acc"
		collapsible
		:data-variant="variant"
		:default-value="multiple ? defaultOpen : defaultOpen[0]"
		:type="multiple ? 'multiple' : 'single'"
		@update:model-value="handleValueChange"
	>
		<AccordionItem
			v-for="item in items"
			:key="item.id"
			class="vc-acc-item"
			:value="item.id"
		>
			<AccordionTrigger class="vc-acc-trigger vc-focus">
				<span v-if="variant === 'quiet'" aria-hidden="true" class="vc-acc-glyph" />
				<span>{{ item.title }}</span>
				<span v-if="variant === 'default'" aria-hidden="true" class="vc-acc-plus" />
			</AccordionTrigger>
			<AccordionContent class="vc-acc-copy">{{ item.content }}</AccordionContent>
		</AccordionItem>
	</Accordion>
</template>
