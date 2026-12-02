<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";

	let {
		managedEmail = "Managed email",
		yourWorkspaceManagesThisEmailAddress = "Your workspace manages this email address.",
	} = $props();

	const id = $props.id();
</script>

<Field.Field data-disabled class="max-w-xs">
	<Field.Label for={id}>{managedEmail}</Field.Label>
	<Input
		{id}
		type="email"
		value="jordan@example.com"
		aria-describedby={`${id}-description`}
		disabled
	/>
	<Field.Description id={`${id}-description`}
		>{yourWorkspaceManagesThisEmailAddress}</Field.Description
	>
</Field.Field>
