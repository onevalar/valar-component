<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		projectBreakdown = "Project breakdown",
		health = "Health",
		leads = "Leads",
		onTrack = "On track",
		count3Projects = "3 projects",
		atRisk = "At risk",
		count1Project = "1 project",
		projectLeadAssigned = "Project lead assigned",
		count2Projects = "2 projects",
		noLead = "No lead",
	} = $props();
</script>

<Tabs.Root value="health" activationMode="manual" class="w-full max-w-xs">
	<Tabs.List variant="capsule" aria-label={projectBreakdown}>
		<Tabs.Trigger value="health">{health}</Tabs.Trigger>
		<Tabs.Trigger value="leads">{leads}</Tabs.Trigger>
	</Tabs.List>
	<Tabs.Content value="health">
		<dl class="grid gap-2 px-1 py-2">
			<div class="flex items-center justify-between gap-3">
				<dt>{onTrack}</dt>
				<dd class="text-muted-foreground tabular-nums">{count3Projects}</dd>
			</div>
			<div class="flex items-center justify-between gap-3">
				<dt>{atRisk}</dt>
				<dd class="text-muted-foreground tabular-nums">{count1Project}</dd>
			</div>
		</dl>
	</Tabs.Content>
	<Tabs.Content value="leads">
		<dl class="grid gap-2 px-1 py-2">
			<div class="flex items-center justify-between gap-3">
				<dt>{projectLeadAssigned}</dt>
				<dd class="text-muted-foreground tabular-nums">{count2Projects}</dd>
			</div>
			<div class="flex items-center justify-between gap-3">
				<dt>{noLead}</dt>
				<dd class="text-muted-foreground tabular-nums">{count2Projects}</dd>
			</div>
		</dl>
	</Tabs.Content>
</Tabs.Root>
