<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Field">
	<Field.Field>
		<Field.Label for="native-select-country">{previewCopy("Country", "国家或地区")}</Field.Label>
		<NativeSelect.Root id="native-select-country">
			<NativeSelect.Option value=""
				>{previewCopy("Select a country", "选择国家或地区")}</NativeSelect.Option
			>
			<NativeSelect.Option value="us">{previewCopy("United States", "美国")}</NativeSelect.Option>
			<NativeSelect.Option value="uk">{previewCopy("United Kingdom", "英国")}</NativeSelect.Option>
			<NativeSelect.Option value="ca">{previewCopy("Canada", "加拿大")}</NativeSelect.Option>
			<NativeSelect.Option value="au">{previewCopy("Australia", "澳大利亚")}</NativeSelect.Option>
		</NativeSelect.Root>
		<Field.Description
			>{previewCopy(
				"Select your country of residence.",
				"选择你居住的国家或地区。"
			)}</Field.Description
		>
	</Field.Field>
</Example>
