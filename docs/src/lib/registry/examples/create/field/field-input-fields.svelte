<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Input from "$lib/registry/ui/input/index.js";
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Input Fields">
	<Field.Group>
		<Field.Field>
			<Field.Label for="input-basic">{previewCopy("Basic Input", "基础输入框")}</Field.Label>
			<Input.Root id="input-basic" placeholder={previewCopy("Enter text", "输入文本")} />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-with-desc"
				>{previewCopy("Input with Description", "带说明的输入框")}</Field.Label
			>
			<Input.Root
				id="input-with-desc"
				placeholder={previewCopy("Enter your username", "输入用户名")}
			/>
			<Field.Description
				>{previewCopy(
					"Choose a unique username for your account.",
					"为账户选择一个唯一的用户名。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-desc-first">{previewCopy("Email Address", "电子邮箱")}</Field.Label>
			<Field.Description
				>{previewCopy(
					"We'll never share your email with anyone.",
					"我们不会向任何人透露你的邮箱。"
				)}</Field.Description
			>
			<Input.Root id="input-desc-first" type="email" placeholder="email@example.com" />
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-required">
				{previewCopy("Required Field", "必填字段")} <span class="text-destructive">*</span>
			</Field.Label>
			<Input.Root
				id="input-required"
				placeholder={previewCopy("This field is required", "此字段为必填项")}
				required
			/>
			<Field.Description
				>{previewCopy("This field must be filled out.", "请填写此字段。")}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-disabled"
				>{previewCopy("Disabled Input", "已禁用的输入框")}</Field.Label
			>
			<Input.Root
				id="input-disabled"
				placeholder={previewCopy("Cannot edit", "无法编辑")}
				disabled
			/>
			<Field.Description
				>{previewCopy("This field is currently disabled.", "此字段目前已禁用。")}</Field.Description
			>
		</Field.Field>
		<Field.Field>
			<Field.Label for="input-badge">
				{previewCopy("Input with Badge", "带徽标的输入框")}
				<Badge variant="secondary" class="ml-auto">{previewCopy("Recommended", "推荐")}</Badge>
			</Field.Label>
			<Input.Root id="input-badge" placeholder={previewCopy("Enter value", "输入值")} />
		</Field.Field>
		<Field.Field data-invalid>
			<Field.Label for="input-invalid">{previewCopy("Invalid Input", "无效的输入框")}</Field.Label>
			<Input.Root
				id="input-invalid"
				placeholder={previewCopy("This field has an error", "此字段有误")}
				aria-invalid
			/>
			<Field.Description
				>{previewCopy(
					"This field contains validation errors.",
					"此字段未通过验证。"
				)}</Field.Description
			>
		</Field.Field>
		<Field.Field data-disabled>
			<Field.Label for="input-disabled-field"
				>{previewCopy("Disabled Field", "已禁用的字段")}</Field.Label
			>
			<Input.Root
				id="input-disabled-field"
				placeholder={previewCopy("Cannot edit", "无法编辑")}
				disabled
			/>
			<Field.Description
				>{previewCopy("This field is currently disabled.", "此字段目前已禁用。")}</Field.Description
			>
		</Field.Field>
	</Field.Group>
</Example>
