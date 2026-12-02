<script lang="ts">
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/ui/radio-group/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="With Descriptions">
	<RadioGroup.Root value="plus">
		<Field.Label for="plus-plan">
			<Field.Field orientation="horizontal">
				<Field.Content>
					<div class="font-medium">Plus</div>
					<Field.Description
						>{previewCopy("For individuals and small teams", "适合个人和小团队")}</Field.Description
					>
				</Field.Content>
				<RadioGroup.Item value="plus" id="plus-plan" />
			</Field.Field>
		</Field.Label>
		<Field.Label for="pro-plan">
			<Field.Field orientation="horizontal">
				<Field.Content>
					<div class="font-medium">Pro</div>
					<Field.Description
						>{previewCopy("For growing businesses", "适合成长中的企业")}</Field.Description
					>
				</Field.Content>
				<RadioGroup.Item value="pro" id="pro-plan" />
			</Field.Field>
		</Field.Label>
		<Field.Label for="enterprise-plan">
			<Field.Field orientation="horizontal">
				<Field.Content>
					<div class="font-medium">{previewCopy("Enterprise", "企业版")}</div>
					<Field.Description
						>{previewCopy(
							"For large teams and enterprises",
							"适合大型团队和企业"
						)}</Field.Description
					>
				</Field.Content>
				<RadioGroup.Item value="enterprise" id="enterprise-plan" />
			</Field.Field>
		</Field.Label>
	</RadioGroup.Root>
</Example>
