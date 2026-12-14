<script setup lang="ts">
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogMedia,
	AlertDialogTitle,
	AlertDialogTrigger,
} from "@valar/vue-ui/alert-dialog";
import { Button } from "@valar/vue-ui/button";
import { ref } from "vue";

const props = withDefaults(
	defineProps<{
		triggerLabel: string;
		title: string;
		description: string;
		media?: string;
		actionLabel: string;
		cancelLabel?: string;
		actionVariant?: "default" | "destructive";
		closeOnActionClick?: boolean;
		disabled?: boolean;
	}>(),
	{
		cancelLabel: "取消",
		actionVariant: "destructive",
		closeOnActionClick: true,
	},
);

const emit = defineEmits<{
	openChange: [open: boolean];
	action: [];
	cancel: [];
}>();

const open = ref(false);

function setOpen(next: boolean) {
	open.value = next;
	emit("openChange", next);
}

function handleAction() {
	const shouldClose = props.closeOnActionClick;
	emit("action");
	if (shouldClose) setOpen(false);
}
</script>

<template>
	<AlertDialog :open="open" @update:open="setOpen">
		<AlertDialogTrigger as-child>
			<Button
				:variant="actionVariant === 'destructive' ? 'destructive' : 'default'"
				:disabled="disabled"
			>
				{{ triggerLabel }}
			</Button>
		</AlertDialogTrigger>
		<AlertDialogContent
			:appearance="actionVariant === 'destructive' ? 'danger' : 'confirmation'"
			class="iq-ov-stagger"
		>
			<AlertDialogHeader>
				<AlertDialogMedia
					v-if="media"
					class="iq-ov-media"
					:data-tone="actionVariant === 'destructive' ? 'destructive' : 'neutral'"
				>
					{{ media }}
				</AlertDialogMedia>
				<AlertDialogTitle>{{ title }}</AlertDialogTitle>
				<AlertDialogDescription>{{ description }}</AlertDialogDescription>
			</AlertDialogHeader>
			<AlertDialogFooter>
				<AlertDialogCancel @click="emit('cancel')">{{ cancelLabel }}</AlertDialogCancel>
				<AlertDialogAction
					:variant="actionVariant === 'destructive' ? 'destructive' : 'default'"
					@click="handleAction"
				>
					{{ actionLabel }}
				</AlertDialogAction>
			</AlertDialogFooter>
		</AlertDialogContent>
	</AlertDialog>
</template>
