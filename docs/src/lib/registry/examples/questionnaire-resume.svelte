<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		next = "Next",
		none = "None",
		updateDraft = "Update draft",
		resetChanges = "Reset changes",
		singleCutover = "Single cutover",
		draftUpdated = "Draft updated",
		runTheTypecheck = "Run the typecheck",
		runMigrationTests = "Run migration tests",
		savedMigrationNote = "Saved migration note",
		incrementalMigration = "Incremental migration",
		savedAnswersRestored = "Saved answers restored",
		performAManualSmokeTest = "Perform a manual smoke test",
		whatKindOfMigrationIsThis = "What kind of migration is this?",
		thisNoteWasSavedWithThe = "This note was saved with the draft.",
		howShouldTheMigrationBeVerified = "How should the migration be verified?",
		anythingElseTheAgentShouldRemember = "Anything else the agent should remember?",
		thisAnswerWasSavedDuringThe = "This answer was saved during the previous session.",
		theseChecksWereSelectedDuringThe = "These checks were selected during the previous session.",
		migration0Verification1Notes2 = "Migration: {0} · Verification: {1} · Notes: {2}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
		savedNote = "Keep the existing public API stable.",
	} = $props();

	const items = [
		{ name: "change", required: true },
		{ name: "verification", required: true },
		{ name: "notes" },
	] as const;

	const answerLabels: Record<string, string> = $derived({
		incremental: incrementalMigration,
		cutover: singleCutover,
		tests: runMigrationTests,
		typecheck: runTheTypecheck,
		manual: performAManualSmokeTest,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		const answers = {
			change: formData.get("change"),
			verification: formData.getAll("verification"),
			notes: formData.get("notes"),
		};

		toast(draftUpdated, {
			description: migration0Verification1Notes2
				.replace("{0}", () => answerLabel(answers.change ?? none))
				.replace("{1}", () => answerLabel(answers.verification.map(answerLabel).join(", ") || none))
				.replace("{2}", () => answerLabel(answers.notes || none)),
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
	defaultItem="verification"
	{items}
	onReset={() => toast(savedAnswersRestored)}
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress />

	<Questionnaire.Item name="change" required>
		<Questionnaire.Title>{whatKindOfMigrationIsThis}</Questionnaire.Title>
		<Questionnaire.Description>
			{thisAnswerWasSavedDuringThe}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="incremental" defaultChecked
				>{incrementalMigration}</Questionnaire.Choice
			>
			<Questionnaire.Choice value="cutover">{singleCutover}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="verification" multiple required>
		<Questionnaire.Title>{howShouldTheMigrationBeVerified}</Questionnaire.Title>
		<Questionnaire.Description>
			{theseChecksWereSelectedDuringThe}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="tests" defaultChecked>{runMigrationTests}</Questionnaire.Choice>
			<Questionnaire.Choice value="typecheck" defaultChecked>{runTheTypecheck}</Questionnaire.Choice
			>
			<Questionnaire.Choice value="manual">{performAManualSmokeTest}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="notes">
		<Questionnaire.Title>{anythingElseTheAgentShouldRemember}</Questionnaire.Title>
		<Questionnaire.Description>{thisNoteWasSavedWithThe}</Questionnaire.Description>
		<Questionnaire.Input aria-label={savedMigrationNote} defaultValue={savedNote} />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Button type="reset" variant="outline">{resetChanges}</Button>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Next>{next}</Questionnaire.Next>
		<Questionnaire.Submit>{updateDraft}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
