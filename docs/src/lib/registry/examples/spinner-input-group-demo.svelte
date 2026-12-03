<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		sendAMessage = "Send a message...",
		validating = "Validating...",
		send = "Send",
		loadingLabel = "Loading",
	} = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-4">
	<InputGroup.Root>
		<InputGroup.Input placeholder={sendAMessage} disabled />
		<InputGroup.Addon align="inline-end">
			<Spinner aria-label={loadingLabel} />
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Textarea placeholder={sendAMessage} disabled />
		<InputGroup.Addon align="block-end">
			<Spinner aria-label={loadingLabel} />
			{validating}
			<InputGroup.Button class="ms-auto" variant="default" size="icon-xs">
				<ArrowUpIcon />
				<span class="sr-only">{send}</span>
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
