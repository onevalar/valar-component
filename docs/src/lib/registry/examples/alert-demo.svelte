<script lang="ts">
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as Alert from "$lib/registry/ui/alert/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	const defaultCopy = {
		triageGuidance: "Triage guidance",
		reviewIncomingRequests: "Review incoming requests",
		reviewIssuesFromOutsideYourTeam:
			"Review issues from outside your team before they enter its workflow.",
		hideDetails: "Hide details",
		viewDetails: "View details",
		incomingIssuesStayInTriageUntil: "Incoming issues stay in Triage until someone reviews them.",
		issueVisibility: "Issue visibility",
		onlyMembersOfThisTeamCan: "Only members of this team can view its private issues.",
	};
	let { copy = defaultCopy }: { copy?: typeof defaultCopy } = $props();

	let showDetails = $state(false);
	const detailsId = $props.id();
</script>

<div class="grid w-full max-w-[640px] items-start gap-4">
	<Alert.Root role="group" aria-label={copy.triageGuidance}>
		<Alert.Title>{copy.reviewIncomingRequests}</Alert.Title>
		<Alert.Description>
			{copy.reviewIssuesFromOutsideYourTeam}
		</Alert.Description>
		<Alert.Action>
			<Button
				size="sm"
				variant="outline"
				aria-expanded={showDetails}
				aria-controls={detailsId}
				onclick={() => (showDetails = !showDetails)}
			>
				{showDetails ? copy.hideDetails : copy.viewDetails}
			</Button>
		</Alert.Action>
	</Alert.Root>
	<p id={detailsId} hidden={!showDetails} class="text-muted-foreground text-xs">
		{copy.incomingIssuesStayInTriageUntil}
	</p>
	<Alert.Root role="group" aria-label={copy.issueVisibility}>
		<InfoIcon aria-hidden="true" />
		<Alert.Title>{copy.issueVisibility}</Alert.Title>
		<Alert.Description>
			{copy.onlyMembersOfThisTeamCan}
		</Alert.Description>
	</Alert.Root>
</div>
