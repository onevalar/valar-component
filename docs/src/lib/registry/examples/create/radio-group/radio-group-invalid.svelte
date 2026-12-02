<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Invalid">
	<Field.Set>
		<Field.Legend>{previewCopy("Notification Preferences", "通知偏好")}</Field.Legend>
		<Field.Description
			>{previewCopy(
				"Choose how you want to receive notifications.",
				"选择接收通知的方式。"
			)}</Field.Description
		>
		<RadioGroup.Root value="email">
			<Field.Field orientation="horizontal" data-invalid>
				<RadioGroup.Item value="email" id="invalid-email" aria-invalid />
				<Field.Label for="invalid-email" class="font-normal"
					>{previewCopy("Email only", "仅邮件")}</Field.Label
				>
			</Field.Field>
			<Field.Field orientation="horizontal" data-invalid>
				<RadioGroup.Item value="sms" id="invalid-sms" aria-invalid />
				<Field.Label for="invalid-sms" class="font-normal"
					>{previewCopy("SMS only", "仅短信")}</Field.Label
				>
			</Field.Field>
			<Field.Field orientation="horizontal" data-invalid>
				<RadioGroup.Item value="both" id="invalid-both" aria-invalid />
				<Field.Label for="invalid-both" class="font-normal"
					>{previewCopy("Both Email & SMS", "邮件和短信")}</Field.Label
				>
			</Field.Field>
		</RadioGroup.Root>
	</Field.Set>
</Example>
