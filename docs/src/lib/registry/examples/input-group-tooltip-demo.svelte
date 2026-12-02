<script lang="ts">
	import HelpCircleIcon from "@lucide/svelte/icons/help-circle";
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";

	let {
		infoText = "Info",
		helpText = "Help",
		enterAPIKey = "Enter API key",
		enterPassword = "Enter password",
		yourEmailAddress = "Your email address",
		clickForHelpWithAPIKeys = "Click for help with API keys",
		passwordMustBeAtLeast8 = "Password must be at least 8 characters",
		weLlUseThisToSend = "We'll use this to send you notifications",
	} = $props();
</script>

<div class="grid w-full max-w-sm gap-4">
	<InputGroup.Root>
		<InputGroup.Input placeholder={enterPassword} type="password" />
		<InputGroup.Addon align="inline-end">
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} variant="ghost" aria-label={infoText} size="icon-xs">
							<InfoIcon />
						</InputGroup.Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>{passwordMustBeAtLeast8}</p>
				</Tooltip.Content>
			</Tooltip.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input placeholder={yourEmailAddress} />
		<InputGroup.Addon align="inline-end">
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<InputGroup.Button {...props} variant="ghost" aria-label={helpText} size="icon-xs">
							<HelpCircleIcon />
						</InputGroup.Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content>
					<p>{weLlUseThisToSend}</p>
				</Tooltip.Content>
			</Tooltip.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input placeholder={enterAPIKey} />
		<Tooltip.Root>
			<Tooltip.Trigger>
				{#snippet child({ props })}
					<InputGroup.Addon>
						<InputGroup.Button {...props} variant="ghost" aria-label={helpText} size="icon-xs">
							<HelpCircleIcon />
						</InputGroup.Button>
					</InputGroup.Addon>
				{/snippet}
			</Tooltip.Trigger>
			<Tooltip.Content side="left">
				<p>{clickForHelpWithAPIKeys}</p>
			</Tooltip.Content>
		</Tooltip.Root>
	</InputGroup.Root>
</div>
