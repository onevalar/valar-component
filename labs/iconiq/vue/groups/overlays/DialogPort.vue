<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@valar/vue-ui/dialog";

defineProps<{
	open: boolean;
	triggerLabel: string;
	title: string;
	description: string;
	disabled?: boolean;
}>();

const emit = defineEmits<{
	"update:open": [open: boolean];
}>();
</script>

<template>
	<Dialog :open="open" @update:open="(next: boolean) => emit('update:open', next)">
		<DialogTrigger as-child>
			<Button :disabled="disabled">{{ triggerLabel }}</Button>
		</DialogTrigger>
		<DialogContent class="iq-ov-stagger">
			<DialogHeader>
				<DialogTitle>{{ title }}</DialogTitle>
				<DialogDescription>{{ description }}</DialogDescription>
			</DialogHeader>
			<slot />
		</DialogContent>
	</Dialog>
</template>
