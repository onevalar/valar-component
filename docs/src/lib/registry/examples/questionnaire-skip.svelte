<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import type { QuestionnaireItemStatus } from "@valar/svelte-primitives/questionnaire";

	let {
		next = "Next",
		none = "None",
		bugFix = "Bug fix",
		refactor = "Refactor",
		skippedText = "Skipped",
		newFeature = "New feature",
		submitBrief = "Submit brief",
		runTheTestSuite = "Run the test suite",
		reviewTheFinalDiff = "Review the final diff",
		testsAndDiffReview = "Tests and diff review",
		doNotAddDependencies = "Do not add dependencies",
		preserveThePublicAPI = "Preserve the public API",
		agentBriefSubmitted = "Agent brief submitted",
		doNotChangeTheDatabase = "Do not change the database",
		whatKindOfChangeIsThis = "What kind of change is this?",
		describeAnotherConstraint = "Describe another constraint…",
		howShouldTheWorkBeReviewed = "How should the work be reviewed?",
		anotherImplementationConstraint = "Another implementation constraint",
		areThereAnyImplementationConstraints = "Are there any implementation constraints?",
		chooseTheCategoryThatBestDescribes = "Choose the category that best describes the work.",
		answerIfNeededOrIntentionallySkip = "Answer if needed, or intentionally skip this question.",
		chooseTheChecksTheAgentShould = "Choose the checks the agent should complete before handoff.",
		task0Constraints1Review2 = "Task: {0} · Constraints: {1} · Review: {2}",
		previousLabel = "Previous",
		skipLabel = "Skip",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "task", required: true },
		{ name: "constraints" },
		{ name: "review", required: true },
	] as const;

	let constraintStatus = $state<QuestionnaireItemStatus>("unanswered");

	const answerLabels: Record<string, string> = $derived({
		feature: newFeature,
		fix: bugFix,
		refactor: refactor,
		"no-dependencies": doNotAddDependencies,
		"no-migrations": doNotChangeTheDatabase,
		"preserve-api": preserveThePublicAPI,
		tests: runTheTestSuite,
		diff: reviewTheFinalDiff,
		both: testsAndDiffReview,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		const answers = {
			task: formData.get("task"),
			constraints: formData.get("constraints"),
			constraintStatus,
			review: formData.get("review"),
		};

		toast(agentBriefSubmitted, {
			description: task0Constraints1Review2
				.replace("{0}", () => answerLabel(answers.task ?? none))
				.replace("{1}", () =>
					answerLabel(
						answers.constraintStatus === "skipped" ? skippedText : (answers.constraints ?? none)
					)
				)
				.replace("{2}", () => answerLabel(answers.review ?? none)),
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

	<Questionnaire.Item name="task" required>
		<Questionnaire.Title>{whatKindOfChangeIsThis}</Questionnaire.Title>
		<Questionnaire.Description>
			{chooseTheCategoryThatBestDescribes}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="feature">{newFeature}</Questionnaire.Choice>
			<Questionnaire.Choice value="fix">{bugFix}</Questionnaire.Choice>
			<Questionnaire.Choice value="refactor">{refactor}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="constraints" onStatusChange={(status) => (constraintStatus = status)}>
		<Questionnaire.Title>{areThereAnyImplementationConstraints}</Questionnaire.Title>
		<Questionnaire.Description>
			{answerIfNeededOrIntentionallySkip}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="no-dependencies">{doNotAddDependencies}</Questionnaire.Choice>
			<Questionnaire.Choice value="no-migrations">{doNotChangeTheDatabase}</Questionnaire.Choice>
			<Questionnaire.Choice value="preserve-api">{preserveThePublicAPI}</Questionnaire.Choice>
			<Questionnaire.Input
				aria-label={anotherImplementationConstraint}
				placeholder={describeAnotherConstraint}
			/>
		</Questionnaire.Choices>
	</Questionnaire.Item>

	<Questionnaire.Item name="review" required>
		<Questionnaire.Title>{howShouldTheWorkBeReviewed}</Questionnaire.Title>
		<Questionnaire.Description>
			{chooseTheChecksTheAgentShould}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="tests">{runTheTestSuite}</Questionnaire.Choice>
			<Questionnaire.Choice value="diff">{reviewTheFinalDiff}</Questionnaire.Choice>
			<Questionnaire.Choice value="both">{testsAndDiffReview}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Skip>{skipLabel}</Questionnaire.Skip>
		<Questionnaire.Next>{next}</Questionnaire.Next>
		<Questionnaire.Submit>{submitBrief}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
