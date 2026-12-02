<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as MessageScroller from "$lib/registry/ui/message-scroller/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import OpeningPositionScroller from "$lib/components/message-scroller/opening-position-scroller.svelte";

	let {
		openingPosition = "Opening Position",
		messagesLabel = "Messages",
		firstMessage = "This is the first message the user sent in the conversation.",
		activationSummary = "Workspace creation rose 8%, but first invite completion only rose 2%.",
		lastMessage = "This is the last message the user sent in the conversation.",
		followUp = "Start with the invite step. Teams are creating workspaces but waiting to add collaborators.\n\nRecommended follow-up:\n\n1. Compare invite drop-off by account size.\n2. Check whether users who skip invites still return within 24 hours.\n3. Review the empty-state copy on the first project screen.\n4. Segment activation by template, since template users may not need invites right away.\n\nIf that pattern holds, the next experiment should make collaboration useful earlier instead of prompting for invites harder.",
		scrollToBottom = "Scroll to bottom",
		chooseWhereASavedTranscriptOpens = "Choose where a saved transcript opens.",
		toggleTheDefaultScrollPositionToSeeWhere = "Toggle the defaultScrollPosition to see where the transcript starts when you open the thread",
		startLabel = "start",
		endLabel = "end",
		lastAnchorLabel = "last-anchor",
	} = $props();

	const positions = $derived([
		{ value: "start", label: startLabel },
		{ value: "end", label: endLabel },
		{ value: "last-anchor", label: lastAnchorLabel },
	] satisfies Array<{
		value: "start" | "end" | "last-anchor";
		label: string;
	}>);

	let position = $state<"start" | "end" | "last-anchor">("last-anchor");
	let positionKey = $state(0);

	function handlePositionChange(value: string) {
		if (value === "start" || value === "end" || value === "last-anchor") {
			position = value;
			positionKey += 1;
		}
	}
</script>

<div class="relative flex flex-col gap-4">
	<Card.Root class="mx-auto h-140 w-full max-w-sm gap-0">
		<Card.Header class="gap-1 border-b">
			<Card.Title>{openingPosition}</Card.Title>
			<Card.Description>{chooseWhereASavedTranscriptOpens}</Card.Description>
		</Card.Header>
		<Card.Content class="flex-1 overflow-hidden p-0">
			<MessageScroller.Provider>
				<OpeningPositionScroller
					{position}
					{positionKey}
					{firstMessage}
					{messagesLabel}
					{activationSummary}
					{lastMessage}
					{followUp}
					{scrollToBottom}
				/>
			</MessageScroller.Provider>
		</Card.Content>
		<Card.Footer class="flex items-center justify-center border-t">
			<Tabs.Root value={position} onValueChange={handlePositionChange} class="w-full">
				<Tabs.List class="w-full">
					{#each positions as option (option.value)}
						<Tabs.Trigger value={option.value}>{option.label}</Tabs.Trigger>
					{/each}
				</Tabs.List>
			</Tabs.Root>
		</Card.Footer>
	</Card.Root>
	<div class="mx-auto max-w-sm px-0.5 text-center text-xs text-muted-foreground">
		{toggleTheDefaultScrollPositionToSeeWhere}
	</div>
</div>
