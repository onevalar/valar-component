<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputOTP from "$lib/registry/ui/input-otp/index.js";

	const errorId = $props.id();
	let value = $state("000000");
</script>

<Field.Field class="w-fit">
	<InputOTP.Root
		aria-label="Verification code"
		aria-invalid="true"
		aria-describedby={errorId}
		maxlength={6}
		bind:value
	>
		{#snippet children({ cells })}
			<InputOTP.Group>
				{#each cells.slice(0, 2) as cell (cell)}
					<InputOTP.Slot aria-invalid {cell} />
				{/each}
			</InputOTP.Group>
			<InputOTP.Separator />
			<InputOTP.Group>
				{#each cells.slice(2, 4) as cell (cell)}
					<InputOTP.Slot aria-invalid {cell} />
				{/each}
			</InputOTP.Group>
			<InputOTP.Separator />
			<InputOTP.Group>
				{#each cells.slice(4, 6) as cell (cell)}
					<InputOTP.Slot aria-invalid {cell} />
				{/each}
			</InputOTP.Group>
		{/snippet}
	</InputOTP.Root>
	<Field.Error id={errorId}>This code has expired. Request a new one.</Field.Error>
</Field.Field>
