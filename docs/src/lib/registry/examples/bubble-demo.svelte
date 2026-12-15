<script lang="ts">
	import * as Bubble from "$lib/registry/ui/bubble/index.js";

	const defaultCopy = {
		promptOne: "Audit the settings page spacing and contrast.",
		replyOne:
			"Checked 6 preference rows. Two secondary labels fall below 4.5:1 in dark mode.",
		promptTwo: "Switch both to the secondary text token.",
		replyTwo: "Updated both rows and verified focus borders in light and dark themes.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-3.5 py-2">
	<Bubble.Root align="end">
		<Bubble.Content>{copy.promptOne}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="ghost">
		<Bubble.Content>{copy.replyOne}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root align="end">
		<Bubble.Content>{copy.promptTwo}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root variant="outline">
		<Bubble.Content>{copy.replyTwo}</Bubble.Content>
	</Bubble.Root>
</div>
