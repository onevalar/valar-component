<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		requiredField = "Required field",
		aValueIsRequiredBeforeSubmission = "A value is required before submission.",
	} = $props();

	const id = $props.id();
</script>

<Field.Field class="max-w-xs">
	<Field.Label for={id}>
		{requiredField} <span class="text-destructive" aria-hidden="true">*</span>
	</Field.Label>
	<Input {id} aria-describedby={`${id}-description`} required />
	<Field.Description id={`${id}-description`}>{aValueIsRequiredBeforeSubmission}</Field.Description>
</Field.Field>
