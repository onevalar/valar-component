<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<Field.Field orientation="horizontal">
		<Switch id="switch-basic" />
		<Field.Label for="switch-basic">{previewCopy("Airplane Mode", "飞行模式")}</Field.Label>
	</Field.Field>
</Example>
