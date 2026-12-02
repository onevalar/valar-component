<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		next = "Next",
		none = "None",
		saveWorkflow = "Save workflow",
		targetedTests = "Targeted tests",
		changeScope = "Change scope",
		verification = "Verification",
		finalOutput = "Final output",
		conciseSummary = "Concise summary",
		currentCheckpoint = "Current checkpoint:",
		onlyTheTargetComponent = "Only the target component",
		theCompleteFeatureArea = "The complete feature area",
		whatMayTheAgentChange = "What may the agent change?",
		summaryWithChangedFiles = "Summary with changed files",
		componentAndRelatedTests = "Component and related tests",
		packageTestsAndTypecheck = "Package tests and typecheck",
		fullWorkspaceVerification = "Full workspace verification",
		agentWorkflowConfigured = "Agent workflow configured",
		detailedImplementationHandoff = "Detailed implementation handoff",
		whichVerificationLevelShouldItUse = "Which verification level should it use?",
		whatShouldTheAgentReturnWhen = "What should the agent return when finished?",
		theHostStoresTheActiveCheckpoint = "The host stores the active checkpoint while Questionnaire navigates.",
		scope0Verification1Output2 = "Scope: {0} · Verification: {1} · Output: {2}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "scope", required: true },
		{ name: "checks", required: true },
		{ name: "output", required: true },
	] as const;

	const itemLabels: Record<string, string> = $derived({
		scope: changeScope,
		checks: verification,
		output: finalOutput,
	});

	let item = $state("scope");

	const answerLabels: Record<string, string> = $derived({
		component: onlyTheTargetComponent,
		tests: componentAndRelatedTests,
		feature: theCompleteFeatureArea,
		targeted: targetedTests,
		package: packageTestsAndTypecheck,
		full: fullWorkspaceVerification,
		summary: conciseSummary,
		diff: summaryWithChangedFiles,
		handoff: detailedImplementationHandoff,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(agentWorkflowConfigured, {
			description: scope0Verification1Output2
				.replace("{0}", () => answerLabel(formData.get("scope") ?? none))
				.replace("{1}", () => answerLabel(formData.get("checks") ?? none))
				.replace("{2}", () => answerLabel(formData.get("output") ?? none)),
		});
	}
</script>

<div class="relative mx-auto flex h-full w-full max-w-md flex-col">
	<p class="absolute end-0 top-0 text-sm text-muted-foreground" role="status">
		{currentCheckpoint}
		{itemLabels[item]}
	</p>

	<Questionnaire.Root
		messages={{
			progressLabel,
			requiredError,
			optionalError,
			progress: (current, total) =>
				progressFormat.replace("{current}", String(current)).replace("{total}", String(total)),
		}}
		class="mt-auto"
		bind:item
		{items}
		onSubmit={handleSubmit}
	>
		<Questionnaire.Progress />

		<Questionnaire.Item name="scope" required>
			<Questionnaire.Title>{whatMayTheAgentChange}</Questionnaire.Title>
			<Questionnaire.Description>
				{theHostStoresTheActiveCheckpoint}
			</Questionnaire.Description>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="component">{onlyTheTargetComponent}</Questionnaire.Choice>
				<Questionnaire.Choice value="tests">{componentAndRelatedTests}</Questionnaire.Choice>
				<Questionnaire.Choice value="feature">{theCompleteFeatureArea}</Questionnaire.Choice>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>

		<Questionnaire.Item name="checks" required>
			<Questionnaire.Title>{whichVerificationLevelShouldItUse}</Questionnaire.Title>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="targeted">{targetedTests}</Questionnaire.Choice>
				<Questionnaire.Choice value="package">{packageTestsAndTypecheck}</Questionnaire.Choice>
				<Questionnaire.Choice value="full">{fullWorkspaceVerification}</Questionnaire.Choice>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>

		<Questionnaire.Item name="output" required>
			<Questionnaire.Title>{whatShouldTheAgentReturnWhen}</Questionnaire.Title>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="summary">{conciseSummary}</Questionnaire.Choice>
				<Questionnaire.Choice value="diff">{summaryWithChangedFiles}</Questionnaire.Choice>
				<Questionnaire.Choice value="handoff">{detailedImplementationHandoff}</Questionnaire.Choice>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>

		<Questionnaire.Actions>
			<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
			<Questionnaire.Next>{next}</Questionnaire.Next>
			<Questionnaire.Submit>{saveWorkflow}</Questionnaire.Submit>
		</Questionnaire.Actions>
	</Questionnaire.Root>
</div>
