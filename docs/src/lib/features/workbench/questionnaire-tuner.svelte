<script lang="ts">
	import { wb, workbenchChinese } from "$lib/features/workbench/copy.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import ComponentTuner from "./component-tuner.svelte";
	import { QUESTIONNAIRE_SPEC } from "./questionnaire-tuning.js";
	import type { QuestionnaireItemStatus } from "@valar/svelte-primitives/questionnaire";
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
	const id = $props.id();
	type Pane = "current" | "before";
	const label = (pane: Pane) => (pane === "current" ? wb("草稿", "Draft") : wb("对照", "Baseline"));
	const defaultNote = wb("保留现有公开接口。", "Keep the existing public interface.");
	const items = [
		{
			name: "direction",
			required: true,
			choices: [
				{ value: "tool-calls" },
				{ value: "approvals" },
				{ value: "handoffs", disabled: true },
			],
		},
		{
			name: "signals",
			required: true,
			choices: [{ value: "progress" }, { value: "decisions" }, { value: "risks" }],
		},
		{ name: "notes" },
	] as const;
	const initialResult = () => ({
		count: 0,
		entries: [] as { name: string; value: string }[],
		noteStatus: "answered" as QuestionnaireItemStatus,
	});
	let results = $state({ current: initialResult(), before: initialResult() });
	let forms = $state<Record<Pane, HTMLFormElement | null>>({ current: null, before: null });
	function resetResult(pane: Pane) {
		results[pane] = initialResult();
	}
	// Stable attachments clear host-only feedback on mount, not on tuning CSS changes.
	// The primitive owns both the current item and every answer; neither outlives its form.
	const mounts = {
		current: () => resetResult("current"),
		before: () => resetResult("before"),
	};
	function submit(pane: Pane, event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		results[pane].entries = Array.from(formData, ([name, value]) => ({
			name,
			value: String(value),
		}));
		results[pane].count++;
	}
</script>

{#snippet canvas(pane: Pane)}
	<div class="grid min-w-0 gap-6 p-4 md:p-6" {@attach mounts[pane]}>
		<p class="text-xs text-muted-foreground">
			{wb(
				"本地三题：必答单选、必答多选和可跳过的备注。仅展示原生 FormData，不发送请求。 两侧独立；退出比较再进入时，对照侧是新问卷。调整几何或明暗不会重建草稿问卷。 参数按 4px 间距基准标注，实际留白跟随样式的 spacing。",
				"Three local questions: one required single choice, one required multiple choice, and optional notes. Submitting shows native FormData without a request. Each pane is independent; reopening comparison starts a fresh baseline questionnaire. Geometry and theme changes preserve the draft. Spacing uses 4px base units scaled by the style.",
			)}
		</p>
		<Questionnaire.Root
			id={`${id}-${pane}-form`}
			bind:ref={forms[pane]}
			aria-label={workbenchChinese()
				? `${label(pane)}本地问卷`
				: `${label(pane)} local questionnaire`}
			{items}
			defaultItem="direction"
			shortcuts="letters"
			messages={workbenchChinese()
				? undefined
				: {
						progressLabel: "Questionnaire progress",
						progress: (current, total) => `Question ${current} of ${total}`,
						requiredError: "Choose an answer to continue.",
						optionalError: "Choose an answer or skip this question.",
					}}
			onReset={() => resetResult(pane)}
			onSubmit={(event) => submit(pane, event)}
		>
			<Questionnaire.Progress
				aria-label={workbenchChinese()
					? `${label(pane)}问卷进度`
					: `${label(pane)} questionnaire progress`}
			/>
			<Questionnaire.Item name="direction" required>
				<Questionnaire.Title
					>{wb("下一步优先完善什么？", "What should we improve next?")}</Questionnaire.Title
				>
				<Questionnaire.Description>
					{wb(
						"请选择一个方向，也可填写其他方向；未回答时点击下一步会显示错误并聚焦答案。",
						"Choose or enter a direction. If you continue without answering, the answer field receives focus and shows an error.",
					)}
				</Questionnaire.Description>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="tool-calls">
						<span class="font-medium">{wb("工具调用时间线", "Tool call timeline")}</span>
						<Questionnaire.ChoiceDescription>
							{wb(
								"展示任务执行顺序、调用结果和较长说明，检查窄画布中的选项换行。",
								"Show task order, call results, and longer descriptions to check how options wrap on narrow canvases.",
							)}
						</Questionnaire.ChoiceDescription>
					</Questionnaire.Choice>
					<Questionnaire.Choice value="approvals"
						>{wb("敏感操作确认", "Confirmation for sensitive actions")}</Questionnaire.Choice
					>
					<Questionnaire.Choice value="handoffs" disabled
						>{wb("子任务交接（暂未启用）", "Subtask handoff (not enabled)")}</Questionnaire.Choice
					>
					<Questionnaire.Input
						aria-label={workbenchChinese()
							? `${label(pane)}问卷的其他完善方向`
							: `${label(pane)} questionnaire: other improvement`}
						placeholder={wb("填写其他方向", "Enter another direction")}
					/>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Questionnaire.Item>
			<Questionnaire.Item name="signals" multiple required>
				<Questionnaire.Title
					>{wb(
						"进度更新应包含哪些信息？",
						"What should progress updates include?",
					)}</Questionnaire.Title
				>
				<Questionnaire.Description>
					{wb(
						"至少选择或填写一项。可同时选择多项，提交结果会保留同名字段的所有值。",
						"Choose or enter at least one answer. Multiple selections preserve all values for the same field on submission.",
					)}
				</Questionnaire.Description>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="progress"
						>{wb("当前进度", "Current progress")}</Questionnaire.Choice
					>
					<Questionnaire.Choice value="decisions"
						>{wb("已做决定", "Decisions made")}</Questionnaire.Choice
					>
					<Questionnaire.Choice value="risks"
						>{wb("风险与阻碍", "Risks and blockers")}</Questionnaire.Choice
					>
					<Questionnaire.Input
						aria-label={workbenchChinese()
							? `${label(pane)}问卷的其他进度信息`
							: `${label(pane)} questionnaire: other progress details`}
						placeholder={wb("补充其他信息", "Add more information")}
					/>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Questionnaire.Item>
			<Questionnaire.Item
				name="notes"
				onStatusChange={(status) => (results[pane].noteStatus = status)}
			>
				<Questionnaire.Title
					>{wb("还有什么需要注意？", "Anything else to consider?")}</Questionnaire.Title
				>
				<Questionnaire.Description>
					{wb(
						"这题可以明确跳过。清空后直接提交仍会校验；跳过会提交前两题，结果中不包含备注字段。",
						"You can explicitly skip this question. Submitting a blank answer still triggers validation. Skipping submits the first two answers without a notes field.",
					)}
				</Questionnaire.Description>
				<Questionnaire.Input
					aria-label={workbenchChinese()
						? `${label(pane)}问卷的补充备注`
						: `${label(pane)} questionnaire notes`}
					defaultValue={defaultNote}
					placeholder={wb("填写备注，或跳过此题", "Enter notes or skip this question")}
				/>
				<Questionnaire.Error />
			</Questionnaire.Item>
			<Questionnaire.Actions>
				<Questionnaire.Previous
					aria-label={workbenchChinese()
						? `${label(pane)}问卷：上一步`
						: `${label(pane)} questionnaire: previous step`}
				>
					{wb("上一步", "Previous")}
				</Questionnaire.Previous>
				<Questionnaire.Skip
					aria-label={workbenchChinese()
						? `${label(pane)}问卷：跳过备注`
						: `${label(pane)} questionnaire: skip notes`}>{wb("跳过", "Skip")}</Questionnaire.Skip
				>
				<Questionnaire.Next
					aria-label={workbenchChinese()
						? `${label(pane)}问卷：下一步`
						: `${label(pane)} questionnaire: next step`}>{wb("下一步", "Next")}</Questionnaire.Next
				>
				<Questionnaire.Submit
					aria-label={workbenchChinese()
						? `${label(pane)}问卷：提交答案`
						: `${label(pane)} questionnaire: submit answers`}
				>
					{wb("提交答案", "Submit answers")}
				</Questionnaire.Submit>
			</Questionnaire.Actions>
		</Questionnaire.Root>
		<div class="flex flex-wrap gap-2">
			<Button
				type="button"
				variant="outline"
				size="sm"
				aria-label={workbenchChinese()
					? `${label(pane)}问卷：恢复默认答案`
					: `${label(pane)} questionnaire: restore defaults`}
				onclick={() => forms[pane]?.reset()}>{wb("恢复默认答案", "Restore default answers")}</Button
			>
		</div>
		<section
			class="grid min-w-0 gap-2"
			aria-label={workbenchChinese()
				? `${label(pane)}本地提交结果`
				: `${label(pane)} local submission result`}
		>
			<p role="status" class="text-xs text-muted-foreground">
				{wb("本地提交", "Local submissions:")}
				{results[pane].count}
				{wb("次；备注状态：", "; notes: ")}{results[pane].noteStatus === "skipped"
					? wb("已跳过", "Skipped")
					: results[pane].noteStatus === "answered"
						? wb("已回答", "Answered")
						: wb("未回答", "Unanswered")}{wb(
					"。恢复默认答案会清除提交结果，并返回第一题、恢复预填备注。",
					". Restoring defaults clears the result, returns to the first question, and restores the prefilled notes.",
				)}
			</p>
			{#if results[pane].count > 0}
				<pre
					class="min-w-0 rounded-md border p-3 text-xs break-words whitespace-pre-wrap">{JSON.stringify(
						results[pane].entries,
						null,
						2,
					)}</pre>
			{/if}
		</section>
	</div>
{/snippet}

<ComponentTuner spec={QUESTIONNAIRE_SPEC} {canvas}>{@render children()}</ComponentTuner>
