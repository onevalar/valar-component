<script lang="ts">
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { previewCopy } from "../copy.js";
</script>

<Questionnaire.Item name="direction" required>
	<Questionnaire.Title
		>{previewCopy(
			"What should we prototype next?",
			"接下来应该制作哪个原型？"
		)}</Questionnaire.Title
	>
	<Questionnaire.Description
		>{previewCopy(
			"Choose one direction or write another answer.",
			"选择一个方向，或填写其他答案。"
		)}</Questionnaire.Description
	>
	<Questionnaire.Choices>
		<Questionnaire.Choice value="delegation">
			<span class="font-medium">{previewCopy("Sub-agent delegation", "子智能体任务委派")}</span>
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
</Questionnaire.Item>
<Questionnaire.Item name="signals" multiple>
	<Questionnaire.Title
		>{previewCopy(
			"What should every progress update include?",
			"每次进度更新都应包含哪些内容？"
		)}</Questionnaire.Title
	>
	<Questionnaire.Description
		>{previewCopy(
			"Select all that apply, or skip this question.",
			"选择所有适用项，也可以跳过此题。"
		)}</Questionnaire.Description
	>
	<Questionnaire.Choices>
		<Questionnaire.Choice value="progress">{previewCopy("Progress", "进度")}</Questionnaire.Choice>
		<Questionnaire.Choice value="decisions">{previewCopy("Decisions", "决策")}</Questionnaire.Choice
		>
		<Questionnaire.Choice value="risks">{previewCopy("Risks", "风险")}</Questionnaire.Choice>
	</Questionnaire.Choices>
	<Questionnaire.Error />
</Questionnaire.Item>
<Questionnaire.Item name="timing" required>
	<Questionnaire.Title
		>{previewCopy("When should this be revisited?", "何时重新评估？")}</Questionnaire.Title
	>
	<Questionnaire.Description
		>{previewCopy(
			"Choose when this should be revisited.",
			"选择重新评估的时间。"
		)}</Questionnaire.Description
	>
	<Questionnaire.Choices>
		<Questionnaire.Choice value="week">{previewCopy("This week", "本周")}</Questionnaire.Choice>
		<Questionnaire.Choice value="cycle"
			>{previewCopy("Next cycle", "下个周期")}</Questionnaire.Choice
		>
		<Questionnaire.Choice value="later"
			>{previewCopy("Revisit later", "稍后再看")}</Questionnaire.Choice
		>
	</Questionnaire.Choices>
	<Questionnaire.Error />
</Questionnaire.Item>
