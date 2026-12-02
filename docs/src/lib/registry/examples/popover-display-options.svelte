<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import * as Select from "$lib/registry/ui/select/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Checkbox } from "$lib/registry/ui/checkbox/index.js";
	import { Separator } from "$lib/registry/ui/separator/index.js";

	let {
		done = "Done",
		resetText = "Reset",
		leadText = "Lead",
		teamText = "Team",
		groupingText = "Grouping",
		statusText = "Status",
		noGrouping = "No grouping",
		displayOptions = "Display options",
		timelineOptions = "Timeline options",
		projectListShown = "Project list shown",
		weekNumbersShown = "Week numbers shown",
		projectListHidden = "Project list hidden",
		weekNumbersHidden = "Week numbers hidden",
		showProjectList = "Show project list",
		showWeekNumbersText = "Show week numbers",
	} = $props();

	const groups = $derived([
		{ value: "none", label: noGrouping },
		{ value: "lead", label: leadText },
		{ value: "status", label: statusText },
		{ value: "team", label: teamText },
	] as const);
	const id = $props.id();
	let grouping = $state("none");
	let showProjects = $state(true);
	let showWeekNumbers = $state(false);
	const groupingLabel = $derived(groups.find((group) => group.value === grouping)?.label);
	const changed = $derived(grouping !== "none" || !showProjects || showWeekNumbers);
	const row = "flex min-h-8 items-center justify-between gap-2";

	function reset() {
		grouping = "none";
		showProjects = true;
		showWeekNumbers = false;
	}
</script>

<div class="grid max-w-full justify-items-end gap-2">
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="outline" size="sm">{displayOptions}</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content appearance="options" align="end" role="dialog" aria-labelledby={id + "-title"}>
			<div class="grid shrink-0 px-4 py-2">
				<Popover.Title id={id + "-title"} class="mb-1">{displayOptions}</Popover.Title>
				<div class={row}>
					<span id={id + "-grouping"}>{groupingText}</span>
					<Select.Root type="single" bind:value={grouping}>
						<Select.Trigger size="sm" aria-labelledby={id + "-grouping"} class="h-6!">
							{groupingLabel}
						</Select.Trigger>
						<Select.Content align="end">
							{#each groups as { value, label } (value)}
								<Select.Item {value} {label}>{label}</Select.Item>
							{/each}
						</Select.Content>
					</Select.Root>
				</div>
			</div>
			<Separator />
			<div class="grid shrink-0 px-4 py-2">
				<p class="mb-1 font-medium">{timelineOptions}</p>
				<label class={row} for={id + "-projects"}>
					{showProjectList}
					<Checkbox id={id + "-projects"} bind:checked={showProjects} />
				</label>
				<label class={row} for={id + "-weeks"}>
					{showWeekNumbersText}
					<Checkbox id={id + "-weeks"} bind:checked={showWeekNumbers} />
				</label>
			</div>
			<Separator />
			<div class="flex shrink-0 flex-wrap justify-between gap-2 px-4 py-2">
				<Button variant="ghost" size="sm" disabled={!changed} onclick={reset}>{resetText}</Button>
				<Popover.Close>
					{#snippet child({ props })}
						<Button {...props} variant="outline" size="sm">{done}</Button>
					{/snippet}
				</Popover.Close>
			</div>
		</Popover.Content>
	</Popover.Root>
	<output class="text-right text-xs text-muted-foreground">
		{groupingLabel} · {showProjects ? projectListShown : projectListHidden} ·
		{showWeekNumbers ? weekNumbersShown : weekNumbersHidden}
	</output>
</div>
