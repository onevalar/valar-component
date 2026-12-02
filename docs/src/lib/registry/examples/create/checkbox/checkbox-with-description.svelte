<script lang="ts">
	import * as Checkbox from "$lib/registry/ui/checkbox/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Description">
	<Field.Field orientation="horizontal">
		<Checkbox.Root id="terms-2" checked />
		<Field.Content>
			<Field.Label for="terms-2"
				>{previewCopy("Accept terms and conditions", "接受条款与条件")}</Field.Label
			>
			<Field.Description>
				{previewCopy(
					"By clicking this checkbox, you agree to the terms and conditions.",
					"勾选此项表示你同意条款与条件。"
				)}
			</Field.Description>
		</Field.Content>
	</Field.Field>
</Example>
