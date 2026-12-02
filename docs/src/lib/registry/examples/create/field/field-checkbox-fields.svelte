<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Checkbox Fields">
	<Field.Group>
		<Field.Field orientation="horizontal">
			<Checkbox id="checkbox-basic" checked />
			<Field.Label for="checkbox-basic" class="font-normal">
				{previewCopy("I agree to the terms and conditions", "我同意条款与条件")}
			</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Field.Label for="checkbox-right"
				>{previewCopy("Accept terms and conditions", "接受条款与条件")}</Field.Label
			>
			<Checkbox id="checkbox-right" />
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox id="checkbox-with-desc" />
			<Field.Content>
				<Field.Label for="checkbox-with-desc"
					>{previewCopy("Subscribe to newsletter", "订阅简报")}</Field.Label
				>
				<Field.Description>
					{previewCopy(
						"Receive weekly updates about new features and promotions.",
						"每周接收有关新功能和优惠的消息。"
					)}
				</Field.Description>
			</Field.Content>
		</Field.Field>
		<Field.Label for="checkbox-with-title">
			<Field.Field orientation="horizontal">
				<Checkbox id="checkbox-with-title" />
				<Field.Content>
					<Field.Title>{previewCopy("Enable Touch ID", "启用触控 ID")}</Field.Title>
					<Field.Description
						>{previewCopy(
							"Enable Touch ID to quickly unlock your device.",
							"使用触控 ID 快速解锁设备。"
						)}</Field.Description
					>
				</Field.Content>
			</Field.Field>
		</Field.Label>
		<Field.Set>
			<Field.Legend variant="label">{previewCopy("Preferences", "偏好设置")}</Field.Legend>
			<Field.Description
				>{previewCopy(
					"Select all that apply to customize your experience.",
					"选择适用的选项，自定义你的使用体验。"
				)}</Field.Description
			>
			<Field.Group class="gap-3">
				<Field.Field orientation="horizontal">
					<Checkbox id="pref-dark" />
					<Field.Label for="pref-dark" class="font-normal"
						>{previewCopy("Dark mode", "深色模式")}</Field.Label
					>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Checkbox id="pref-compact" />
					<Field.Label for="pref-compact" class="font-normal"
						>{previewCopy("Compact view", "紧凑视图")}</Field.Label
					>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Checkbox id="pref-notifications" />
					<Field.Label for="pref-notifications" class="font-normal">
						{previewCopy("Enable notifications", "启用通知")}
					</Field.Label>
				</Field.Field>
			</Field.Group>
		</Field.Set>
		<Field.Field data-invalid orientation="horizontal">
			<Checkbox id="checkbox-invalid" aria-invalid />
			<Field.Label for="checkbox-invalid" class="font-normal"
				>{previewCopy("Invalid checkbox", "无效的复选框")}</Field.Label
			>
		</Field.Field>
		<Field.Field data-disabled orientation="horizontal">
			<Checkbox id="checkbox-disabled-field" disabled />
			<Field.Label for="checkbox-disabled-field" class="font-normal"
				>{previewCopy("Disabled checkbox", "已禁用的复选框")}</Field.Label
			>
		</Field.Field>
	</Field.Group>
</Example>
