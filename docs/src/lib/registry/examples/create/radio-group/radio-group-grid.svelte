<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Grid Layout">
	<RadioGroup.Root value="medium" class="grid grid-cols-2 gap-2">
		<Field.Label for="size-small">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="small" id="size-small" />
				<div class="font-medium">{previewCopy("Small", "小号")}</div>
			</Field.Field>
		</Field.Label>
		<Field.Label for="size-medium">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="medium" id="size-medium" />
				<div class="font-medium">{previewCopy("Medium", "中")}</div>
			</Field.Field>
		</Field.Label>
		<Field.Label for="size-large">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="large" id="size-large" />
				<div class="font-medium">{previewCopy("Large", "大号")}</div>
			</Field.Field>
		</Field.Label>
		<Field.Label for="size-xlarge">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="xlarge" id="size-xlarge" />
				<div class="font-medium">{previewCopy("X-Large", "特大号")}</div>
			</Field.Field>
		</Field.Label>
	</RadioGroup.Root>
</Example>
