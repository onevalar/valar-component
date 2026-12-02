<script lang="ts">
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import QuestionnaireNavigation from "./questionnaire-navigation.svelte";
	import { handleSubmit, planItems, questionnaireMessages } from "./questionnaire-data.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Disabled" containerClass="md:col-span-2">
	<Questionnaire.Root
		messages={questionnaireMessages()}
		class="mx-auto max-w-lg"
		defaultItem="plan"
		items={planItems}
		onSubmit={handleSubmit}
	>
		<Questionnaire.Item name="plan" required>
			<Questionnaire.Title>{previewCopy("Choose a plan", "选择方案")}</Questionnaire.Title>
			<Questionnaire.Description
				>{previewCopy(
					"Enterprise is not available on your account.",
					"你的账户暂不支持企业版。"
				)}</Questionnaire.Description
			>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="plus">
					<span class="font-medium">Plus</span>
					<Questionnaire.ChoiceDescription>
						{previewCopy("For individuals and small teams", "适合个人和小团队")}
					</Questionnaire.ChoiceDescription>
				</Questionnaire.Choice>
				<Questionnaire.Choice value="pro">
					<span class="font-medium">Pro</span>
					<Questionnaire.ChoiceDescription
						>{previewCopy(
							"For growing businesses",
							"适合成长中的企业"
						)}</Questionnaire.ChoiceDescription
					>
				</Questionnaire.Choice>
				<Questionnaire.Choice value="enterprise" disabled>
					<span class="font-medium">{previewCopy("Enterprise", "企业版")}</span>
					<Questionnaire.ChoiceDescription>
						{previewCopy("For large teams and enterprises", "适合大型团队和企业")}
					</Questionnaire.ChoiceDescription>
				</Questionnaire.Choice>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>
		<QuestionnaireNavigation />
	</Questionnaire.Root>
</Example>
