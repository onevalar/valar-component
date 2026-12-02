<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Switch } from "$lib/registry/ui/switch/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Switch Fields">
	<Field.Group>
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="switch-airplane">{previewCopy("Airplane Mode", "飞行模式")}</Field.Label>
				<Field.Description
					>{previewCopy(
						"Turn on airplane mode to disable all connections.",
						"开启飞行模式会关闭所有连接。"
					)}</Field.Description
				>
			</Field.Content>
			<Switch id="switch-airplane" />
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Label for="switch-dark">{previewCopy("Dark Mode", "深色模式")}</Field.Label>
			<Switch id="switch-dark" />
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Switch id="switch-marketing" />
			<Field.Content>
				<Field.Label for="switch-marketing"
					>{previewCopy("Marketing Emails", "营销邮件")}</Field.Label
				>
				<Field.Description>
					{previewCopy(
						"Receive emails about new products, features, and more.",
						"接收有关新产品、功能等内容的邮件。"
					)}
				</Field.Description>
			</Field.Content>
		</Field.Field>
		<Field.Field>
			<Field.Label>{previewCopy("Privacy Settings", "隐私设置")}</Field.Label>
			<Field.Description
				>{previewCopy("Manage your privacy preferences.", "管理你的隐私偏好。")}</Field.Description
			>
			<Field.Field orientation="horizontal">
				<Switch id="switch-profile" checked />
				<Field.Content>
					<Field.Label for="switch-profile" class="font-normal">
						{previewCopy("Make profile visible to others", "允许他人查看个人资料")}
					</Field.Label>
				</Field.Content>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Switch id="switch-email" />
				<Field.Content>
					<Field.Label for="switch-email" class="font-normal"
						>{previewCopy("Show email on profile", "在个人资料中显示邮箱")}</Field.Label
					>
				</Field.Content>
			</Field.Field>
		</Field.Field>
		<Field.Field data-invalid orientation="horizontal">
			<Field.Content>
				<Field.Label for="switch-invalid">{previewCopy("Invalid Switch", "无效的开关")}</Field.Label
				>
				<Field.Description
					>{previewCopy(
						"This switch has validation errors.",
						"开关未通过验证。"
					)}</Field.Description
				>
			</Field.Content>
			<Switch id="switch-invalid" aria-invalid />
		</Field.Field>
		<Field.Field data-disabled orientation="horizontal">
			<Field.Content>
				<Field.Label for="switch-disabled-field"
					>{previewCopy("Disabled Switch", "已禁用的开关")}</Field.Label
				>
				<Field.Description
					>{previewCopy(
						"This switch is currently disabled.",
						"开关目前已禁用。"
					)}</Field.Description
				>
			</Field.Content>
			<Switch id="switch-disabled-field" disabled />
		</Field.Field>
	</Field.Group>
</Example>
