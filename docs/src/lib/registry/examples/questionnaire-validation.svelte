<script lang="ts">
	import { toast } from "svelte-sonner";
	import { z } from "zod";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		next = "Next",
		validateAnswers = "Validate answers",
		myTeam = "My team",
		whoWillReadTheAnswer = "Who will read the answer?",
		chooseTheResponseDepth = "Choose the response depth.",
		agentResponseConfigured = "Agent response configured",
		conciseSummary = "Concise summary",
		completeAnswer = "Complete answer",
		publicAudience = "Public audience",
		publicAnswersRequireCompleteContext = "Public answers require complete context.",
		howMuchDetailShouldTheAnswer = "How much detail should the answer include?",
		publicAnswersNeedEnoughContextChoose = "Public answers need enough context. Choose a complete answer.",
		detail0Audience1 = "Detail: {0} · Audience: {1}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "detail", required: true },
		{ name: "audience", required: true },
	] as const;

	const questionnaireSchema = z
		.object({
			detail: z.enum(["summary", "complete"]),
			audience: z.enum(["team", "public"]),
		})
		.superRefine((answers, context) => {
			if (answers.audience === "public" && answers.detail === "summary") {
				context.addIssue({
					code: "custom",
					message: publicAnswersNeedEnoughContextChoose,
					path: ["detail"],
				});
			}
		});

	type QuestionnaireItemName = keyof z.infer<typeof questionnaireSchema>;
	type QuestionnaireErrors = Partial<Record<QuestionnaireItemName, string>>;

	let item = $state("detail");
	let errors = $state<QuestionnaireErrors>({});

	function clearError(name: QuestionnaireItemName) {
		if (!errors[name]) return;
		const nextErrors = { ...errors };
		delete nextErrors[name];
		errors = nextErrors;
	}

	const answerLabels: Record<string, string> = $derived({
		summary: conciseSummary,
		complete: completeAnswer,
		team: myTeam,
		public: publicAudience,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const result = questionnaireSchema.safeParse(
			Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement))
		);

		if (result.success) {
			errors = {};
			toast(agentResponseConfigured, {
				description: detail0Audience1
					.replace("{0}", () => answerLabel(result.data.detail))
					.replace("{1}", () => answerLabel(result.data.audience)),
			});
			return;
		}

		const nextErrors: QuestionnaireErrors = {};
		for (const issue of result.error.issues) {
			const name = issue.path[0];
			if ((name === "detail" || name === "audience") && !nextErrors[name]) {
				nextErrors[name] = issue.message;
			}
		}

		const firstInvalidItem = result.error.issues[0]?.path[0];
		errors = nextErrors;
		if (firstInvalidItem === "detail" || firstInvalidItem === "audience") {
			item = firstInvalidItem;
		}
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
	<Card.Root class="w-full">
		<Questionnaire.Item invalid={Boolean(errors.detail)} name="detail" required>
			<Card.Header>
				<Questionnaire.Title>{howMuchDetailShouldTheAnswer}</Questionnaire.Title>
				<Questionnaire.Description>{chooseTheResponseDepth}</Questionnaire.Description>
				<Card.Action>
					<Questionnaire.Progress class="min-w-0">
						{#snippet child({ props, current, total })}
							<div {...props}>{current} / {total}</div>
						{/snippet}
					</Questionnaire.Progress>
				</Card.Action>
			</Card.Header>
			<Card.Content>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="summary" onChange={() => clearError("detail")}>
						{conciseSummary}
					</Questionnaire.Choice>
					<Questionnaire.Choice value="complete" onChange={() => clearError("detail")}>
						{completeAnswer}
					</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error>{errors.detail}</Questionnaire.Error>
			</Card.Content>
		</Questionnaire.Item>

		<Questionnaire.Item invalid={Boolean(errors.audience)} name="audience" required>
			<Card.Header>
				<Questionnaire.Title>{whoWillReadTheAnswer}</Questionnaire.Title>
				<Questionnaire.Description>{publicAnswersRequireCompleteContext}</Questionnaire.Description>
				<Card.Action>
					<Questionnaire.Progress class="min-w-0">
						{#snippet child({ props, current, total })}
							<div {...props}>{current} / {total}</div>
						{/snippet}
					</Questionnaire.Progress>
				</Card.Action>
			</Card.Header>
			<Card.Content>
				<Questionnaire.Choices>
					<Questionnaire.Choice value="team" onChange={() => clearError("audience")}>
						{myTeam}
					</Questionnaire.Choice>
					<Questionnaire.Choice value="public" onChange={() => clearError("audience")}>
						{publicAudience}
					</Questionnaire.Choice>
				</Questionnaire.Choices>
				<Questionnaire.Error>{errors.audience}</Questionnaire.Error>
			</Card.Content>
		</Questionnaire.Item>

		<Card.Footer>
			<Questionnaire.Actions>
				<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
				<Questionnaire.Next>{next}</Questionnaire.Next>
				<Questionnaire.Submit>{validateAnswers}</Questionnaire.Submit>
			</Questionnaire.Actions>
		</Card.Footer>
	</Card.Root>
</Questionnaire.Root>
