<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import Markdown from "$lib/components/markdown/markdown.svelte";

	const defaultCopy = {
		thisIsTheDefaultPrimaryBubble: "Default neutral bubble for workspace prompts.",
		thisIsTheSecondaryVariant: "This is the secondary variant.",
		thisOneIsMutedItUses: "This one is muted. It uses a lower emphasis color for the chat bubble.",
		reactionThumbsUp: "Reaction: thumbs up",
		thisOneIsTintedTheTint:
			"This one is tinted. The tint is a softer color derived from the primary color.",
		weCanAlsoUseAnOutlined: "We can also use an outlined variant.",
		orADestructiveVariantWithA: "Or a destructive variant with a reaction.",
		reactionFire: "Reaction: fire",
		ghost: `Ghost bubbles work for assistant text, **markdown**, and other content that should not be framed.

This is perfect for assistant messages that should not have a frame and can take the full width of the container. You can also render \`code\` in it.

Ghost bubbles are full width and can take the full width of the container.
`,
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-12 py-12">
	<Bubble.Root>
		<Bubble.Content>{copy.thisIsTheDefaultPrimaryBubble}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="secondary" align="end">
		<Bubble.Content>{copy.thisIsTheSecondaryVariant}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="muted">
		<Bubble.Content>
			{copy.thisOneIsMutedItUses}
		</Bubble.Content>
		<Bubble.Reactions role="img" aria-label={copy.reactionThumbsUp}>
			<span>👍</span>
		</Bubble.Reactions>
	</Bubble.Root>
	<Bubble.Root variant="tinted" align="end">
		<Bubble.Content>
			{copy.thisOneIsTintedTheTint}
		</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="outline">
		<Bubble.Content>{copy.weCanAlsoUseAnOutlined}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="destructive" align="end">
		<Bubble.Content>{copy.orADestructiveVariantWithA}</Bubble.Content>
		<Bubble.Reactions role="img" aria-label={copy.reactionFire}>
			<span>🔥</span>
		</Bubble.Reactions>
	</Bubble.Root>
	<Bubble.Root variant="ghost">
		<Bubble.Content>
			<Markdown content={copy.ghost} />
		</Bubble.Content>
	</Bubble.Root>
</div>
