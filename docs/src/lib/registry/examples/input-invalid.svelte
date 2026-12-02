<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let { workEmail = "Work email", enterAValidEmailAddress = "Enter a valid email address." } =
		$props();

	const id = $props.id();
	let email = $state("jordan@");
	let invalid = $state(true);
</script>

<Field.Field data-invalid={invalid || undefined} class="max-w-xs">
	<Field.Label for={id}>{workEmail}</Field.Label>
	<Input
		{id}
		type="email"
		autocomplete="email"
		required
		bind:value={email}
		aria-invalid={invalid || undefined}
		aria-describedby={invalid ? `${id}-error` : undefined}
		oninput={({ currentTarget }) => (invalid = !currentTarget.validity.valid)}
	/>
	{#if invalid}
		<Field.Error id={`${id}-error`}>{enterAValidEmailAddress}</Field.Error>
	{/if}
</Field.Field>
