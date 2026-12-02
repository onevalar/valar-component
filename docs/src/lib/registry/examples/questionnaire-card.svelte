<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		next = "Next",
		none = "None",
		createTask = "Create task",
		summaryOnly = "Summary only",
		fullReviewHandoff = "Full review handoff",
		agentTaskCreated = "Agent task created",
		fixTheFailingTests = "Fix the failing tests",
		refactorTheDataLayer = "Refactor the data layer",
		summaryAndChangedFiles = "Summary and changed files",
		updateTheIntegrationGuide = "Update the integration guide",
		whatShouldTheAgentWorkOn = "What should the agent work on?",
		whatShouldTheFinalHandoffInclude = "What should the final handoff include?",
		pickTheLevelOfDetailNeeded = "Pick the level of detail needed for review.",
		chooseTheTaskThatShouldBe = "Choose the task that should be handled next.",
		task0Handoff1 = "Task: {0} · Handoff: {1}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{
			choices: [{ value: "fix" }, { value: "refactor" }, { value: "docs" }],
			name: "task",
			required: true,
		},
		{
			choices: [{ value: "summary" }, { value: "files" }, { value: "review" }],
			name: "output",
			required: true,
		},
	] as const;

	const uid = $props.id();
	const taskTitleId = `${uid}-task`;
	const outputTitleId = `${uid}-output`;

	const answerLabels: Record<string, string> = $derived({
		fix: fixTheFailingTests,
		refactor: refactorTheDataLayer,
		docs: updateTheIntegrationGuide,
		summary: summaryOnly,
		files: summaryAndChangedFiles,
		review: fullReviewHandoff,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(agentTaskCreated, {
			description: task0Handoff1
				.replace("{0}", () => answerLabel(formData.get("task") ?? none))
				.replace("{1}", () => answerLabel(formData.get("output") ?? none)),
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
	shortcuts="numbers"
	onSubmit={handleSubmit}
>
	<Card.Root>
		<Questionnaire.Item aria-labelledby={taskTitleId} name="task" required>
			<Card.Header>
				<Questionnaire.Title id={taskTitleId}>
					{#snippet child({ props })}
						<Card.Title {...props}>{whatShouldTheAgentWorkOn}</Card.Title>
					{/snippet}
				</Questionnaire.Title>
				<Questionnaire.Description>
					{#snippet child({ props })}
						<Card.Description {...props}>{chooseTheTaskThatShouldBe}</Card.Description>
					{/snippet}
				</Questionnaire.Description>
				<Card.Action>
					<Questionnaire.Progress />
				</Card.Action>
			</Card.Header>
			<Card.Content>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="fix">{fixTheFailingTests}</Questionnaire.Choice>
					<Questionnaire.Choice value="refactor">{refactorTheDataLayer}</Questionnaire.Choice>
					<Questionnaire.Choice value="docs">{updateTheIntegrationGuide}</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Card.Content>
		</Questionnaire.Item>

		<Questionnaire.Item aria-labelledby={outputTitleId} name="output" required>
			<Card.Header>
				<Questionnaire.Title id={outputTitleId}>
					{#snippet child({ props })}
						<Card.Title {...props}>{whatShouldTheFinalHandoffInclude}</Card.Title>
					{/snippet}
				</Questionnaire.Title>
				<Questionnaire.Description>
					{#snippet child({ props })}
						<Card.Description {...props}>{pickTheLevelOfDetailNeeded}</Card.Description>
					{/snippet}
				</Questionnaire.Description>
				<Card.Action>
					<Questionnaire.Progress />
				</Card.Action>
			</Card.Header>
			<Card.Content>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="summary">{summaryOnly}</Questionnaire.Choice>
					<Questionnaire.Choice value="files">{summaryAndChangedFiles}</Questionnaire.Choice>
					<Questionnaire.Choice value="review">{fullReviewHandoff}</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Card.Content>
		</Questionnaire.Item>

		<Card.Footer>
			<Questionnaire.Actions class="w-full">
				<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
				<Questionnaire.Next>{next}</Questionnaire.Next>
				<Questionnaire.Submit>{createTask}</Questionnaire.Submit>
			</Questionnaire.Actions>
		</Card.Footer>
	</Card.Root>
</Questionnaire.Root>
