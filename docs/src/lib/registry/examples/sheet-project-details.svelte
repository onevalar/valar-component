<script lang="ts">
	import PanelRightIcon from "@lucide/svelte/icons/panel-right";
	import * as Sheet from "$lib/registry/ui/sheet/index.js";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		projectsTimeline = "Projects timeline",
		completed = "Completed",
		timelineSidebar = "Timeline sidebar",
		projectPlanningCompleted = "Project planning · Completed",
		timelineInsights = "Timeline insights",
		healthLabel = "Health",
		leads = "Leads",
		designSystemRefresh = "Design system refresh",
		onTrack = "On track",
		workspaceOnboarding = "Workspace onboarding",
		atRisk = "At risk",
		issueTriage = "Issue triage",
		accessibilityReview = "Accessibility review",
		searchImprovements = "Search improvements",
		notificationSettings = "Notification settings",
	} = $props();

	const id = $props.id();
	const panelId = id + "-timeline-panel";
	let open = $state(false);
	let showCompleted = $state(false);
	let trigger = $state<HTMLElement | null>(null);

	const projects = $derived([
		{ name: designSystemRefresh, health: onTrack, lead: "Jordan Lee" },
		{ name: workspaceOnboarding, health: atRisk, lead: "Alex Chen" },
		{ name: issueTriage, health: onTrack, lead: "Sam Kim" },
		{ name: accessibilityReview, health: onTrack, lead: "Jordan Lee" },
		{ name: searchImprovements, health: atRisk, lead: "Alex Chen" },
		{ name: notificationSettings, health: onTrack, lead: "Sam Kim" },
	]);
</script>

<div class="@container w-full max-w-[800px] min-w-0" data-example="sheet-timeline">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2">
		<h3 class="text-[13px] font-medium">{projectsTimeline}</h3>
		<div class="flex items-center gap-1">
			<Button
				variant="ghost"
				size="xs"
				aria-pressed={showCompleted}
				onclick={() => (showCompleted = !showCompleted)}
			>
				{completed}
			</Button>
			<Button
				bind:ref={trigger}
				variant="ghost"
				size="icon-sm"
				shape="pill"
				aria-label={timelineSidebar}
				aria-controls={panelId}
				aria-expanded={open}
				onclick={() => (open = !open)}
			>
				<PanelRightIcon />
			</Button>
		</div>
	</div>
	<div class="flex min-w-0 flex-col @[600px]:h-60 @[600px]:flex-row">
		<div class="min-w-0 flex-1 divide-y px-3 py-2">
			{#each projects.slice(0, 3) as project (project.name)}
				<div class="py-2 text-[13px]">
					<span class="block truncate">{project.name}</span>
					<div class="mt-1 h-1.5 rounded-full bg-accent"></div>
				</div>
			{/each}
			{#if showCompleted}
				<p class="py-2 text-[13px] text-muted-foreground">{projectPlanningCompleted}</p>
			{/if}
		</div>
		<Sheet.Panel
			id={panelId}
			bind:open
			{trigger}
			label={timelineInsights}
			class="h-55 border-t @[600px]:h-auto @[600px]:w-[400px] @[600px]:border-t-0"
		>
			<Sheet.Header>
				<Tabs.Root value="health">
					<Tabs.List variant="capsule" class="h-8" aria-label={timelineInsights}>
						<Tabs.Trigger value="health">{healthLabel}</Tabs.Trigger>
						<Tabs.Trigger value="leads">{leads}</Tabs.Trigger>
					</Tabs.List>
					<Tabs.Content value="health">
						<dl class="mt-2 divide-y">
							{#each projects as project (project.name)}
								<div
									class="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2 text-[13px]"
								>
									<dt>{project.name}</dt>
									<dd class="text-muted-foreground">{project.health}</dd>
								</div>
							{/each}
						</dl>
					</Tabs.Content>
					<Tabs.Content value="leads">
						<dl class="mt-2 divide-y">
							{#each projects as project (project.name)}
								<div
									class="flex min-w-0 flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2 text-[13px]"
								>
									<dt>{project.name}</dt>
									<dd class="text-muted-foreground">{project.lead}</dd>
								</div>
							{/each}
						</dl>
					</Tabs.Content>
				</Tabs.Root>
			</Sheet.Header>
		</Sheet.Panel>
	</div>
</div>
