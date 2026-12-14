<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
} from "@valar/vue-ui/drawer";

const props = withDefaults(
	defineProps<{
		open: boolean;
		direction?: "bottom" | "right";
		showCloseButton?: boolean;
		triggerLabel: string;
		title: string;
		description: string;
		disabled?: boolean;
	}>(),
	{
		direction: "bottom",
		showCloseButton: false,
	},
);

const emit = defineEmits<{
	"update:open": [open: boolean];
}>();
</script>

<template>
	<Drawer
		:open="props.open"
		:direction="props.direction"
		:should-scale-background="false"
		@update:open="(next: boolean) => emit('update:open', next)"
	>
		<DrawerTrigger as-child>
			<Button :disabled="props.disabled">{{ props.triggerLabel }}</Button>
		</DrawerTrigger>
		<DrawerContent class="iq-ov-drawer-content">
			<DrawerClose v-if="props.showCloseButton" class="iq-ov-close" aria-label="关闭">×</DrawerClose>
			<DrawerHeader class="iq-ov-drawer-header-row">
				<div class="iq-ov-media" data-tone="neutral">D</div>
				<div>
					<DrawerTitle>{{ props.title }}</DrawerTitle>
					<DrawerDescription>{{ props.description }}</DrawerDescription>
				</div>
			</DrawerHeader>
			<div class="iq-ov-drawer-body">
				<slot />
			</div>
			<DrawerFooter class="iq-ov-drawer-footer-row">
				<slot name="footer" />
			</DrawerFooter>
		</DrawerContent>
	</Drawer>
</template>
