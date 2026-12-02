<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import CommandsMenu from "$lib/components/message-scroller/commands-menu.svelte";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";

	let {
		commandsText = "Commands",
		messagesLabel = "Messages",
		jumpLabel = "Jump to...",
		conversationsLabel = "Conversations",
		driveTheTranscriptFromOutside = "Drive the transcript from outside.",
		canYouTurnThatIntoAn = "Can you turn that into an experiment?",
		whatSTheRiskIfWe = "What's the risk if we delay the invite prompt?",
		whatShouldICompareBeforeWe = "What should I compare before we change the onboarding flow?",
		useTheControlsToJumpTo = "Use the controls to jump to any message in the conversation.",
		weReSeeingActivationDipAfter = "We're seeing activation dip after workspace creation. Can you help me find the likely step?",
		theSharpestDropIsBetweenCreating = "The sharpest drop is between creating the workspace and inviting the first teammate.\n\nWorkspace creation is still healthy, but the invite step is where users pause. That suggests the product is asking for collaboration before the user has enough confidence in the workspace.",
		yesCreateAVariantThatShows = "Yes. Create a variant that shows a short checklist after workspace creation:\n\n- Pick a template.\n- Add one project detail.\n- Invite a teammate when the workspace has context.\n\nMeasure first invite completion, 24-hour return rate, and whether teams create a second project.",
		compareThreeCohorts1UsersWho = "Compare three cohorts:\n\n1. Users who choose a template before inviting teammates.\n2. Users who start from a blank workspace.\n3. Users who skip invites and return within 24 hours.\n\nIf template users invite faster, the fix is probably better first-run guidance rather than a louder invite prompt.",
		theMainRiskIsReducingTeam = "The main risk is reducing team creation for accounts that already know who they want to invite.\n\nTo protect that path, keep the invite action visible in the header and only change the primary empty-state guidance. That gives confident teams a direct route without forcing uncertain users through the invite step too early.",
		scrollToBottom = "Scroll to bottom",
	} = $props();

	const script = $derived(
		createChat()
			.user(weReSeeingActivationDipAfter, {
				id: "command-activation",
			})
			.assistant(theSharpestDropIsBetweenCreating)
			.user(whatShouldICompareBeforeWe, {
				id: "command-compare",
			})
			.assistant(compareThreeCohorts1UsersWho)
			.user(canYouTurnThatIntoAn, {
				id: "command-experiment",
			})
			.assistant(yesCreateAVariantThatShows)
			.user(whatSTheRiskIfWe, {
				id: "command-risk",
			})
			.assistant(theMainRiskIsReducingTeam)
	);

	const messages = $derived(script.get());
	const userMessages = $derived(messages.filter((message) => message.role === "user"));
</script>

<MessageScroller.Provider defaultScrollPosition="end">
	<div class="relative flex flex-col gap-4">
		<Card.Root class="mx-auto h-140 w-full max-w-sm gap-0">
			<Card.Header class="gap-1 border-b">
				<Card.Title>{commandsText}</Card.Title>
				<Card.Description>{driveTheTranscriptFromOutside}</Card.Description>
				<Card.Action>
					<CommandsMenu {userMessages} {jumpLabel} {conversationsLabel} />
				</Card.Action>
			</Card.Header>
			<Card.Content class="flex-1 overflow-hidden p-0">
				<MessageScroller.Root>
					<MessageScroller.Viewport aria-label={messagesLabel}>
						<MessageScroller.Content class="p-(--card-spacing)">
							{#each messages as message (message.id)}
								{@const isUserMessage = message.role === "user"}
								{@const text = getMessageText(message)}
								{@const paragraphs = text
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
			</Card.Content>
		</Card.Root>
		<div class="mx-auto max-w-sm px-0.5 text-center text-xs text-balance text-muted-foreground">
			{useTheControlsToJumpTo}
		</div>
	</div>
</MessageScroller.Provider>
