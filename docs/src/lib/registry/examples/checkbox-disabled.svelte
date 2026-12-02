<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";

	const defaultCopy = {
		enableNotifications: "Enable notifications",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();
</script>

<Field.Group class="mx-auto w-56">
	<Field.Field orientation="horizontal" data-disabled>
		<Checkbox id="toggle-checkbox-disabled" name="toggle-checkbox-disabled" disabled />
		<Field.Label for="toggle-checkbox-disabled">{copy.enableNotifications}</Field.Label>
	</Field.Field>
</Field.Group>
