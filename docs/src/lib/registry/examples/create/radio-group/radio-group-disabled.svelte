<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled">
	<RadioGroup.Root value="option2" disabled>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="option1" id="disabled-1" />
			<Field.Label for="disabled-1" class="font-normal"
				>{previewCopy("Option 1", "选项 1")}</Field.Label
			>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="option2" id="disabled-2" />
			<Field.Label for="disabled-2" class="font-normal"
				>{previewCopy("Option 2", "选项 2")}</Field.Label
			>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="option3" id="disabled-3" />
			<Field.Label for="disabled-3" class="font-normal"
				>{previewCopy("Option 3", "选项 3")}</Field.Label
			>
		</Field.Field>
	</RadioGroup.Root>
</Example>
