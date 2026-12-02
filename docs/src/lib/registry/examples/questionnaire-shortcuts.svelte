<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as NativeSelect from "$lib/registry/ui/native-select/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";
	import type { QuestionnaireShortcutMode } from "@valar/svelte-primitives/questionnaire";

	let {
		noneText = "None",
		lettersText = "Letters",
		numbersText = "Numbers",
		noShortcuts = "No shortcuts",
		shortcutStyle = "Shortcut style",
		confirmAction = "Confirm action",
		prepareThePatch = "Prepare the patch",
		runTheRelevantTests = "Run the relevant tests",
		nextActionSelected = "Next action selected",
		inspectTheImplementation = "Inspect the implementation",
		whatShouldTheAgentDoNext = "What should the agent do next?",
		action0Shortcuts1 = "Action: {0} · Shortcuts: {1}",
		useTheDisplayedShortcutOrNavigate = "Use the displayed shortcut or navigate with the keyboard.",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{
			choices: [{ value: "inspect" }, { value: "tests" }, { value: "patch" }],
			name: "action",
			required: true,
		},
	] as const;

	let shortcutSelect = $state("letters");
	const shortcuts = $derived(
		shortcutSelect === "letters" || shortcutSelect === "numbers"
			? (shortcutSelect as QuestionnaireShortcutMode)
			: undefined
	);

	const answerLabels: Record<string, string> = $derived({
		inspect: inspectTheImplementation,
		tests: runTheRelevantTests,
		patch: prepareThePatch,
		none: noShortcuts,
		numbers: numbersText,
		letters: lettersText,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const action = new FormData(event.currentTarget as HTMLFormElement).get("action");
		toast(nextActionSelected, {
			description: action0Shortcuts1
				.replace("{0}", () => answerLabel(action ?? noneText))
				.replace("{1}", () => answerLabel(shortcuts ?? "none")),
		});
	}
</script>

<div class="relative mx-auto flex h-full w-full max-w-md flex-col">
	<NativeSelect.Root
		aria-label={shortcutStyle}
		class="absolute end-0 top-0"
		bind:value={shortcutSelect}
	>
		<NativeSelect.Option value="none">{noShortcuts}</NativeSelect.Option>
		<NativeSelect.Option value="letters">{lettersText}</NativeSelect.Option>
		<NativeSelect.Option value="numbers">{numbersText}</NativeSelect.Option>
	</NativeSelect.Root>

	<Questionnaire.Root
		messages={{
			progressLabel,
			requiredError,
			optionalError,
			progress: (current, total) =>
				progressFormat.replace("{current}", String(current)).replace("{total}", String(total)),
		}}
		class="mt-auto"
		{items}
		{shortcuts}
		onSubmit={handleSubmit}
	>
		<Questionnaire.Item name="action" required>
			<Questionnaire.Title>{whatShouldTheAgentDoNext}</Questionnaire.Title>
			<Questionnaire.Description>
				{useTheDisplayedShortcutOrNavigate}
			</Questionnaire.Description>
			<Questionnaire.Choices>
				<Questionnaire.Choice value="inspect">{inspectTheImplementation}</Questionnaire.Choice>
				<Questionnaire.Choice value="tests">{runTheRelevantTests}</Questionnaire.Choice>
				<Questionnaire.Choice value="patch">{prepareThePatch}</Questionnaire.Choice>
			</Questionnaire.Choices>
			<Questionnaire.Error />
		</Questionnaire.Item>

		<Questionnaire.Actions>
			<Questionnaire.Submit>{confirmAction}</Questionnaire.Submit>
		</Questionnaire.Actions>
	</Questionnaire.Root>
</div>
