<script lang="ts">
	import RotateCwIcon from "@lucide/svelte/icons/rotate-cw";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		messagesLabel = "Messages",
		reset = "Reset",
		groupChat = "Group Chat",
		addRocky = "Add Rocky",
		pingRocky = "ping @rocky",
		maryAgent = "Mary (Agent)",
		resetConversation = "Reset conversation",
		sendMessageAsRocky = "Send Message as Rocky",
		rockyHasJoinedTheChat = "Rocky has joined the chat",
		nowSendRockySReplyInto = "Now send Rocky's reply into the conversation",
		thisWillCreateAMarkerAnd = "This will create a marker and make it the anchor",
		maryTheAstrophageLineKeepsMatching = "@mary, the astrophage line keeps matching Venus energy output. Can you check my math?",
		aGroupChatWithSeveralParticipants = "A group chat with several participants and an assistant. The Marker is marked as a turn.",
		whenAUserJoinsAMarker = "When a user joins, a marker is created. scrollAnchor on the marker marks it as the next turn",
		amazeAstrophageEatsLightMakesHeat = "Amaze. Astrophage eats light, makes heat, goes to carbon dioxide. Rocky has fuel model. Grace is smart.",
		yesConfirmedTheCurvePointsTo = "Yes. Confirmed. The curve points to a microorganism harvesting stellar energy and breeding near carbon dioxide. If @rocky agrees, this is the clue we need.",
		scrollToBottom = "Scroll to bottom",
	} = $props();

	const currentUser = "Grace";

	type GroupChatItem =
		| {
				id: string;
				type: "event";
				text: string;
				scrollAnchor?: boolean;
		  }
		| {
				id: string;
				type: "message";
				sender: string;
				role: "assistant" | "participant";
				text: string;
				scrollAnchor?: boolean;
		  };

	const initialItems: GroupChatItem[] = $derived([
		{
			id: "group-1",
			type: "message",
			sender: "Grace",
			role: "participant",
			text: maryTheAstrophageLineKeepsMatching,
		},
		{
			id: "group-2",
			type: "message",
			sender: maryAgent,
			role: "assistant",
			text: yesConfirmedTheCurvePointsTo,
		},
		{
			id: "group-3",
			type: "message",
			sender: "Grace",
			role: "participant",
			text: pingRocky,
			scrollAnchor: true,
		},
	]);

	const rockyMarker: GroupChatItem = $derived({
		id: "group-4",
		type: "event",
		text: rockyHasJoinedTheChat,
		scrollAnchor: true,
	});

	const rockyMessage: GroupChatItem = $derived({
		id: "group-5",
		type: "message",
		sender: "Rocky",
		role: "participant",
		text: amazeAstrophageEatsLightMakesHeat,
	});

	let demoKey = $state(0);
	let rockyTurn = $state<"idle" | "marker" | "message">("idle");
	const items = $derived(
		rockyTurn === "message"
			? [...initialItems, rockyMarker, rockyMessage]
			: rockyTurn === "marker"
				? [...initialItems, rockyMarker]
				: initialItems
	);
	const buttonLabel = $derived(rockyTurn === "idle" ? addRocky : sendMessageAsRocky);
	const isComplete = $derived(rockyTurn === "message");
</script>

<MessageScroller.Provider>
	<div class="relative flex flex-col gap-4">
		<Card.Root class="mx-auto h-140 w-full max-w-sm gap-0">
			<Card.Header class="gap-1 border-b">
				<Card.Title>{groupChat}</Card.Title>
				<Card.Description>
					{aGroupChatWithSeveralParticipants}
				</Card.Description>
				<Card.Action>
					<Tooltip.Root>
						<Tooltip.Trigger>
							{#snippet child({ props })}
								<Button
									{...props}
									type="button"
									variant="outline"
									size="icon"
									aria-label={resetConversation}
									disabled={rockyTurn === "idle"}
									onclick={() => {
										rockyTurn = "idle";
										demoKey += 1;
									}}
								>
									<RotateCwIcon />
								</Button>
							{/snippet}
						</Tooltip.Trigger>
						<Tooltip.Content>
							<p>{reset}</p>
						</Tooltip.Content>
					</Tooltip.Root>
				</Card.Action>
			</Card.Header>
			<Card.Content class="min-h-0 flex-1 p-0">
				{#key demoKey}
					<MessageScroller.Root>
						<MessageScroller.Viewport aria-label={messagesLabel}>
							<MessageScroller.Content class="p-(--card-spacing)">
								{#each items as item (item.id)}
									{#if item.type === "message"}
										{@const isCurrentUser = item.sender === currentUser}
										{@const variant = isCurrentUser
											? "muted"
											: item.role === "assistant"
												? "ghost"
												: "tinted"}
										<MessageScroller.Item messageId={item.id} scrollAnchor={item.scrollAnchor}>
											<Message.Root align={isCurrentUser ? "end" : "start"}>
												<Message.Content>
													{#if !isCurrentUser}
														<Message.Header>{item.sender}</Message.Header>
													{/if}
													<Bubble.Root {variant}>
														<Bubble.Content>{item.text}</Bubble.Content>
													</Bubble.Root>
												</Message.Content>
											</Message.Root>
										</MessageScroller.Item>
									{:else}
										<MessageScroller.Item scrollAnchor={item.scrollAnchor}>
											<Marker.Root variant="separator">
												<Marker.Content>{item.text}</Marker.Content>
											</Marker.Root>
										</MessageScroller.Item>
									{/if}
								{/each}
							</MessageScroller.Content>
						</MessageScroller.Viewport>
						<MessageScroller.Button label={scrollToBottom} />
					</MessageScroller.Root>
				{/key}
			</Card.Content>
			<Card.Footer class="flex flex-col items-center gap-2 border-t">
				<Button
					type="button"
					disabled={isComplete}
					onclick={() => (rockyTurn = rockyTurn === "idle" ? "marker" : "message")}
					class="w-full"
					variant="secondary"
				>
					{buttonLabel}
				</Button>
				<p class="text-xs text-muted-foreground">
					{rockyTurn === "idle" ? thisWillCreateAMarkerAnd : nowSendRockySReplyInto}
				</p>
			</Card.Footer>
		</Card.Root>
		<div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted-foreground">
			{whenAUserJoinsAMarker}
		</div>
	</div>
</MessageScroller.Provider>
