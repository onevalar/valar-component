<script setup lang="ts">
import { Button } from "@valar/vue-ui/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@valar/vue-ui/card";

const props = withDefaults(
	defineProps<{
		imageSrc: string;
		imageAlt: string;
		inset?: boolean;
		interactive?: boolean;
		title: string;
		description: string;
		body: string;
		meta: string;
		badge: string;
		actionLabel: string;
	}>(),
	{
		inset: true,
		interactive: true,
	},
);

const emit = defineEmits<{
	hoverChange: [hovering: boolean];
	action: [];
}>();
</script>

<template>
	<Card
		class="vc-card"
		:data-interactive="interactive"
		@mouseenter="props.interactive && emit('hoverChange', true)"
		@mouseleave="props.interactive && emit('hoverChange', false)"
	>
		<div class="vc-card-media" :data-inset="inset">
			<div class="vc-card-media-frame">
				<img :src="imageSrc" :alt="imageAlt" />
			</div>
		</div>
		<CardHeader class="vc-card-header">
			<CardTitle class="vc-card-title">{{ title }}</CardTitle>
			<CardDescription class="vc-card-desc">{{ description }}</CardDescription>
			<CardAction class="vc-card-action">
				<Button size="sm" variant="outline" @click="emit('action')">{{ actionLabel }}</Button>
			</CardAction>
		</CardHeader>
		<CardContent class="vc-card-body">{{ body }}</CardContent>
		<CardFooter class="vc-card-footer">
			<span>{{ meta }}</span>
			<span>{{ badge }}</span>
		</CardFooter>
	</Card>
</template>
