<script lang="ts">
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import QuestionnaireNavigation from "./questionnaire-navigation.svelte";
	import QuestionnaireQuestions from "./questionnaire-questions.svelte";
	import { questionnaireItems, handleSubmit, questionnaireMessages } from "./questionnaire-data.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";
</script>

<Example title="Dialog" class="items-center justify-center" containerClass="md:col-span-2">
	<Dialog.Root>
		<Dialog.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" {...props}>{previewCopy("Open questionnaire", "打开问卷")}</Button
				>
			{/snippet}
		</Dialog.Trigger>
		<Dialog.Content closeLabel={previewCopy("Close", "关闭")}>
			<Questionnaire.Root
				messages={questionnaireMessages()}
				defaultItem="direction"
				items={questionnaireItems}
				onSubmit={handleSubmit}
			>
				<Dialog.Header>
					<Dialog.Title class="sr-only"
						>{previewCopy("Plan an agent interface", "规划智能体界面")}</Dialog.Title
					>
					<Dialog.Description class="sr-only">
						{previewCopy(
							"Answer three questions to shape the next prototype.",
							"回答三个问题，确定下一个原型的方向。"
						)}
					</Dialog.Description>
					<Questionnaire.Progress class="font-semibold tracking-widest text-foreground uppercase">
						{#snippet child({ props, current, total })}
							<span {...props}>
								{previewCopy(`Question ${current} of ${total}`, `第 ${current} 题，共 ${total} 题`)}
							</span>
						{/snippet}
					</Questionnaire.Progress>
				</Dialog.Header>
				<QuestionnaireQuestions />
				<Dialog.Footer>
					<QuestionnaireNavigation />
				</Dialog.Footer>
			</Questionnaire.Root>
		</Dialog.Content>
	</Dialog.Root>
</Example>
