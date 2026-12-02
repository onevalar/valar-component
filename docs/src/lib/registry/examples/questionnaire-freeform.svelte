<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		none = "None",
		useThisApproach = "Use this approach",
		approachSelected = "Approach selected",
		describeAnotherApproach = "Describe another approach…",
		anotherRefactoringApproach = "Another refactoring approach",
		makeTheSmallestSafeChange = "Make the smallest safe change",
		refactorOneModuleAtATime = "Refactor one module at a time",
		approach0 = "Approach: {0}",
		replaceTheImplementationCompletely = "Replace the implementation completely",
		howShouldTheAgentApproachThis = "How should the agent approach this refactor?",
		chooseAStrategyOrWriteA = "Choose a strategy or write a more specific instruction.",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{
			choices: [{ value: "incremental" }, { value: "module" }, { value: "rewrite" }],
			name: "approach",
			required: true,
		},
	] as const;

	const answerLabels: Record<string, string> = $derived({
		incremental: makeTheSmallestSafeChange,
		module: refactorOneModuleAtATime,
		rewrite: replaceTheImplementationCompletely,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const approach = new FormData(event.currentTarget as HTMLFormElement).get("approach");
		toast(approachSelected, {
			description: approach0.replace("{0}", () => answerLabel(approach ?? none)),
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
	{items}
	shortcuts="letters"
	onSubmit={handleSubmit}
>
	<Questionnaire.Item name="approach" required>
		<Questionnaire.Title>{howShouldTheAgentApproachThis}</Questionnaire.Title>
		<Questionnaire.Description>
			{chooseAStrategyOrWriteA}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="incremental">{makeTheSmallestSafeChange}</Questionnaire.Choice>
			<Questionnaire.Choice value="module">{refactorOneModuleAtATime}</Questionnaire.Choice>
			<Questionnaire.Choice value="rewrite"
				>{replaceTheImplementationCompletely}</Questionnaire.Choice
			>
			<Questionnaire.Input
				aria-label={anotherRefactoringApproach}
				placeholder={describeAnotherApproach}
			/>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Submit>{useThisApproach}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
