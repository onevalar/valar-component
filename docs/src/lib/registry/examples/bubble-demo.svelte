<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";

	const defaultCopy = {
		heyThereWhatSUp: "Hey there! what's up?",
		heyWantToSeeChatBubbles: "Hey! Want to see chat bubbles?",
		iCanGroupMessagesSwitchSides:
			"I can group messages, switch sides, and keep the whole thread easy to scan.",
		reactionThumbsUp: "Reaction: thumbs up",
		sureHitMeWithYourBest: "Sure. Hit me with your best demo.",
		yesYouAreReadingADemo:
			"Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.",
		reactionsThumbsUpFireEyesAnd: "Reactions: thumbs up, fire, eyes, and 2 more",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Bubble.Root align="end">
		<Bubble.Content>{copy.heyThereWhatSUp}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Group>
		<Bubble.Root variant="muted">
			<Bubble.Content>{copy.heyWantToSeeChatBubbles}</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root variant="muted">
			<Bubble.Content>
				{copy.iCanGroupMessagesSwitchSides}
			</Bubble.Content>
			<Bubble.Reactions role="img" aria-label={copy.reactionThumbsUp}>
				<span>👍</span>
			</Bubble.Reactions>
		</Bubble.Root>
	</Bubble.Group>
	<Bubble.Root align="end">
		<Bubble.Content>{copy.sureHitMeWithYourBest}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="muted">
		<Bubble.Content>
			{copy.yesYouAreReadingADemo}
		</Bubble.Content>
		<Bubble.Reactions role="img" aria-label={copy.reactionsThumbsUpFireEyesAnd}>
			<span>👍</span>
			<span>🔥</span>
			<span>👀</span>
			<span>+2</span>
		</Bubble.Reactions>
	</Bubble.Root>
</div>
