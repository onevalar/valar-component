<script lang="ts">
	import { REGEXP_ONLY_DIGITS } from "bits-ui";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";

	let { digitsOnly = "Digits Only" } = $props();

	const codeId = $props.id();
</script>

<Field.Field class="w-fit">
	<Field.Label for={codeId}>{digitsOnly}</Field.Label>
	<InputOTP.Root inputId={codeId} maxlength={6} pattern={REGEXP_ONLY_DIGITS}>
		{#snippet children({ cells })}
			<InputOTP.Group>
				{#each cells as cell (cell)}
					<InputOTP.Slot {cell} />
				{/each}
			</InputOTP.Group>
		{/snippet}
	</InputOTP.Root>
</Field.Field>
