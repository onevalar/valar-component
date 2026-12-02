<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		nextText = "Next",
		risksText = "Risks",
		none = "None",
		progressText = "Progress",
		decisionsText = "Decisions",
		nextStep = "Next step",
		startNow = "Start now",
		savePlan = "Save plan",
		toolCallTimeline = "Tool call timeline",
		subAgentHandoffs = "Sub-agent handoffs",
		agentPlanSaved = "Agent plan saved",
		approvalCheckpoints = "Approval checkpoints",
		anotherAgentFeature = "Another agent feature",
		addItToTheBacklog = "Add it to the backlog",
		nextDevelopmentCycle = "Next development cycle",
		whenShouldWorkBegin = "When should work begin?",
		describeAnotherFeature = "Describe another feature…",
		whatShouldTheAgentBuildNext = "What should the agent build next?",
		whatShouldEveryProgressUpdateInclude = "What should every progress update include?",
		showWhatTheAgentRanAnd = "Show what the agent ran and what came back.",
		askBeforeSensitiveOrDestructiveActions = "Ask before sensitive or destructive actions.",
		chooseWhenTheAgentShouldBegin = "Choose when the agent should begin the work.",
		selectAllThatApplyOrSkip = "Select all that apply, or skip this question.",
		chooseADirectionOrDescribeAnother = "Choose a direction or describe another task.",
		makeDelegatedWorkAndResultsEasier = "Make delegated work and results easier to follow.",
		direction0ProgressSignals1Timing = "Direction: {0} · Progress signals: {1} · Timing: {2}",
		previousLabel = "Previous",
		skipLabel = "Skip",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{
			choices: [{ value: "tool-calls" }, { value: "approvals" }, { value: "handoffs" }],
			name: "direction",
			required: true,
		},
		{
			choices: [
				{ value: "progress" },
				{ value: "decisions" },
				{ value: "risks" },
				{ value: "next-step" },
			],
			name: "signals",
		},
		{
			choices: [{ value: "now" }, { value: "next-cycle" }, { value: "backlog" }],
			name: "timing",
			required: true,
		},
	] as const;

	const answerLabels: Record<string, string> = $derived({
		"tool-calls": toolCallTimeline,
		approvals: approvalCheckpoints,
		handoffs: subAgentHandoffs,
		progress: progressText,
		decisions: decisionsText,
		risks: risksText,
		"next-step": nextStep,
		now: startNow,
		"next-cycle": nextDevelopmentCycle,
		backlog: addItToTheBacklog,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();

		const formData = new FormData(event.currentTarget as HTMLFormElement);
		const answers = {
			direction: formData.get("direction"),
			signals: formData.getAll("signals"),
			timing: formData.get("timing"),
		};

		toast(agentPlanSaved, {
			description: direction0ProgressSignals1Timing
				.replace("{0}", () => answerLabel(answers.direction ?? none))
				.replace("{1}", () => answerLabel(answers.signals.map(answerLabel).join(", ") || none))
				.replace("{2}", () => answerLabel(answers.timing ?? none)),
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
	defaultItem="direction"
	{items}
	shortcuts="letters"
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress />

	<Questionnaire.Item name="direction" required>
		<Questionnaire.Title>{whatShouldTheAgentBuildNext}</Questionnaire.Title>
		<Questionnaire.Description>
			{chooseADirectionOrDescribeAnother}
		</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="tool-calls">
				<span class="font-medium">{toolCallTimeline}</span>
				<span class="text-muted-foreground">{showWhatTheAgentRanAnd}</span>
			</Questionnaire.Choice>
			<Questionnaire.Choice value="approvals">
				<span class="font-medium">{approvalCheckpoints}</span>
				<span class="text-muted-foreground">{askBeforeSensitiveOrDestructiveActions}</span>
			</Questionnaire.Choice>
			<Questionnaire.Choice value="handoffs">
				<span class="font-medium">{subAgentHandoffs}</span>
				<span class="text-muted-foreground">
					{makeDelegatedWorkAndResultsEasier}
				</span>
			</Questionnaire.Choice>
			<Questionnaire.Input aria-label={anotherAgentFeature} placeholder={describeAnotherFeature} />
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="signals" multiple>
		<Questionnaire.Title>{whatShouldEveryProgressUpdateInclude}</Questionnaire.Title>
		<Questionnaire.Description>{selectAllThatApplyOrSkip}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="progress">{progressText}</Questionnaire.Choice>
			<Questionnaire.Choice value="decisions">{decisionsText}</Questionnaire.Choice>
			<Questionnaire.Choice value="risks">{risksText}</Questionnaire.Choice>
			<Questionnaire.Choice value="next-step">{nextStep}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="timing" required>
		<Questionnaire.Title>{whenShouldWorkBegin}</Questionnaire.Title>
		<Questionnaire.Description>{chooseWhenTheAgentShouldBegin}</Questionnaire.Description>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="now">{startNow}</Questionnaire.Choice>
			<Questionnaire.Choice value="next-cycle">{nextDevelopmentCycle}</Questionnaire.Choice>
			<Questionnaire.Choice value="backlog">{addItToTheBacklog}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Skip>{skipLabel}</Questionnaire.Skip>
		<Questionnaire.Next>{nextText}</Questionnaire.Next>
		<Questionnaire.Submit>{savePlan}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
