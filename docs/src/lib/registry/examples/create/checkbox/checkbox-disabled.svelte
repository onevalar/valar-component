<script lang="ts">
	import * as Checkbox from "$lib/registry/ui/checkbox/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<Field.Field orientation="horizontal">
		<Checkbox.Root id="toggle" disabled />
		<Field.Label for="toggle">{previewCopy("Enable notifications", "启用通知")}</Field.Label>
	</Field.Field>
</Example>
