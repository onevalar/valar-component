<script lang="ts">
	import CheckIcon from "@lucide/svelte/icons/check";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		didYouRemoveTheStaleRoute: "Did you remove the stale route?",
		yesRemovedItFromTheRegistry: "Yes, removed it from the registry.",
		readOnJan52026At: "Read on Jan 5, 2026 at 4:32 PM",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-4 py-12">
	<Bubble.Root variant="secondary">
		<Bubble.Content>{copy.didYouRemoveTheStaleRoute}</Bubble.Content>
	</Bubble.Root>
	<Bubble.Root align="end">
		<Bubble.Content>{copy.yesRemovedItFromTheRegistry}</Bubble.Content>
		<Bubble.Reactions class="p-0">
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<Button variant="ghost" size="icon-xs" {...props}>
							<CheckIcon />
						</Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>{copy.readOnJan52026At}</Tooltip.Content>
			</Tooltip.Root>
		</Bubble.Reactions>
	</Bubble.Root>
</div>
