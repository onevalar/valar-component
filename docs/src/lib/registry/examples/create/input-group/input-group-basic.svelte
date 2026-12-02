<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Basic">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-default-01"
				>{previewCopy("Default (No Input Group)", "默认输入框（无输入组）")}</Field.Label
			>
			<Input placeholder={previewCopy("Placeholder", "占位文本")} id="input-default-01" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-group-02">{previewCopy("Input Group", "输入组")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input
					id="input-group-02"
					placeholder={previewCopy("Placeholder", "占位文本")}
				/>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field data-disabled="true">
			<Field.Label for="input-disabled-03">{previewCopy("Disabled", "已禁用")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input
					id="input-disabled-03"
					placeholder={previewCopy("This field is disabled", "此字段已禁用")}
					disabled
				/>
			</InputGroup.Root>
		</Field.Field>
		<Field.Field data-invalid="true">
			<Field.Label for="input-invalid-04">{previewCopy("Invalid", "无效")}</Field.Label>
			<InputGroup.Root>
				<InputGroup.Input
					id="input-invalid-04"
					placeholder={previewCopy("This field is invalid", "此字段无效")}
					aria-invalid="true"
				/>
			</InputGroup.Root>
		</Field.Field>
	</Field.Group>
</Example>
