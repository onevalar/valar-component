<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import MessageAnimated from "$lib/components/message-animated.svelte";
	import ScrollStateFooter from "$lib/components/message-scroller/scrollable-footer.svelte";

	let {
		scrollStatus = "Scroll Status",
		messagesLabel = "Messages",
		bothWays = "You can scroll both ways.",
		atTop = "You are at the top. You can only scroll down.",
		atBottom = "You are at the bottom. You can only scroll up.",
		allFit = "All messages fit in the viewport.",
		reviewScrollCheckpoint0 = "Review scroll checkpoint {0}.",
		scrollTheTranscriptToSeeThe = "Scroll the transcript to see the footer update.",
		whereTheReaderCanGoScroll = "Where the reader can go scroll to based on current scroll position.",
		checkpoint0IsSyncedTheScrollable = "Checkpoint {0} is synced. The scrollable hook updates as the viewport moves.\n\nWhen the reader is at the first message, the footer should only point them down. Once they move into the middle of the transcript, it should explain that both directions are available.\n\nAt the latest message, the footer should switch again and only point them back up.",
		scrollToBottom = "Scroll to bottom",
	} = $props();

	const messages = $derived(
		Array.from({ length: 12 }, (_, index) => ({
			id: `scrollable-${index + 1}`,
			role: index % 2 === 0 ? "user" : "assistant",
			text:
				index % 2 === 0
					? reviewScrollCheckpoint0.replace("{0}", () => String(index + 1))
					: checkpoint0IsSyncedTheScrollable.replace("{0}", () => String(index + 1)),
		})) satisfies Array<{
			id: string;
			role: "user" | "assistant";
			text: string;
		}>
	);
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-4">
	<Card.Root class="h-140 w-full gap-0 overflow-hidden">
		<Card.Header class="gap-1 border-b">
			<Card.Title>{scrollStatus}</Card.Title>
			<Card.Description>
				{whereTheReaderCanGoScroll}
			</Card.Description>
		</Card.Header>
		<MessageScroller.Provider defaultScrollPosition="start">
			<Card.Content class="flex-1 overflow-hidden p-0">
				<MessageScroller.Root>
					<MessageScroller.Viewport aria-label={messagesLabel}>
						<MessageScroller.Content class="gap-4 p-(--card-spacing)">
							{#each messages as message (message.id)}
								<MessageAnimated
									{message}
									scrollAnchor={message.role === "user"}
									userVariant="muted"
									assistantVariant="ghost"
								/>
							{/each}
						</MessageScroller.Content>
					</MessageScroller.Viewport>
					<MessageScroller.Button label={scrollToBottom} />
				</MessageScroller.Root>
			</Card.Content>
			<ScrollStateFooter {bothWays} {atTop} {atBottom} {allFit} />
		</MessageScroller.Provider>
	</Card.Root>
	<div class="px-0.5 text-center text-xs text-muted-foreground">
		{scrollTheTranscriptToSeeThe}
	</div>
</div>
