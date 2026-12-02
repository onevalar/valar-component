<script lang="ts">
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Label from "$lib/registry/ui/label/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";

	let {
		help = "Help",
		email = "Email",
		weLlUseThisToSend = "We'll use this to send you notifications",
	} = $props();
</script>

<div class="grid w-full max-w-sm gap-4">
	<InputGroup.Root>
		<InputGroup.Input id="email" placeholder="Valar" />
		<InputGroup.Addon>
			<Label.Root for="email">@</Label.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input id="email-2" placeholder="hello@example.com" />
		<InputGroup.Addon align="block-start">
			<Label.Root for="email-2" class="text-foreground">{email}</Label.Root>
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button
							{...props}
							variant="ghost"
							aria-label={help}
							class="ms-auto"
							size="icon-xs"
						>
							<InfoIcon />
						</InputGroup.Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>{weLlUseThisToSend}</p>
				</Tooltip.Content>
			</Tooltip.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
