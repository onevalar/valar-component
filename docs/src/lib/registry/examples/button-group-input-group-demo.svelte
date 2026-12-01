<script lang="ts">
	import AudioLines from "@lucide/svelte/icons/audio-lines";
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		composer = "Message composer",
		addContent = "Add message content",
		add = "Add",
		inputs = "Text and voice input",
		message = "Message",
		record = "Record and send audio...",
		send = "Send a message...",
		voice = "Voice mode",
		tooltip = "Voice Mode",
	} = $props();
	let voiceEnabled = $state(false);
</script>

<ButtonGroup.Root aria-label={composer} class="[--radius:9999rem]">
	<ButtonGroup.Root aria-label={addContent}>
		<Button aria-label={add} variant="outline" size="icon">
			<Plus />
		</Button>
	</ButtonGroup.Root>
	<ButtonGroup.Root aria-label={inputs}>
		<InputGroup.Root>
			<InputGroup.Input
				aria-label={message}
				placeholder={voiceEnabled ? record : send}
				disabled={voiceEnabled}
			/>
			<InputGroup.Addon align="inline-end">
				<Tooltip.Root>
					<Tooltip.Trigger>
						{#snippet child({ props })}
							<InputGroup.Button
								{...props}
								aria-label={voice}
								onclick={() => (voiceEnabled = !voiceEnabled)}
								size="icon-xs"
								data-active={voiceEnabled}
								class="data-[active=true]:bg-primary/10 data-[active=true]:text-primary"
								aria-pressed={voiceEnabled}
							>
								<AudioLines />
							</InputGroup.Button>
						{/snippet}
					</Tooltip.Trigger>
					<Tooltip.Content>{tooltip}</Tooltip.Content>
				</Tooltip.Root>
			</InputGroup.Addon>
		</InputGroup.Root>
	</ButtonGroup.Root>
</ButtonGroup.Root>
