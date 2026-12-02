<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Native Select Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="native-select-basic"
				>{previewCopy("Basic Native Select", "基础原生选择框")}</Field.Label
			>
			<NativeSelect.Root id="native-select-basic">
				<NativeSelect.Option value=""
					>{previewCopy("Choose an option", "选择一项")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option1"
					>{previewCopy("Option 1", "选项 1")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option2"
					>{previewCopy("Option 2", "选项 2")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option3"
					>{previewCopy("Option 3", "选项 3")}</NativeSelect.Option
				>
			</NativeSelect.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="native-select-country">{previewCopy("Country", "国家或地区")}</Field.Label>
			<NativeSelect.Root id="native-select-country">
				<NativeSelect.Option value=""
					>{previewCopy("Select your country", "选择国家或地区")}</NativeSelect.Option
				>
				<NativeSelect.Option value="us">{previewCopy("United States", "美国")}</NativeSelect.Option>
				<NativeSelect.Option value="uk">{previewCopy("United Kingdom", "英国")}</NativeSelect.Option
				>
				<NativeSelect.Option value="ca">{previewCopy("Canada", "加拿大")}</NativeSelect.Option>
			</NativeSelect.Root>
			<Field.Description
				>{previewCopy(
					"Select the country where you currently reside.",
					"选择你当前居住的国家或地区。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="native-select-timezone">{previewCopy("Timezone", "时区")}</Field.Label>
			<Field.Description
				>{previewCopy(
					"Choose your local timezone for accurate scheduling.",
					"选择本地时区，以便准确安排日程。"
				)}</Field.Description
			>
			<NativeSelect.Root id="native-select-timezone">
				<NativeSelect.Option value=""
					>{previewCopy("Select timezone", "选择时区")}</NativeSelect.Option
				>
				<NativeSelect.Option value="utc">UTC</NativeSelect.Option>
				<NativeSelect.Option value="est"
					>{previewCopy("Eastern Time", "北美东部时间")}</NativeSelect.Option
				>
				<NativeSelect.Option value="pst"
					>{previewCopy("Pacific Time", "北美太平洋时间")}</NativeSelect.Option
				>
			</NativeSelect.Root>
		</Field.Field>
		<Field.Field>
			<Field.Label for="native-select-grouped"
				>{previewCopy("Grouped Options", "分组选项")}</Field.Label
			>
			<NativeSelect.Root id="native-select-grouped">
				<NativeSelect.Option value=""
					>{previewCopy("Select a region", "选择地区")}</NativeSelect.Option
				>
				<NativeSelect.OptGroup label={previewCopy("North America", "北美洲")}>
					<NativeSelect.Option value="us"
						>{previewCopy("United States", "美国")}</NativeSelect.Option
					>
					<NativeSelect.Option value="ca">{previewCopy("Canada", "加拿大")}</NativeSelect.Option>
					<NativeSelect.Option value="mx">{previewCopy("Mexico", "墨西哥")}</NativeSelect.Option>
				</NativeSelect.OptGroup>
				<NativeSelect.OptGroup label={previewCopy("Europe", "欧洲")}>
					<NativeSelect.Option value="uk"
						>{previewCopy("United Kingdom", "英国")}</NativeSelect.Option
					>
					<NativeSelect.Option value="fr">{previewCopy("France", "法国")}</NativeSelect.Option>
					<NativeSelect.Option value="de">{previewCopy("Germany", "德国")}</NativeSelect.Option>
				</NativeSelect.OptGroup>
			</NativeSelect.Root>
			<Field.Description
				>{previewCopy(
					"Native select with grouped options using optgroup.",
					"使用 optgroup 将原生选择框的选项分组。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="native-select-invalid"
				>{previewCopy("Invalid Native Select", "无效的原生选择框")}</Field.Label
			>
			<NativeSelect.Root id="native-select-invalid" aria-invalid>
				<NativeSelect.Option value=""
					>{previewCopy("This field has an error", "此字段有误")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option1"
					>{previewCopy("Option 1", "选项 1")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option2"
					>{previewCopy("Option 2", "选项 2")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option3"
					>{previewCopy("Option 3", "选项 3")}</NativeSelect.Option
				>
			</NativeSelect.Root>
			<Field.Description
				>{previewCopy(
					"This field contains validation errors.",
					"此字段未通过验证。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="native-select-disabled-field"
				>{previewCopy("Disabled Field", "已禁用的字段")}</Field.Label
			>
			<NativeSelect.Root id="native-select-disabled-field" disabled>
				<NativeSelect.Option value=""
					>{previewCopy("Cannot select", "无法选择")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option1"
					>{previewCopy("Option 1", "选项 1")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option2"
					>{previewCopy("Option 2", "选项 2")}</NativeSelect.Option
				>
				<NativeSelect.Option value="option3"
					>{previewCopy("Option 3", "选项 3")}</NativeSelect.Option
				>
			</NativeSelect.Root>
			<Field.Description
				>{previewCopy("This field is currently disabled.", "此字段目前已禁用。")}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
