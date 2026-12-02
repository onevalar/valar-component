<script lang="ts">
	import CopyIcon from "@lucide/svelte/icons/copy";
	import RefreshCcwIcon from "@lucide/svelte/icons/refresh-ccw";
	import ThumbsDownIcon from "@lucide/svelte/icons/thumbs-down";
	import ThumbsUpIcon from "@lucide/svelte/icons/thumbs-up";
	import * as Bubble from "$lib/registry/ui/bubble/index.js";
	import * as Message from "$lib/registry/ui/message/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		copyText = "Copy",
		like = "Like",
		retry = "Retry",
		dislike = "Dislike",
		failedToSend = "Failed to send",
		okayDropMeALinkTaking = "Okay drop me a link. Taking a look...",
		theInstallFailureIsComingFrom = "The install failure is coming from the workspace package.",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Message.Root>
		<Message.Content>
			<Bubble.Root variant="muted">
				<Bubble.Content>{theInstallFailureIsComingFrom}</Bubble.Content>
			</Bubble.Root>
			<Message.Footer>
				<Button variant="ghost" size="icon" aria-label={copyText} title={copyText}>
					<CopyIcon />
				</Button>
				<Button variant="ghost" size="icon" aria-label={like} title={like}>
					<ThumbsUpIcon />
				</Button>
				<Button variant="ghost" size="icon" aria-label={dislike} title={dislike}>
					<ThumbsDownIcon />
				</Button>
			</Message.Footer>
		</Message.Content>
	</Message.Root>
	<Message.Root align="end">
		<Message.Content>
			<Bubble.Root>
				<Bubble.Content>{okayDropMeALinkTaking}</Bubble.Content>
			</Bubble.Root>
			<Message.Footer class="gap-2">
				<span class="font-normal text-destructive">{failedToSend}</span>
				<Button variant="ghost" size="icon-xs" title={retry} aria-label={retry}>
					<RefreshCcwIcon />
				</Button>
			</Message.Footer>
		</Message.Content>
	</Message.Root>
</div>
