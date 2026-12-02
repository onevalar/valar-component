<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Description">
	<Field.Field>
		<Field.Label for="textarea-demo-message-2">{previewCopy("Message", "消息")}</Field.Label>
		<Textarea
			id="textarea-demo-message-2"
			placeholder={previewCopy("Type your message here.", "在此输入消息。")}
			rows={6}
		/>
		<Field.Description
			>{previewCopy(
				"Type your message and press enter to send.",
				"输入消息，按回车发送。"
			)}</Field.Description
		>
	</Field.Field>
</Example>
