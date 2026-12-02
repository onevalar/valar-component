<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import ImageIcon from "@lucide/svelte/icons/image";
	import PaperclipIcon from "@lucide/svelte/icons/paperclip";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import RotateCwIcon from "@lucide/svelte/icons/rotate-cw";
	import TelescopeIcon from "@lucide/svelte/icons/telescope";
	import { Chat } from "@ai-sdk/svelte";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as DropdownMenu from "$lib/registry/ui/dropdown-menu/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import MessageAnimated from "$lib/components/message-animated.svelte";
	import { createChat, getMessageText } from "$lib/ai-sdk.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Slider } from "$lib/registry/ui/slider/index.js";

	let {
		messagesLabel = "Messages",
		send = "Send",
		resetText = "Reset",
		addFiles = "Add files",
		resetContextExample = "Reset context example",
		previousContextPeek = "Previous context peek",
		keepingContextVisible = "Keeping Context Visible",
		webSearch = "Web Search",
		createImage = "Create Image",
		deepResearch = "Deep Research",
		addPhotosFiles = "Add Photos & Files",
		lastOneDoesThisWorkWith = "Last one — does this work with assistive tech?",
		newTurnsKeepPartOfThe = "New turns keep part of the previous reply in view.",
		noMessagesQueuedResetTheContext = "No messages queued. Reset the context.",
		adjustTheSliderAndSendObserve = "Adjust the slider and send. Observe the previous message peak",
		andIfTheyVeScrolledUp = "And if they've scrolled up to re-read an older answer? I don't want to yank them back down.",
		okayButWhenSomeoneSendsA = "Okay, but when someone sends a new message the view still feels jarring — like the whole conversation reloads from the top.",
		iMBuildingAChatFor = "I'm building a chat for our app and the scroll behavior is driving me nuts. Every time the AI streams a reply, the whole thread jumps around.",
		messagescrollercontentSetsRoleLogAndAria = '`MessageScrollerContent` sets `role="log"` and `aria-relevant="additions"` by default, so screen readers announce new messages as they stream in.\n\nThe scroll button is a real `<button>` with an sr-only label, and it\'s removed from the tab order when you\'re already at the bottom — no ghost focus stops.',
		messagescrolleritemFixesThatWithTurnAnchoring = "MessageScrollerItem fixes that with turn anchoring. Set `scrollAnchor` on the turn that should settle near the top instead of blindly snapping to the document bottom.\n\nIt also leaves a small peek of the previous exchange visible above the anchor, so context isn't lost. The reply starts in view without that disorienting jump you get from a plain overflow container.",
		thatSTheClassicStreamingScroll = "That's the classic streaming scroll problem. Wrap your message list in `MessageScroller` and turn on `autoScroll` — the viewport pins to the bottom as tokens arrive, so users always see the latest text land in place.\n\nThe important part: it only auto-scrolls while the reader is already at the bottom. The moment they scroll up to read something earlier, auto-scroll backs off and their position is preserved. You get smooth streaming without fighting the user's intent.",
		youWonTAutoScrollOnly = "You won't. Auto-scroll only runs when the viewport is already pinned to the bottom, so scrolling up is a deliberate opt-out — their place in the thread stays put even as new tokens keep arriving below.\n\nWhen there is content they haven't seen yet, `MessageScrollerButton` appears at the bottom of the viewport. One tap jumps them back to the newest message and re-engages auto-scroll. Same pattern as Slack or iMessage: quiet when you're caught up, helpful when you're not.",
		scrollToBottom = "Scroll to bottom",
	} = $props();

	const DEFAULT_PEEK = 64;

	const script = $derived(
		createChat()
			.user(iMBuildingAChatFor)
			.sleep(1000)
			.assistant(thatSTheClassicStreamingScroll)
			.user(okayButWhenSomeoneSendsA)
			.sleep(1000)
			.assistant(messagescrolleritemFixesThatWithTurnAnchoring)
			.user(andIfTheyVeScrolledUp)
			.sleep(1000)
			.assistant(youWonTAutoScrollOnly)
			.user(lastOneDoesThisWorkWith)
			.sleep(1000)
			.assistant(messagescrollercontentSetsRoleLogAndAria)
	);
	const initialMessages = $derived(script.get(2));
	const transport = $derived(script.transport({ delayMs: 35 }));
	const chat = $derived(new Chat({ messages: initialMessages, transport }));
	const nextMessage = $derived(script.next(chat.messages));
	const isBusy = $derived(chat.status === "submitted" || chat.status === "streaming");

	let demoKey = $state(0);
	let peek = $state(DEFAULT_PEEK);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!nextMessage || isBusy) {
			return;
		}
		void chat.sendMessage(nextMessage);
	}

	function reset() {
		chat.messages = initialMessages;
		peek = DEFAULT_PEEK;
		demoKey += 1;
	}
</script>

{#key demoKey}
	<MessageScroller.Provider scrollMargin={24} scrollPreviousItemPeek={peek}>
		<div class="relative flex flex-col gap-4">
			<Card.Root class="mx-auto h-140 w-full max-w-sm gap-0">
				<Card.Header class="gap-1 border-b">
					<Card.Title>{keepingContextVisible}</Card.Title>
					<Card.Description>{newTurnsKeepPartOfThe}</Card.Description>
					<Card.Action>
						<Tooltip.Root>
							<Tooltip.Trigger>
								{#snippet child({ props })}
									<Button
										{...props}
										variant="outline"
										size="icon"
										aria-label={resetContextExample}
										disabled={isBusy}
										onclick={reset}
									>
										<RotateCwIcon />
									</Button>
								{/snippet}
							</Tooltip.Trigger>
							<Tooltip.Content>
								<p>{resetText}</p>
							</Tooltip.Content>
						</Tooltip.Root>
					</Card.Action>
				</Card.Header>
				<Card.Content class="flex-1 overflow-hidden p-0">
					<MessageScroller.Root>
						<MessageScroller.Viewport aria-label={messagesLabel}>
							<MessageScroller.Content aria-busy={isBusy} class="p-(--card-spacing)">
								{#each chat.messages as message (message.id)}
									<MessageAnimated {message} scrollAnchor={message.role === "user"} />
								{/each}
							</MessageScroller.Content>
						</MessageScroller.Viewport>
						<MessageScroller.Button label={scrollToBottom} />
					</MessageScroller.Root>
				</Card.Content>
				<Card.Footer class="flex-col gap-2">
					<form onsubmit={handleSubmit} class="w-full">
						<InputGroup.Root>
							<div class="h-14 w-full px-3 py-2.5">
								<span
									class="line-clamp-2 opacity-60 data-[status=ready]:opacity-100"
									data-status={chat.status}
								>
									{#if nextMessage}
										{getMessageText(nextMessage)}
									{:else}
										<span class="text-muted-foreground">
											{noMessagesQueuedResetTheContext}
										</span>
									{/if}
								</span>
							</div>
							<InputGroup.Addon align="block-end" class="pt-1">
								<DropdownMenu.Root>
									<DropdownMenu.Trigger>
										{#snippet child({ props })}
											<InputGroup.Button
												{...props}
												aria-label={addFiles}
												type="button"
												size="icon-sm"
												variant="outline"
											>
												<PlusIcon />
											</InputGroup.Button>
										{/snippet}
									</DropdownMenu.Trigger>
									<DropdownMenu.Content align="start" side="top" class="w-44">
										<DropdownMenu.Item>
											<PaperclipIcon />
											{addPhotosFiles}
										</DropdownMenu.Item>
										<DropdownMenu.Separator />
										<DropdownMenu.Item>
											<ImageIcon />
											{createImage}
										</DropdownMenu.Item>
										<DropdownMenu.Item>
											<TelescopeIcon />
											{deepResearch}
										</DropdownMenu.Item>
										<DropdownMenu.Item>
											<GlobeIcon />
											{webSearch}
										</DropdownMenu.Item>
									</DropdownMenu.Content>
								</DropdownMenu.Root>
								<div class="flex w-28 items-center gap-2">
									<span class="text-xs text-muted-foreground tabular-nums">{peek}px</span>
									<Slider
										type="single"
										aria-label={previousContextPeek}
										bind:value={peek}
										min={64}
										max={128}
										step={1}
										disabled={isBusy}
									/>
								</div>
								<InputGroup.Button
									aria-label={send}
									type="submit"
									variant="default"
									size="icon-sm"
									disabled={!nextMessage || isBusy}
									class="ml-auto"
								>
									<ArrowUpIcon />
								</InputGroup.Button>
							</InputGroup.Addon>
						</InputGroup.Root>
					</form>
				</Card.Footer>
			</Card.Root>
			<div class="px-0.5 text-center text-xs text-muted-foreground">
				{adjustTheSliderAndSendObserve}
			</div>
		</div>
	</MessageScroller.Provider>
{/key}
