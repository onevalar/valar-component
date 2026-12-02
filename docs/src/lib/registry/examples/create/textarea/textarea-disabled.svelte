<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<Field.Field>
		<Field.Label for="textarea-demo-disabled">{previewCopy("Message", "消息")}</Field.Label>
		<Textarea
			id="textarea-demo-disabled"
			placeholder={previewCopy("Type your message here.", "在此输入消息。")}
			disabled
		/>
	</Field.Field>
</Example>
