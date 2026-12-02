<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		next = "Next",
		none = "None",
		preview = "Preview",
		staging = "Staging",
		isolatedSandbox = "Isolated sandbox",
		notApplicable = "Not applicable",
		saveExecutionPlan = "Save execution plan",
		beforeWritingFiles = "Before writing files",
		executionPlanSaved = "Execution plan saved",
		beforeRunningCommands = "Before running commands",
		localWorkspace = "Local workspace",
		cloudWorkspace = "Cloud workspace",
		onlyForSensitiveActions = "Only for sensitive actions",
		whereShouldTheAgentRun = "Where should the agent run?",
		whichCloudEnvironmentShouldItUse = "Which cloud environment should it use?",
		whenShouldTheAgentRequestApproval = "When should the agent request approval?",
		cloudRunsAddAnEnvironmentQuestion = "Cloud runs add an environment question to this flow.",
		runtime0Environment1Approval2 = "Runtime: {0} · Environment: {1} · Approval: {2}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	let runtime = $state("local");
	const items = $derived([
		{ name: "runtime", required: true },
		{
			disabled: runtime !== "cloud",
			name: "environment",
			required: true,
		},
		{ name: "approval", required: true },
	]);

	const answerLabels: Record<string, string> = $derived({
		local: localWorkspace,
		cloud: cloudWorkspace,
		preview: preview,
		staging: staging,
		isolated: isolatedSandbox,
		writes: beforeWritingFiles,
		commands: beforeRunningCommands,
		sensitive: onlyForSensitiveActions,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(executionPlanSaved, {
			description: runtime0Environment1Approval2
				.replace("{0}", () => answerLabel(formData.get("runtime") ?? none))
				.replace("{1}", () => answerLabel(formData.get("environment") ?? notApplicable))
				.replace("{2}", () => answerLabel(formData.get("approval") ?? none)),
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
	defaultItem="runtime"
	{items}
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress />

	<Questionnaire.Item name="runtime" required>
		<Questionnaire.Title>{whereShouldTheAgentRun}</Questionnaire.Title>
		<Questionnaire.Description>
			{cloudRunsAddAnEnvironmentQuestion}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice
				checked={runtime === "local"}
				value="local"
				onChange={() => (runtime = "local")}
			>
				{localWorkspace}
			</Questionnaire.Choice>
			<Questionnaire.Choice
				checked={runtime === "cloud"}
				value="cloud"
				onChange={() => (runtime = "cloud")}
			>
				{cloudWorkspace}
			</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item disabled={runtime !== "cloud"} name="environment" required>
		<Questionnaire.Title>{whichCloudEnvironmentShouldItUse}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="preview">{preview}</Questionnaire.Choice>
			<Questionnaire.Choice value="staging">{staging}</Questionnaire.Choice>
			<Questionnaire.Choice value="isolated">{isolatedSandbox}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="approval" required>
		<Questionnaire.Title>{whenShouldTheAgentRequestApproval}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="writes">{beforeWritingFiles}</Questionnaire.Choice>
			<Questionnaire.Choice value="commands">{beforeRunningCommands}</Questionnaire.Choice>
			<Questionnaire.Choice value="sensitive">{onlyForSensitiveActions}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Next>{next}</Questionnaire.Next>
		<Questionnaire.Submit>{saveExecutionPlan}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
