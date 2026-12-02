<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		none = "None",
		shareContext = "Share context",
		existingTests = "Existing tests",
		contextSelected = "Context selected",
		relevantSourceFiles = "Relevant source files",
		recentCommitHistory = "Recent commit history",
		architectureDocumentation = "Architecture documentation",
		whatContextShouldTheAgentInspect = "What context should the agent inspect?",
		context0 = "Context: {0}",
		selectEverySourceThatMayAffect = "Select every source that may affect the implementation.",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{
			choices: [{ value: "source" }, { value: "tests" }, { value: "docs" }, { value: "history" }],
			name: "context",
			required: true,
		},
	] as const;

	const answerLabels: Record<string, string> = $derived({
		source: relevantSourceFiles,
		tests: existingTests,
		docs: architectureDocumentation,
		history: recentCommitHistory,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const context = new FormData(event.currentTarget as HTMLFormElement).getAll("context");
		toast(contextSelected, {
			description: context0.replace("{0}", () =>
				answerLabel(context.map(answerLabel).join(", ") || none)
			),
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
	<Questionnaire.Item name="context" multiple required>
		<Questionnaire.Title>{whatContextShouldTheAgentInspect}</Questionnaire.Title>
		<Questionnaire.Description>
			{selectEverySourceThatMayAffect}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="source">{relevantSourceFiles}</Questionnaire.Choice>
			<Questionnaire.Choice value="tests">{existingTests}</Questionnaire.Choice>
			<Questionnaire.Choice value="docs">{architectureDocumentation}</Questionnaire.Choice>
			<Questionnaire.Choice value="history">{recentCommitHistory}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Submit>{shareContext}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
