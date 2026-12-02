<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Textarea">
	<Field.Field>
		<Label for="label-demo-message">{previewCopy("Message", "消息")}</Label>
		<Textarea id="label-demo-message" placeholder={previewCopy("Message", "消息")} />
	</Field.Field>
</Example>
