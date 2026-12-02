<script lang="ts">
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import QuestionnaireNavigation from "./questionnaire-navigation.svelte";
	import { handleSubmit, taskItems, questionnaireMessages } from "./questionnaire-data.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="No description" containerClass="md:col-span-2">
	<Questionnaire.Root
		messages={questionnaireMessages()}
		class="mx-auto max-w-lg"
		defaultItem="task"
		items={taskItems}
		shortcuts="letters"
		onSubmit={handleSubmit}
	>
		<Questionnaire.Progress />
		<Questionnaire.Item name="task" required>
			<Questionnaire.Title
				>{previewCopy(
					"What should the agent do next?",
					"智能体下一步应该做什么？"
				)}</Questionnaire.Title
			>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="inspect"
					>{previewCopy("Inspect the codebase", "检查代码库")}</Questionnaire.Choice
				>
				<Questionnaire.Choice value="implement"
					>{previewCopy("Implement the change", "实施变更")}</Questionnaire.Choice
				>
				<Questionnaire.Choice value="review"
					>{previewCopy("Review the result", "审查结果")}</Questionnaire.Choice
				>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>
		<QuestionnaireNavigation />
	</Questionnaire.Root>
</Example>
