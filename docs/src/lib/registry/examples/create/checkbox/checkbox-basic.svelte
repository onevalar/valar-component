<script lang="ts">
	import * as Checkbox from "$lib/registry/ui/checkbox/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<Field.Field orientation="horizontal">
		<Checkbox.Root id="terms" />
		<Field.Label for="terms"
			>{previewCopy("Accept terms and conditions", "接受条款与条件")}</Field.Label
		>
	</Field.Field>
</Example>
