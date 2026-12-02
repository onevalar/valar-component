<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		projectInformation = "Project information",
		projectOverview = "Project overview",
		recentActivity = "Recent activity",
		statusReports = "Status reports",
		upcomingMilestones = "Upcoming milestones",
		readTheProjectsSummaryAnd = "Read the project's summary and goals.",
		seeTheLatestUpdatesFrom = "See the latest updates from the project team.",
		reviewTheCurrentProjectStatus = "Review the current project status.",
		checkDeadlinesAndPlannedMilestones = "Check deadlines and planned milestones.",
	} = $props();
</script>

<Tabs.Root value="overview" class="w-full max-w-[400px]">
	<Tabs.List variant="line" aria-label={projectInformation}>
		<Tabs.Trigger value="overview">{projectOverview}</Tabs.Trigger>
		<Tabs.Trigger value="analytics">{recentActivity}</Tabs.Trigger>
		<Tabs.Trigger value="reports">{statusReports}</Tabs.Trigger>
		<Tabs.Trigger value="milestones">{upcomingMilestones}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="overview">{readTheProjectsSummaryAnd}</Tabs.Content>
	<Tabs.Content value="analytics">{seeTheLatestUpdatesFrom}</Tabs.Content>
	<Tabs.Content value="reports">{reviewTheCurrentProjectStatus}</Tabs.Content>
	<Tabs.Content value="milestones">{checkDeadlinesAndPlannedMilestones}</Tabs.Content>
</Tabs.Root>
