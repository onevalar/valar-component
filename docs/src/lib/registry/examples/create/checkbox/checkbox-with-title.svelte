<script lang="ts">
	import * as Checkbox from "$lib/registry/ui/checkbox/index.js";
	import * as Field from "$lib/registry/ui/field/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Title">
	<Field.Group>
		<Field.Label for="toggle-2">
			<Field.Field orientation="horizontal">
				<Checkbox.Root id="toggle-2" checked />
				<Field.Content>
					<Field.Title>{previewCopy("Enable notifications", "启用通知")}</Field.Title>
					<Field.Description>
						{previewCopy(
							"You can enable or disable notifications at any time.",
							"你可以随时开启或关闭通知。"
						)}
					</Field.Description>
				</Field.Content>
			</Field.Field>
		</Field.Label>
		<Field.Label for="toggle-4">
			<Field.Field orientation="horizontal" data-disabled>
				<Checkbox.Root id="toggle-4" disabled />
				<Field.Content>
					<Field.Title>{previewCopy("Enable notifications", "启用通知")}</Field.Title>
					<Field.Description>
						{previewCopy(
							"You can enable or disable notifications at any time.",
							"你可以随时开启或关闭通知。"
						)}
					</Field.Description>
				</Field.Content>
			</Field.Field>
		</Field.Label>
	</Field.Group>
</Example>
