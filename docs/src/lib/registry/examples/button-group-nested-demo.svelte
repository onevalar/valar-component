<script lang="ts">
	import AudioLinesIcon from "@lucide/svelte/icons/audio-lines";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	let {
		controls = "Chat controls",
		addContent = "Add chat content",
		add = "Add",
		compose = "Compose chat message",
		message = "Message",
		placeholder = "Send a message...",
		voice = "Voice Mode",
	} = $props();
</script>

<ButtonGroup.Root aria-label={controls}>
	<ButtonGroup.Root aria-label={addContent}>
		<Button aria-label={add} variant="outline" size="icon">
			<PlusIcon />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={compose}>
		<InputGroup.Root>
			<InputGroup.Input aria-label={message} {placeholder} />
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<InputGroup.Addon {...props} align="inline-end" aria-label={voice}>
							<AudioLinesIcon />
						</InputGroup.Addon>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>{voice}</Tooltip.Content>
			</Tooltip.Root>
		</InputGroup.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
