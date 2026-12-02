<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let {
		message = "Message",
		enterYourMessageBelow = "Enter your message below.",
		typeYourMessageHere = "Type your message here.",
	} = $props();

	const id = $props.id();
</script>

<Field.Field>
	<Field.Content>
		<Field.Label for={id}>{message}</Field.Label>
		<Field.Description id={`${id}-hint`}>{enterYourMessageBelow}</Field.Description>
	</Field.Content>
	<Textarea {id} aria-describedby={`${id}-hint`} placeholder={typeYourMessageHere} />
</Field.Field>
