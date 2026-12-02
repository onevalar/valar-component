<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Textarea } from "$lib/registry/ui/textarea/index.js";
</script>

<Card.Root>
	<Card.Content>
		<form id="feedback-form">
			<Field.Group>
				<Field.Field>
					<Field.Label for="topic">{previewCopy("Topic", "主题")}</Field.Label>
					<NativeSelect.Root id="topic">
						<NativeSelect.Option value=""
							>{previewCopy("Select a topic", "选择主题")}</NativeSelect.Option
						>
						<NativeSelect.Option value="ai">AI</NativeSelect.Option>
						<NativeSelect.Option value="billing"
							>{previewCopy("Billing", "账单")}</NativeSelect.Option
						>
						<NativeSelect.Option value="dashboard-interface">
							{previewCopy("Dashboard Interface", "仪表盘界面")}
						</NativeSelect.Option>
					</NativeSelect.Root>
				</Field.Field>
				<Field.Field>
					<Field.Label for="feedback">{previewCopy("Feedback", "反馈")}</Field.Label>
					<Textarea
						id="feedback"
						placeholder={previewCopy(
							"Your feedback helps us improve...",
							"你的反馈能帮助我们改进…"
						)}
					/>
				</Field.Field>
			</Field.Group>
		</form>
	</Card.Content>
	<Card.Footer>
		<Button type="submit" form="feedback-form">{previewCopy("Submit", "提交")}</Button>
	</Card.Footer>
</Card.Root>
