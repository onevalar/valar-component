<script lang="ts">
	import { watch } from "runed";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { useMessageScroller } from "$lib/registry/ui/message-scroller/index.js";

	let {
		position,
		positionKey,
		messagesLabel,
		firstMessage,
		activationSummary,
		lastMessage,
		followUp,
		scrollToBottom,
	}: {
		position: "start" | "end" | "last-anchor";
		positionKey: number;
		messagesLabel: string;
		firstMessage: string;
		activationSummary: string;
		lastMessage: string;
		followUp: string;
		scrollToBottom: string;
	} = $props();

	const messages = $derived([
		{
			id: "open-1",
			role: "user",
			text: firstMessage,
		},
		{
			id: "open-2",
			role: "assistant",
			text: activationSummary,
		},
		{
			id: "open-3",
			role: "user",
			text: lastMessage,
		},
		{
			id: "open-4",
			role: "assistant",
			text: followUp,
		},
	] satisfies Array<{
		id: string;
		role: "user" | "assistant";
		text: string;
	}>);

	const { scrollToEnd, scrollToMessage, scrollToStart } = useMessageScroller();

	watch([() => position, () => positionKey], ([position]) => {
		const frame = requestAnimationFrame(() => {
			if (position === "start") {
				scrollToStart({ behavior: "auto" });
				return;
			}

			if (position === "end") {
				scrollToEnd({ behavior: "auto" });
				return;
			}

			scrollToMessage("open-3", { align: "start", behavior: "auto", scrollMargin: 64 });
		});

		return () => {
			cancelAnimationFrame(frame);
		};
	});
</script>

<MessageScroller.Root>
	<MessageScroller.Viewport aria-label={messagesLabel}>
		<MessageScroller.Content class="p-(--card-spacing)">
			{#each messages as message (message.id)}
				{@const isUserMessage = message.role === "user"}
				{@const paragraphs = message.text
					.split(/\n\s*\n/)
					.map((paragraph: string) => paragraph.trim())
					.filter(Boolean)}
				<MessageScroller.Item messageId={message.id} scrollAnchor={isUserMessage}>
					<Message.Root align={isUserMessage ? "end" : "start"}>
						<Message.Content>
							<Bubble.Root variant={isUserMessage ? "muted" : "ghost"}>
								<Bubble.Content class="space-y-2">
									{#each paragraphs as paragraph, index (`${message.id}-${index}`)}
										<p class="whitespace-pre-wrap">{paragraph}</p>
									{/each}
								</Bubble.Content>
							</Bubble.Root>
						</Message.Content>
					</Message.Root>
				</MessageScroller.Item>
			{/each}
		</MessageScroller.Content>
	</MessageScroller.Viewport>
	<MessageScroller.Button label={scrollToBottom} />
</MessageScroller.Root>
