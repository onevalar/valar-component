<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let { message = "Message", typeYourMessageHere = "Type your message here." } = $props();

	const id = $props.id();
</script>

<Field.Field class="max-w-md">
	<Field.Label for={id}>{message}</Field.Label>
	<Textarea {id} placeholder={typeYourMessageHere} />
</Field.Field>
