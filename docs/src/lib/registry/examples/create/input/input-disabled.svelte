<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<Field.Field>
		<Field.Label for="input-demo-disabled">{previewCopy("Email", "邮箱")}</Field.Label>
		<Input.Root
			id="input-demo-disabled"
			type="email"
			placeholder={previewCopy("Email", "邮箱")}
			disabled
		/>
	</Field.Field>
</Example>
