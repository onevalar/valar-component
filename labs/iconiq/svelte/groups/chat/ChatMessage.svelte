<script lang="ts">
	import { Bubble, BubbleContent } from "@valar/svelte-ui/bubble";
	import {
		Message,
		MessageAvatar,
		MessageContent,
		MessageFooter,
		MessageGroup,
		MessageHeader,
	} from "@valar/svelte-ui/message";
	import type { DemoChatMessage } from "../../../groups/chat/chat-data";

	let { messages }: { messages: DemoChatMessage[] } = $props();

	function toBubbleVariant(variant: DemoChatMessage["variant"]): "default" | "muted" | "ghost" {
		if (variant === "primary") return "default";
		if (variant === "ghost") return "ghost";
		return "muted";
	}
</script>

<MessageGroup class="vchat-msg-group">
	{#each messages as m (m.id)}
		<Message
			align={m.align}
			class="vchat-msg"
			data-animated={m.animated ? "true" : "false"}
		>
			<MessageAvatar class="vchat-msg-avatar">{m.avatar}</MessageAvatar>
			<MessageContent>
				<MessageHeader>{m.author}</MessageHeader>
				<Bubble align={m.align} variant={toBubbleVariant(m.variant)}>
					<BubbleContent>{m.text}</BubbleContent>
				</Bubble>
				<MessageFooter>{m.time}</MessageFooter>
			</MessageContent>
		</Message>
	{/each}
</MessageGroup>
