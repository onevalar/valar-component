<script lang="ts">
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";

	let {
		oneTimePassword = "One-time password",
		youEntered0 = "You entered: {0}",
		enterYourOneTimePassword = "Enter your one-time password.",
	} = $props();

	let value = $state("");
</script>

<div class="space-y-2">
	<InputOTP.Root aria-label={oneTimePassword} maxlength={6} bind:value>
		{#snippet children({ cells })}
			<InputOTP.Group>
				{#each cells.slice(0, 6) as cell (cell)}
					<InputOTP.Slot {cell} />
				{/each}
			</InputOTP.Group>
		{/snippet}
	</InputOTP.Root>
	<div class="text-center text-sm">
		{value === "" ? enterYourOneTimePassword : youEntered0.replace("{0}", () => String(value))}
	</div>
</div>
