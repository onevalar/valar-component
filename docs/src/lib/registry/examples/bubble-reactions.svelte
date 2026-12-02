<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		iDonTNeedTestsI: "I don't need tests, I know my code works.",
		reactionsThumbsUpSurprised: "Reactions: thumbs up, surprised",
		boldFineILlAddSome: "Bold. Fine I'll add some tests. I'll let you know when they're done.",
		reactionsEyesRocketAnd2More: "Reactions: eyes, rocket, and 2 more",
		testsPassedOnTheFirstTry: "Tests passed on the first try. All 142 of them. Looking good!",
		reactionsPartyPopperClappingHands: "Reactions: party popper, clapping hands",
		areYouSureICanRun: "Are you sure I can run this command?",
		youClickedYesRunningCommand: "You clicked yes, running command...",
		yesRunIt: "Yes, run it",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-12 py-12">
	<Bubble.Root variant="muted" align="end">
		<Bubble.Content>{copy.iDonTNeedTestsI}</Bubble.Content>
		<Bubble.Reactions align="start" role="img" aria-label={copy.reactionsThumbsUpSurprised}>
			<span>👍</span>
			<span>😮</span>
		</Bubble.Reactions>
	</Bubble.Root>
	<Bubble.Root variant="muted">
		<Bubble.Content>
			{copy.boldFineILlAddSome}
		</Bubble.Content>
		<Bubble.Reactions role="img" aria-label={copy.reactionsEyesRocketAnd2More}>
			<span>👀</span>
			<span>🚀</span>
			<span>+2</span>
		</Bubble.Reactions>
	</Bubble.Root>
	<Bubble.Root variant="default" align="end">
		<Bubble.Content>{copy.testsPassedOnTheFirstTry}</Bubble.Content>
		<Bubble.Reactions
			side="top"
			align="start"
			role="img"
			aria-label={copy.reactionsPartyPopperClappingHands}
		>
			<span>🎉</span>
			<span>👏</span>
		</Bubble.Reactions>
	</Bubble.Root>
	<Bubble.Root variant="destructive">
		<Bubble.Content>{copy.areYouSureICanRun}</Bubble.Content>
		<Bubble.Reactions>
			<Button
				variant="ghost"
				size="xs"
				onclick={() => toast.success(copy.youClickedYesRunningCommand)}
			>
				{copy.yesRunIt}
			</Button>
		</Bubble.Reactions>
	</Bubble.Root>
</div>
