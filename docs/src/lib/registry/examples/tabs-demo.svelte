<script lang="ts">
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		projectDashboard = "Project dashboard",
		overview = "Overview",
		viewYourKeyMetricsAnd = "View your key metrics and recent project activity. Track progress across all your active projects.",
		youHave12ActiveProjects = "You have 12 active projects and 3 pending tasks.",
		analytics = "Analytics",
		trackPerformanceAndUserEngagement = "Track performance and user engagement metrics. Monitor trends and identify growth opportunities.",
		pageViewsAreUp25 = "Page views are up 25% compared to last month.",
		reportsLabel = "Reports",
		generateAndDownloadYourDetailed = "Generate and download your detailed reports. Export data in multiple formats for analysis.",
		youHave5ReportsReady = "You have 5 reports ready and available to export.",
		settings = "Settings",
		manageYourAccountPreferencesAnd = "Manage your account preferences and options. Customize your experience to fit your needs.",
		configureNotificationsSecurityAndThemes = "Configure notifications, security, and themes.",
	} = $props();

	const tabs = $derived([
		{
			value: "overview",
			title: overview,
			description: viewYourKeyMetricsAnd,
			content: youHave12ActiveProjects,
		},
		{
			value: "analytics",
			title: analytics,
			description: trackPerformanceAndUserEngagement,
			content: pageViewsAreUp25,
		},
		{
			value: "reports",
			title: reportsLabel,
			description: generateAndDownloadYourDetailed,
			content: youHave5ReportsReady,
		},
		{
			value: "settings",
			title: settings,
			description: manageYourAccountPreferencesAnd,
			content: configureNotificationsSecurityAndThemes,
		},
	]);
</script>

<Tabs.Root value="overview" class="w-full max-w-[400px]">
	<Tabs.List aria-label={projectDashboard}>
		{#each tabs as tab (tab.value)}
			<Tabs.Trigger value={tab.value}>{tab.title}</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{#each tabs as tab (tab.value)}
		<Tabs.Content value={tab.value}>
			<Card.Root>
				<Card.Header>
					<Card.Title>{tab.title}</Card.Title>
					<Card.Description>{tab.description}</Card.Description>
				</Card.Header>
				<Card.Content class="text-sm text-muted-foreground">{tab.content}</Card.Content>
			</Card.Root>
		</Tabs.Content>
	{/each}
</Tabs.Root>
