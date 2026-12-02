<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Collapsible from "$lib/registry/ui/collapsible/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		review:
			"The accessibility review found two focus states that were visually too subtle in dark mode.\n\nI checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.\n\nThe dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.\n\nI also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.",
		howCanIHelpYouToday: "How can I help you today?",
		showLess: "Show less",
		showMore: "Show more",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	const text = $derived(copy.review);

	const previewLength = 180;
	const isLong = $derived(text.length > previewLength);
	const preview = $derived(`${text.slice(0, previewLength)}...`);

	let open = $state(false);
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Bubble.Root variant="muted">
		<Bubble.Content>{copy.howCanIHelpYouToday}</Bubble.Content>
	</Bubble.Root>

	<Bubble.Root variant="muted" align="end">
		<Bubble.Content class="whitespace-pre-line">
			<Collapsible.Root bind:open>
				<div>{open || !isLong ? text : preview}</div>
				{#if isLong}
					<Collapsible.Trigger>
						{#snippet child({ props })}
							<Button variant="link" class="gap-1 p-0 text-muted-foreground" {...props}>
								{open ? copy.showLess : copy.showMore}
								<ChevronDownIcon data-icon="inline-end" class="group-data-open/button:rotate-180" />
							</Button>
						{/snippet}
					</Collapsible.Trigger>
				{/if}
			</Collapsible.Root>
		</Bubble.Content>
	</Bubble.Root>
</div>
