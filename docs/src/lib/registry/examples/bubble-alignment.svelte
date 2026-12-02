<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";

	const defaultCopy = {
		thisBubbleIsAlignedToThe: "This bubble is aligned to the start. This is the default alignment.",
		thisBubbleIsAlignedToThe2: "This bubble is aligned to the end. Use this for user messages.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Bubble.Root variant="muted">
		<Bubble.Content>
			{copy.thisBubbleIsAlignedToThe}
		</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root align="end">
		<Bubble.Content>{copy.thisBubbleIsAlignedToThe2}</Bubble.Content>
	</Bubble.Root>
</div>
