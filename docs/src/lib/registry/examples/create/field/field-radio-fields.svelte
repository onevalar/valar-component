<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Radio Fields">
	<Field.Group>
		<Field.Set>
			<Field.Legend variant="label">{previewCopy("Subscription Plan", "订阅方案")}</Field.Legend>
			<RadioGroup.Root value="free">
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="free" id="radio-free" />
					<Field.Label for="radio-free" class="font-normal"
						>{previewCopy("Free Plan", "免费版")}</Field.Label
					>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="pro" id="radio-pro" />
					<Field.Label for="radio-pro" class="font-normal"
						>{previewCopy("Pro Plan", "专业版")}</Field.Label
					>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="enterprise" id="radio-enterprise" />
					<Field.Label for="radio-enterprise" class="font-normal"
						>{previewCopy("Enterprise", "企业版")}</Field.Label
					>
				</Field.Field>
			</RadioGroup.Root>
		</Field.Set>
		<Field.Set>
			<Field.Legend variant="label">{previewCopy("Battery Level", "电池电量")}</Field.Legend>
			<Field.Description
				>{previewCopy(
					"Choose your preferred battery level.",
					"选择你偏好的电量水平。"
				)}</Field.Description
			>
			<RadioGroup.Root>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="high" id="battery-high" />
					<Field.Label for="battery-high">{previewCopy("High", "高")}</Field.Label>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="medium" id="battery-medium" />
					<Field.Label for="battery-medium">{previewCopy("Medium", "中")}</Field.Label>
				</Field.Field>
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="low" id="battery-low" />
					<Field.Label for="battery-low">{previewCopy("Low", "低")}</Field.Label>
				</Field.Field>
			</RadioGroup.Root>
		</Field.Set>
		<RadioGroup.Root class="gap-6">
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="option1" id="radio-content-1" />
				<Field.Content>
					<Field.Label for="radio-content-1"
						>{previewCopy("Enable Touch ID", "启用触控 ID")}</Field.Label
					>
					<Field.Description
						>{previewCopy(
							"Enable Touch ID to quickly unlock your device.",
							"使用触控 ID 快速解锁设备。"
						)}</Field.Description
					>
				</Field.Content>
			</Field.Field>
			<Field.Field orientation="horizontal">
				<RadioGroup.Item value="option2" id="radio-content-2" />
				<Field.Content>
					<Field.Label for="radio-content-2">
						{previewCopy(
							"Enable Touch ID and Face ID to make it even faster to unlock your device. This is a long label to test the layout.",
							"启用触控 ID 和面容 ID 可以更快解锁设备。这是一段用于测试排版的长标签。"
						)}
					</Field.Label>
					<Field.Description
						>{previewCopy(
							"Enable Touch ID to quickly unlock your device.",
							"使用触控 ID 快速解锁设备。"
						)}</Field.Description
					>
				</Field.Content>
			</Field.Field>
		</RadioGroup.Root>
		<RadioGroup.Root class="gap-3">
			<Field.Label for="radio-title-1">
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="title1" id="radio-title-1" />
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
			<Field.Label for="radio-title-2">
				<Field.Field orientation="horizontal">
					<RadioGroup.Item value="title2" id="radio-title-2" />
					<Field.Content>
						<Field.Title>
							{previewCopy(
								"Enable Touch ID and Face ID to make it even faster to unlock your device. This is a long label to test the layout.",
								"启用触控 ID 和面容 ID 可以更快解锁设备。这是一段用于测试排版的长标签。"
							)}
						</Field.Title>
						<Field.Description
							>{previewCopy(
								"Enable Touch ID to quickly unlock your device.",
								"使用触控 ID 快速解锁设备。"
							)}</Field.Description
						>
					</Field.Content>
				</Field.Field>
			</Field.Label>
		</RadioGroup.Root>
		<Field.Set>
			<Field.Legend variant="label"
				>{previewCopy("Invalid Radio Group", "无效的单选组")}</Field.Legend
			>
			<RadioGroup.Root>
				<Field.Field data-invalid orientation="horizontal">
					<RadioGroup.Item value="invalid1" id="radio-invalid-1" aria-invalid />
					<Field.Label for="radio-invalid-1"
						>{previewCopy("Invalid Option 1", "无效选项 1")}</Field.Label
					>
				</Field.Field>
				<Field.Field data-invalid orientation="horizontal">
					<RadioGroup.Item value="invalid2" id="radio-invalid-2" aria-invalid />
					<Field.Label for="radio-invalid-2"
						>{previewCopy("Invalid Option 2", "无效选项 2")}</Field.Label
					>
				</Field.Field>
			</RadioGroup.Root>
		</Field.Set>
		<Field.Set>
			<Field.Legend variant="label"
				>{previewCopy("Disabled Radio Group", "已禁用的单选组")}</Field.Legend
			>
			<RadioGroup.Root disabled>
				<Field.Field data-disabled orientation="horizontal">
					<RadioGroup.Item value="disabled1" id="radio-disabled-1" disabled />
					<Field.Label for="radio-disabled-1"
						>{previewCopy("Disabled Option 1", "已禁用选项 1")}</Field.Label
					>
				</Field.Field>
				<Field.Field data-disabled orientation="horizontal">
					<RadioGroup.Item value="disabled2" id="radio-disabled-2" disabled />
					<Field.Label for="radio-disabled-2"
						>{previewCopy("Disabled Option 2", "已禁用选项 2")}</Field.Label
					>
				</Field.Field>
			</RadioGroup.Root>
		</Field.Set>
	</Field.Group>
</Example>
