<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import type { QuestionnaireItemStatus } from "@valar/svelte-primitives/questionnaire";

	let {
		tests = "Tests",
		none = "None",
		next = "Next",
		projectFiles = "Project files",
		testsAndTypes = "Tests and types",
		savePermissions = "Save permissions",
		permissionsSaved = "Permissions saved",
		projectFilesAndTests = "Project files and tests",
		whatMayTheAgentModify = "What may the agent modify?",
		testsTypesAndVisualQA = "Tests, types, and visual QA",
		filesTestsAndConfiguration = "Files, tests, and configuration",
		whatMustPassBeforeCompletion = "What must pass before completion?",
		nextIsIntentionallyDisabledUntilAn = "Next is intentionally disabled until an answer is selected.",
		permission0Verification1 = "Permission: {0} · Verification: {1}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "permission", required: true },
		{ name: "verification", required: true },
	] as const;

	type ItemName = "permission" | "verification";

	let item = $state<ItemName>("permission");
	let statuses = $state<Record<ItemName, QuestionnaireItemStatus>>({
		permission: "unanswered",
		verification: "unanswered",
	});
	const unanswered = $derived(statuses[item] === "unanswered");

	function setStatus(name: ItemName, status: QuestionnaireItemStatus) {
		statuses = { ...statuses, [name]: status };
	}

	const answerLabels: Record<string, string> = $derived({
		"permission:files": projectFiles,
		"permission:tests": projectFilesAndTests,
		"permission:config": filesTestsAndConfiguration,
		"verification:tests": tests,
		"verification:types": testsAndTypes,
		"verification:all": testsTypesAndVisualQA,
	});

	function answerLabel(formData: FormData, field: string) {
		return answerLabels[`${field}:${formData.get(field)}`] ?? none;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(permissionsSaved, {
			description: permission0Verification1
				.replace("{0}", () => answerLabel(formData, "permission"))
				.replace("{1}", () => answerLabel(formData, "verification")),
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
	bind:item
	{items}
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress />

	<Questionnaire.Item
		name="permission"
		required
		onStatusChange={(status) => setStatus("permission", status)}
	>
		<Questionnaire.Title>{whatMayTheAgentModify}</Questionnaire.Title>
		<Questionnaire.Description>
			{nextIsIntentionallyDisabledUntilAn}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="files">{projectFiles}</Questionnaire.Choice>
			<Questionnaire.Choice value="tests">{projectFilesAndTests}</Questionnaire.Choice>
			<Questionnaire.Choice value="config">{filesTestsAndConfiguration}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item
		name="verification"
		required
		onStatusChange={(status) => setStatus("verification", status)}
	>
		<Questionnaire.Title>{whatMustPassBeforeCompletion}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="tests">{tests}</Questionnaire.Choice>
			<Questionnaire.Choice value="types">{testsAndTypes}</Questionnaire.Choice>
			<Questionnaire.Choice value="all">{testsTypesAndVisualQA}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Next
			class="data-[status=unanswered]:opacity-50"
			disabled={unanswered}
			variant="secondary"
		>
			{next}
		</Questionnaire.Next>
		<Questionnaire.Submit disabled={unanswered}>{savePermissions}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
