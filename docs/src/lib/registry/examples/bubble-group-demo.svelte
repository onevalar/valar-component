<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";

	const defaultCopy = {
		canYouTellMeWhatS: "Can you tell me what's the issue?",
		youTellMe: "You tell me!",
		itWorkedYesterdayYouBrokeIt: "It worked yesterday. You broke it!",
		findTheBugAndFixIt: "Find the bug and fix it.",
		reactionsEyes: "Reactions: eyes",
		wantMeToDiffYesterdayS:
			"Want me to diff yesterday's you against today's you? It's a bit embarrassing.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Bubble.Root variant="muted">
		<Bubble.Content>{copy.canYouTellMeWhatS}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Group>
		<Bubble.Root align="end">
			<Bubble.Content>{copy.youTellMe}</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root align="end">
			<Bubble.Content>{copy.itWorkedYesterdayYouBrokeIt}</Bubble.Content>
		</Bubble.Root>
		<Bubble.Root align="end">
			<Bubble.Content>{copy.findTheBugAndFixIt}</Bubble.Content>
			<Bubble.Reactions aria-label={copy.reactionsEyes} align="start">
				<span>👀</span>
			</Bubble.Reactions>
		</Bubble.Root>
	</Bubble.Group>
	<Bubble.Root variant="muted">
		<Bubble.Content>
			{copy.wantMeToDiffYesterdayS}
		</Bubble.Content>
	</Bubble.Root>
</div>
