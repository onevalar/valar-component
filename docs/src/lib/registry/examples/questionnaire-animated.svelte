<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		next = "Next",
		noneText = "None",
		saveWorkflow = "Save workflow",
		targetedChecks = "Targeted checks",
		conciseSummary = "Concise summary",
		completeTestSuite = "Complete test suite",
		testsAndManualQA = "Tests and manual QA",
		agentWorkflowSaved = "Agent workflow saved",
		detailedReviewHandoff = "Detailed review handoff",
		whatShouldTheAgentDo = "What should the agent do?",
		reviewTheImplementation = "Review the implementation",
		summaryAndChangedFiles = "Summary and changed files",
		debugTheCurrentBehavior = "Debug the current behavior",
		chooseTheTaskForThisRun = "Choose the task for this run.",
		implementTheRequestedChange = "Implement the requested change",
		selectTheVerificationDepth = "Select the verification depth.",
		howShouldTheWorkBeReviewed = "How should the work be reviewed?",
		chooseTheFinalHandoffFormat = "Choose the final handoff format.",
		howShouldTheResultBeDelivered = "How should the result be delivered?",
		task0Review1Delivery2 = "Task: {0} · Review: {1} · Delivery: {2}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "task", required: true },
		{ name: "review", required: true },
		{ name: "delivery", required: true },
	] as const;

	const itemClass =
		"data-active:animate-in data-active:fade-in-0 data-active:slide-in-from-bottom-2 data-active:duration-300 motion-reduce:animate-none";

	const answerLabels: Record<string, string> = $derived({
		implement: implementTheRequestedChange,
		debug: debugTheCurrentBehavior,
		review: reviewTheImplementation,
		targeted: targetedChecks,
		complete: completeTestSuite,
		manual: testsAndManualQA,
		summary: conciseSummary,
		diff: summaryAndChangedFiles,
		handoff: detailedReviewHandoff,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(agentWorkflowSaved, {
			description: task0Review1Delivery2
				.replace("{0}", () => answerLabel(formData.get("task") ?? noneText))
				.replace("{1}", () => answerLabel(formData.get("review") ?? noneText))
				.replace("{2}", () => answerLabel(formData.get("delivery") ?? noneText)),
		});
	}
</script>

<Questionnaire.Root
	messages={{
		progressLabel,
		requiredError,
		optionalError,
		progress: (current, total) =>
			progressFormat.replace("{current}", String(current)).replace("{total}", String(total)),
	}}
	class="mx-auto max-w-md"
	defaultItem="task"
	{items}
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress />

	<Questionnaire.Item class={itemClass} name="task" required>
		<Questionnaire.Title>{whatShouldTheAgentDo}</Questionnaire.Title>
		<Questionnaire.Description>{chooseTheTaskForThisRun}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="implement">{implementTheRequestedChange}</Questionnaire.Choice>
			<Questionnaire.Choice value="debug">{debugTheCurrentBehavior}</Questionnaire.Choice>
			<Questionnaire.Choice value="review">{reviewTheImplementation}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item class={itemClass} name="review" required>
		<Questionnaire.Title>{howShouldTheWorkBeReviewed}</Questionnaire.Title>
		<Questionnaire.Description>{selectTheVerificationDepth}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="targeted">{targetedChecks}</Questionnaire.Choice>
			<Questionnaire.Choice value="complete">{completeTestSuite}</Questionnaire.Choice>
			<Questionnaire.Choice value="manual">{testsAndManualQA}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item class={itemClass} name="delivery" required>
		<Questionnaire.Title>{howShouldTheResultBeDelivered}</Questionnaire.Title>
		<Questionnaire.Description>{chooseTheFinalHandoffFormat}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="summary">{conciseSummary}</Questionnaire.Choice>
			<Questionnaire.Choice value="diff">{summaryAndChangedFiles}</Questionnaire.Choice>
			<Questionnaire.Choice value="handoff">{detailedReviewHandoff}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Next>{next}</Questionnaire.Next>
		<Questionnaire.Submit>{saveWorkflow}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
