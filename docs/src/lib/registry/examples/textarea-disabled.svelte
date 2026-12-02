<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";

	let { message = "Message", editingIsDisabledForThis = "Editing is disabled for this field." } =
		$props();

	const id = $props.id();
</script>

<Field.Field data-disabled>
	<Field.Label for={id}>{message}</Field.Label>
	<Textarea {id} disabled value={editingIsDisabledForThis} />
</Field.Field>
