<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import RefreshCcwIcon from "@lucide/svelte/icons/refresh-ccw";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		userPrompt = "Summarize the open design tokens mismatch.",
		assistantReply = "Found 3 components still using legacy border widths. Updated all three to 0.5 px workspace tokens.",
		statusText = "Completed in 1.2s",
		copyLabel = "Copy",
		retryLabel = "Retry",
	} = $props();
</script>

<div class="mx-auto flex w-full max-w-sm flex-col gap-4 py-2">
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root align="end">
				<Bubble.Content>{userPrompt}</Bubble.Content>
			</Bubble.Root>
		</Message.Content>
	</Message.Root>
	<Message.Root>
		<Message.Content class="gap-2">
			<Bubble.Root variant="ghost">
				<Bubble.Content>{assistantReply}</Bubble.Content>
			</Bubble.Root>
			<Message.Footer class="flex items-center gap-1 px-0">
				<Button
					variant="ghost"
					size="icon-xs"
					class="size-6 rounded-full text-muted-foreground hover:text-foreground [&_svg]:size-3.5"
					aria-label={copyLabel}
				>
					<CopyIcon />
				</Button>
				<Button
					variant="ghost"
					size="icon-xs"
					class="size-6 rounded-full text-muted-foreground hover:text-foreground [&_svg]:size-3.5"
					aria-label={retryLabel}
				>
					<RefreshCcwIcon />
				</Button>
			</Message.Footer>
		</Message.Content>
	</Message.Root>
	<Marker.Root role="status">
		<Marker.Content class="text-xs">{statusText}</Marker.Content>
	</Marker.Root>
</div>
