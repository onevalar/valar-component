<script setup lang="ts">
import { Bubble, BubbleContent } from "@valar/vue-ui/bubble";
import {
	Message,
	MessageAvatar,
	MessageContent,
	MessageFooter,
	MessageGroup,
	MessageHeader,
} from "@valar/vue-ui/message";
import type { DemoChatMessage } from "../../../groups/chat/chat-data";

defineProps<{ messages: DemoChatMessage[] }>();

function toBubbleVariant(variant: DemoChatMessage["variant"]): "default" | "muted" | "ghost" {
	if (variant === "primary") return "default";
	if (variant === "ghost") return "ghost";
	return "muted";
}
</script>

<template>
	<MessageGroup class="vchat-msg-group">
		<Message
			v-for="m in messages"
			:key="m.id"
			:align="m.align"
			class="vchat-msg"
			:data-animated="m.animated ? 'true' : 'false'"
		>
			<MessageAvatar class="vchat-msg-avatar">{{ m.avatar }}</MessageAvatar>
			<MessageContent>
				<MessageHeader>{{ m.author }}</MessageHeader>
				<Bubble :align="m.align" :variant="toBubbleVariant(m.variant)">
					<BubbleContent>{{ m.text }}</BubbleContent>
				</Bubble>
				<MessageFooter>{{ m.time }}</MessageFooter>
			</MessageContent>
		</Message>
	</MessageGroup>
</template>
