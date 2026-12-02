<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Input">
	<Field.Field>
		<Label for="label-demo-username">{previewCopy("Username", "用户名")}</Label>
		<Input id="label-demo-username" placeholder={previewCopy("Username", "用户名")} />
	</Field.Field>
</Example>
