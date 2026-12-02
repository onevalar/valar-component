<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<RadioGroup.Root value="comfortable">
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="default" id="r1" />
			<Field.Label for="r1" class="font-normal">{previewCopy("Default", "默认")}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="comfortable" id="r2" />
			<Field.Label for="r2" class="font-normal">{previewCopy("Comfortable", "宽松")}</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="compact" id="r3" />
			<Field.Label for="r3" class="font-normal">{previewCopy("Compact", "紧凑")}</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Example>
