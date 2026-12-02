<script lang="ts">
	import { toast } from "svelte-sonner";
	import * as Questionnaire from "$lib/registry/ui/questionnaire/index.js";

	let {
		ofText = "of",
		next = "Next",
		none = "None",
		patchOnly = "Patch only",
		checkpoint = "Checkpoint",
		smallPatch = "Small patch",
		finishPlan = "Finish plan",
		singleCommit = "Single commit",
		packageSuite = "Package suite",
		targetedTests = "Targeted tests",
		fullWorkspace = "Full workspace",
		logicalCommits = "Logical commits",
		committedLocally = "Committed locally",
		featureSizedChange = "Feature-sized change",
		crossPackageChange = "Cross-package change",
		squashBeforeReview = "Squash before review",
		pushAReviewBranch = "Push a review branch",
		whichTestsShouldRun = "Which tests should run?",
		howLargeIsTheChange = "How large is the change?",
		pullRequestPlanReady = "Pull request plan ready",
		howShouldCommitsBeOrganized = "How should commits be organized?",
		howShouldTheWorkBeDelivered = "How should the work be delivered?",
		scope0Commits1Tests2 = "Scope: {0} · Commits: {1} · Tests: {2} · Delivery: {3}",
		previousLabel = "Previous",
		progressLabel = "Questionnaire progress",
		progressFormat = "Question {current} of {total}",
		requiredError = "Choose an answer to continue.",
		optionalError = "Choose an answer or skip this question.",
	} = $props();

	const items = [
		{ name: "scope", required: true },
		{ name: "strategy", required: true },
		{ name: "tests", required: true },
		{ name: "delivery", required: true },
	] as const;

	const answerLabels: Record<string, string> = $derived({
		small: smallPatch,
		medium: featureSizedChange,
		large: crossPackageChange,
		single: singleCommit,
		logical: logicalCommits,
		squash: squashBeforeReview,
		targeted: targetedTests,
		package: packageSuite,
		workspace: fullWorkspace,
		patch: patchOnly,
		commit: committedLocally,
		branch: pushAReviewBranch,
	});

	function answerLabel(value: unknown) {
		const text = String(value);
		return Object.hasOwn(answerLabels, text) ? answerLabels[text] : text;
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const formData = new FormData(event.currentTarget as HTMLFormElement);
		toast(pullRequestPlanReady, {
			description: scope0Commits1Tests2
				.replace("{0}", () => answerLabel(formData.get("scope") ?? none))
				.replace("{1}", () => answerLabel(formData.get("strategy") ?? none))
				.replace("{2}", () => answerLabel(formData.get("tests") ?? none))
				.replace("{3}", () => answerLabel(formData.get("delivery") ?? none)),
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
	defaultItem="scope"
	{items}
	onSubmit={handleSubmit}
>
	<Questionnaire.Progress class="w-full">
		{#snippet child({ props, current, total })}
			<div {...props}>
				<div class="mb-2 flex gap-1.5" aria-hidden="true">
					{#each Array.from({ length: total }, (_, index) => index) as index (index)}
						<span
							class={index < current
								? "h-1.5 flex-1 rounded-full bg-primary"
								: "h-1.5 flex-1 rounded-full bg-muted"}
						></span>
					{/each}
				</div>
				<span>{checkpoint} {current} {ofText} {total}</span>
			</div>
		{/snippet}
	</Questionnaire.Progress>

	<Questionnaire.Item name="scope" required>
		<Questionnaire.Title>{howLargeIsTheChange}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="small">{smallPatch}</Questionnaire.Choice>
			<Questionnaire.Choice value="medium">{featureSizedChange}</Questionnaire.Choice>
			<Questionnaire.Choice value="large">{crossPackageChange}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="strategy" required>
		<Questionnaire.Title>{howShouldCommitsBeOrganized}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="single">{singleCommit}</Questionnaire.Choice>
			<Questionnaire.Choice value="logical">{logicalCommits}</Questionnaire.Choice>
			<Questionnaire.Choice value="squash">{squashBeforeReview}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="tests" required>
		<Questionnaire.Title>{whichTestsShouldRun}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="targeted">{targetedTests}</Questionnaire.Choice>
			<Questionnaire.Choice value="package">{packageSuite}</Questionnaire.Choice>
			<Questionnaire.Choice value="workspace">{fullWorkspace}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Item name="delivery" required>
		<Questionnaire.Title>{howShouldTheWorkBeDelivered}</Questionnaire.Title>
		<Questionnaire.Choices>
			<Questionnaire.Choice value="patch">{patchOnly}</Questionnaire.Choice>
			<Questionnaire.Choice value="commit">{committedLocally}</Questionnaire.Choice>
			<Questionnaire.Choice value="branch">{pushAReviewBranch}</Questionnaire.Choice>
		</Questionnaire.Choices>
		<Questionnaire.Error />
	</Questionnaire.Item>

	<Questionnaire.Actions>
		<Questionnaire.Previous>{previousLabel}</Questionnaire.Previous>
		<Questionnaire.Next>{next}</Questionnaire.Next>
		<Questionnaire.Submit>{finishPlan}</Questionnaire.Submit>
	</Questionnaire.Actions>
</Questionnaire.Root>
