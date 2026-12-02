<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import { Label } from "$lib/registry/ui/label/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<Field.Field data-disabled={true}>
		<Label for="label-demo-disabled">{previewCopy("Disabled", "已禁用")}</Label>
		<Input id="label-demo-disabled" placeholder={previewCopy("Disabled", "已禁用")} disabled />
	</Field.Field>
</Example>
