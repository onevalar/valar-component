<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Dialog from "$lib/registry/ui/dialog/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		closeLabel = "Close",
		next = "Next",
		cancel = "Cancel",
		none = "None",
		sendAnswer = "Send answer",
		packageTests = "Package tests",
		componentOnly = "Component only",
		targetedTests = "Targeted tests",
		openClarification = "Open clarification",
		clarificationSent = "Clarification sent",
		whichFilesAreInScope = "Which files are in scope?",
		completeFeatureDirectory = "Complete feature directory",
		anyRelatedWorkspaceFile = "Any related workspace file",
		fullWorkspaceVerification = "Full workspace verification",
		howMuchVerificationIsNeeded = "How much verification is needed?",
		chooseHowBroadlyTheAgentCan = "Choose how broadly the agent can update the workspace.",
		chooseTheChecksTheAgentShould = "Choose the checks the agent should run before handoff.",
		scope0Verification1 = "Scope: {0} · Verification: {1}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "scope", required: true },
		{ name: "tests", required: true },
	] as const;

	let open = $state(false);

	const answerLabels: Record<string, string> = $derived({
		component: componentOnly,
		feature: completeFeatureDirectory,
		workspace: anyRelatedWorkspaceFile,
		targeted: targetedTests,
		package: packageTests,
		full: fullWorkspaceVerification,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		open = false;
		toast(clarificationSent, {
			description: scope0Verification1
				.replace("{0}", () => answerLabel(formData.get("scope") ?? none))
				.replace("{1}", () => answerLabel(formData.get("tests") ?? none)),
		});
	}
</script>

<Dialog.Root bind:open>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="outline">{openClarification}</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content {closeLabel}>
		<Questionnaire.Root
			messages={{
				progressLabel,
				requiredError,
				optionalError,
				progress: (current, total) =>
					progressFormat.replace("{current}", String(current)).replace("{total}", String(total)),
			}}
			defaultItem="scope"
			{items}
			onSubmit={handleSubmit}
		>
			<Questionnaire.Item name="scope" required>
				<Dialog.Header>
					<Questionnaire.Progress />
					<Questionnaire.Title>
						{#snippet child({ props })}
							<Dialog.Title {...props}>{whichFilesAreInScope}</Dialog.Title>
						{/snippet}
					</Questionnaire.Title>
					<Questionnaire.Description>
						{#snippet child({ props })}
							<Dialog.Description {...props}>
								{chooseHowBroadlyTheAgentCan}
							</Dialog.Description>
						{/snippet}
					</Questionnaire.Description>
				</Dialog.Header>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="component">{componentOnly}</Questionnaire.Choice>
					<Questionnaire.Choice value="feature">{completeFeatureDirectory}</Questionnaire.Choice>
					<Questionnaire.Choice value="workspace">{anyRelatedWorkspaceFile}</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Questionnaire.Item>

			<Questionnaire.Item name="tests" required>
				<Dialog.Header>
					<Questionnaire.Progress />
					<Questionnaire.Title>
						{#snippet child({ props })}
							<Dialog.Title {...props}>{howMuchVerificationIsNeeded}</Dialog.Title>
						{/snippet}
					</Questionnaire.Title>
					<Questionnaire.Description>
						{#snippet child({ props })}
							<Dialog.Description {...props}>
								{chooseTheChecksTheAgentShould}
							</Dialog.Description>
						{/snippet}
					</Questionnaire.Description>
				</Dialog.Header>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="targeted">{targetedTests}</Questionnaire.Choice>
					<Questionnaire.Choice value="package">{packageTests}</Questionnaire.Choice>
					<Questionnaire.Choice value="full">{fullWorkspaceVerification}</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error />
			</Questionnaire.Item>

			<Dialog.Footer>
				<Dialog.Close>
					{#snippet child({ props })}
						<Button {...props} type="button" variant="outline">{cancel}</Button>
					{/snippet}
				</Dialog.Close>
				<Questionnaire.Actions>
					<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
					<Questionnaire.Next>{next}</Questionnaire.Next>
					<Questionnaire.Submit>{sendAnswer}</Questionnaire.Submit>
				</Questionnaire.Actions>
			</Dialog.Footer>
		</Questionnaire.Root>
	</Dialog.Content>
</Dialog.Root>
