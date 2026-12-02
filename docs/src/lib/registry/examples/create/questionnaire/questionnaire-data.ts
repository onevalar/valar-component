import { toast } from "svelte-sonner";
import { previewCopy } from "../copy.js";

export function questionnaireMessages() {
	return {
		progressLabel: previewCopy("Questionnaire progress", "问卷进度"),
		progress: (current: number, total: number) =>
			previewCopy(`Question ${current} of ${total}`, `第 ${current} 题，共 ${total} 题`),
		requiredError: previewCopy("Choose an answer to continue.", "请选择一个答案后继续。"),
		optionalError: previewCopy(
			"Choose an answer or skip this question.",
			"请选择一个答案或跳过此题。"
		),
	};
}

export const questionnaireItems = [
	{
		choices: [{ value: "delegation" }, { value: "questions" }, { value: "both" }],
		name: "direction",
		required: true,
	},
	{
		choices: [{ value: "progress" }, { value: "decisions" }, { value: "risks" }],
		name: "signals",
	},
	{
		choices: [{ value: "week" }, { value: "cycle" }, { value: "later" }],
		name: "timing",
		required: true,
	},
] as const;

export const taskItems = [
	{
		choices: [{ value: "inspect" }, { value: "implement" }, { value: "review" }],
		name: "task",
		required: true,
	},
] as const;

export const planItems = [
	{
		choices: [{ value: "plus" }, { value: "pro" }, { value: "enterprise", disabled: true }],
		name: "plan",
		required: true,
	},
] as const;

export function handleSubmit(event: SubmitEvent) {
	event.preventDefault();

	const formData = new FormData(event.currentTarget as HTMLFormElement);
	const answerLabels: Record<string, string> = {
		delegation: "子智能体任务委派",
		questions: "提问提示",
		both: "两者结合",
		progress: "进度",
		decisions: "决策",
		risks: "风险",
		week: "本周",
		cycle: "下个周期",
		later: "稍后再看",
		inspect: "检查代码库",
		implement: "实施变更",
		review: "审查结果",
		plus: "Plus",
		pro: "Pro",
		enterprise: "企业版",
	};
	const fields = formData.has("plan")
		? [["plan", "Plan", "方案"]]
		: formData.has("task")
			? [["task", "Task", "任务"]]
			: [
					["direction", "Direction", "方向"],
					["signals", "Progress signals", "进度信息"],
					["timing", "Timing", "时间"],
				];
	toast(previewCopy("Questionnaire submitted", "问卷已提交"), {
		description: fields
			.map(([key, en, zh]) => {
				const answers = formData.getAll(key).map(String);
				const label = answers
					.map((answer) =>
						previewCopy(answer, Object.hasOwn(answerLabels, answer) ? answerLabels[answer] : answer)
					)
					.join(previewCopy(", ", "、"));
				return previewCopy(`${en}: `, `${zh}：`) + (label || previewCopy("None", "无"));
			})
			.join(" · "),
	});
}
