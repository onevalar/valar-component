<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import QuestionnaireNavigation from "./questionnaire-navigation.svelte";
	import { questionnaireItems, handleSubmit, questionnaireMessages } from "./questionnaire-data.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
	import { previewCopy } from "../copy.js";

	const uid = $props.id();
	const directionTitleId = `${uid}-direction`;
	const signalsTitleId = `${uid}-signals`;
	const timingTitleId = `${uid}-timing`;
</script>

<Example title="Card" containerClass="md:col-span-2">
	<Questionnaire.Root
		messages={questionnaireMessages()}
		defaultItem="direction"
		items={questionnaireItems}
		shortcuts="numbers"
		onSubmit={handleSubmit}
	>
		<Questionnaire.Item aria-labelledby={directionTitleId} name="direction" required>
			<Card.Root class="mx-auto w-full max-w-lg">
				<Card.Header>
					<Questionnaire.Title id={directionTitleId}>
						{#snippet child({ props })}
							<Card.Title {...props}
								>{previewCopy(
									"What should we prototype next?",
									"接下来应该制作哪个原型？"
								)}</Card.Title
							>
						{/snippet}
					</Questionnaire.Title>
					<Questionnaire.Description>
						{#snippet child({ props })}
							<Card.Description {...props}>
								{previewCopy(
									"Choose one direction or write another answer.",
									"选择一个方向，或填写其他答案。"
								)}
							</Card.Description>
						{/snippet}
					</Questionnaire.Description>
					<Card.Action>
						<Questionnaire.Progress />
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<Questionnaire.Choices>
						<Questionnaire.Choice value="delegation">
							<span class="font-medium"
								>{previewCopy("Sub-agent delegation", "子智能体任务委派")}</span
							>
							<Questionnaire.ChoiceDescription>
								{previewCopy(
									"Show when work is delegated and what comes back.",
									"展示委派任务的时机和返回结果。"
								)}
							</Questionnaire.ChoiceDescription>
						</Questionnaire.Choice>
						<Questionnaire.Choice value="questions">
							<span class="font-medium">{previewCopy("Question prompts", "提问提示")}</span>
							<Questionnaire.ChoiceDescription>
								{previewCopy(
									"Show choices while the agent waits for input.",
									"智能体等待输入时展示可选答案。"
								)}
							</Questionnaire.ChoiceDescription>
						</Questionnaire.Choice>
						<Questionnaire.Choice value="both">
							<span class="font-medium">{previewCopy("Both together", "两者结合")}</span>
							<Questionnaire.ChoiceDescription>
								{previewCopy("Explore one unified interaction pattern.", "探索统一的交互方式。")}
							</Questionnaire.ChoiceDescription>
						</Questionnaire.Choice>
						<Questionnaire.Input
							aria-label={previewCopy("Another direction", "其他方向")}
							placeholder={previewCopy("Type another direction…", "输入其他方向…")}
						/>
					</Questionnaire.Choices>
					<Questionnaire.Error />
				</Card.Content>
				<Card.Footer>
					<QuestionnaireNavigation />
				</Card.Footer>
			</Card.Root>
		</Questionnaire.Item>
		<Questionnaire.Item aria-labelledby={signalsTitleId} name="signals" multiple>
			<Card.Root class="mx-auto w-full max-w-lg">
				<Card.Header>
					<Questionnaire.Title id={signalsTitleId}>
						{#snippet child({ props })}
							<Card.Title {...props}
								>{previewCopy(
									"What should every progress update include?",
									"每次进度更新都应包含哪些内容？"
								)}</Card.Title
							>
						{/snippet}
					</Questionnaire.Title>
					<Questionnaire.Description>
						{#snippet child({ props })}
							<Card.Description {...props}>
								{previewCopy(
									"Select all that apply, or skip this question.",
									"选择所有适用项，也可以跳过此题。"
								)}
							</Card.Description>
						{/snippet}
					</Questionnaire.Description>
					<Card.Action>
						<Questionnaire.Progress />
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<Questionnaire.Choices>
						<Questionnaire.Choice value="progress"
							>{previewCopy("Progress", "进度")}</Questionnaire.Choice
						>
						<Questionnaire.Choice value="decisions"
							>{previewCopy("Decisions", "决策")}</Questionnaire.Choice
						>
						<Questionnaire.Choice value="risks">{previewCopy("Risks", "风险")}</Questionnaire.Choice
						>
					</Questionnaire.Choices>
					<Questionnaire.Error />
				</Card.Content>
				<Card.Footer>
					<QuestionnaireNavigation />
				</Card.Footer>
			</Card.Root>
		</Questionnaire.Item>
		<Questionnaire.Item aria-labelledby={timingTitleId} name="timing" required>
			<Card.Root class="mx-auto w-full max-w-lg">
				<Card.Header>
					<Questionnaire.Title id={timingTitleId}>
						{#snippet child({ props })}
							<Card.Title {...props}
								>{previewCopy("When should this be revisited?", "何时重新评估？")}</Card.Title
							>
						{/snippet}
					</Questionnaire.Title>
					<Questionnaire.Description>
						{#snippet child({ props })}
							<Card.Description {...props}
								>{previewCopy(
									"Choose when this should be revisited.",
									"选择重新评估的时间。"
								)}</Card.Description
							>
						{/snippet}
					</Questionnaire.Description>
					<Card.Action>
						<Questionnaire.Progress />
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<Questionnaire.Choices>
						<Questionnaire.Choice value="week"
							>{previewCopy("This week", "本周")}</Questionnaire.Choice
						>
						<Questionnaire.Choice value="cycle"
							>{previewCopy("Next cycle", "下个周期")}</Questionnaire.Choice
						>
						<Questionnaire.Choice value="later"
							>{previewCopy("Revisit later", "稍后再看")}</Questionnaire.Choice
						>
					</Questionnaire.Choices>
					<Questionnaire.Error />
				</Card.Content>
				<Card.Footer>
					<QuestionnaireNavigation />
				</Card.Footer>
			</Card.Root>
		</Questionnaire.Item>
	</Questionnaire.Root>
</Example>
