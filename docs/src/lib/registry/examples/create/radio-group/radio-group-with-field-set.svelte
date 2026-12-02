<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With FieldSet">
	<Field.Set>
		<Field.Legend>{previewCopy("Battery Level", "电池电量")}</Field.Legend>
		<Field.Description
			>{previewCopy(
				"Choose your preferred battery level.",
				"选择你偏好的电量水平。"
			)}</Field.Description
		>
		<RadioGroup.Root value="medium">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="high" id="battery-high" />
				<Field.Label for="battery-high" class="font-normal">{previewCopy("High", "高")}</Field.Label
				>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="medium" id="battery-medium" />
				<Field.Label for="battery-medium" class="font-normal"
					>{previewCopy("Medium", "中")}</Field.Label
				>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="low" id="battery-low" />
				<Field.Label for="battery-low" class="font-normal">{previewCopy("Low", "低")}</Field.Label>
			</Field.Field>
		</RadioGroup.Root>
	</Field.Set>
</Example>
