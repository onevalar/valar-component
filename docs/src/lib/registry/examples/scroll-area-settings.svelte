<script lang="ts">
	import { ScrollArea } from "$lib/registry/ui/scroll-area/index.js";

	let {
		settingsNavigation = "Settings navigation",
		preferences = "Preferences",
		account = "Account",
		profile = "Profile",
		notifications = "Notifications",
		connectedAccounts = "Connected accounts",
		workspace = "Workspace",
		general = "General",
		members = "Members",
		teams = "Teams",
		labels = "Labels",
		templates = "Templates",
		integrations = "Integrations",
		overview = "Overview",
		workflow = "Workflow",
		cycles = "Cycles",
		estimates = "Estimates",
		triage = "Triage",
		issueStatuses = "Issue statuses",
	} = $props();

	const sections = $derived([
		{
			title: account,
			items: [preferences, profile, notifications, connectedAccounts],
		},
		{
			title: workspace,
			items: [general, members, teams, labels, templates, integrations],
		},
		{
			title: teams,
			items: [overview, workflow, cycles, estimates, triage, issueStatuses],
		},
	]);
</script>

<ScrollArea
	appearance="settings"
	viewportLabel={settingsNavigation}
	overscroll="contain"
	class="h-64 w-48 max-w-full rounded-lg bg-muted/35"
>
	<div class="grid gap-3 px-3 pt-[26px] pb-1">
		{#each sections as section (section.title)}
			<div>
				<p class="px-2 pt-1 pb-2 text-xs font-medium text-muted-foreground">{section.title}</p>
				<ul>
					{#each section.items as item (item)}
						<li
							class="flex h-7 items-center rounded-lg px-2 text-[13px]"
							class:bg-accent={item === preferences}
							class:text-accent-foreground={item === preferences}
						>
							{item}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</ScrollArea>
