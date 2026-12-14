<script lang="ts">
	import AppWindowIcon from "@lucide/svelte/icons/app-window";
	import CodeIcon from "@lucide/svelte/icons/code";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		previewFormat = "Preview format",
		preview = "Preview",
		code = "Code",
		period = "Period",
		periods = ["Day", "Week", "Month", "Year"],
		completed = "completed",
		inspectTheRenderedProject = "Inspect the rendered project.",
		inspectTheProjectSource = "Inspect the project source.",
	} = $props();
</script>

<div class="grid w-full max-w-xs gap-4">
	<Tabs.Root value="preview" class="w-full max-w-xs">
		<Tabs.List aria-label={previewFormat}>
			<Tabs.Trigger value="preview">
				<AppWindowIcon data-icon="inline-start" aria-hidden="true" />
				{preview}
			</Tabs.Trigger>
			<Tabs.Trigger value="code">
				<CodeIcon data-icon="inline-start" aria-hidden="true" />
				{code}
			</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="preview">{inspectTheRenderedProject}</Tabs.Content>
		<Tabs.Content value="code">{inspectTheProjectSource}</Tabs.Content>
	</Tabs.Root>
	<Tabs.Root value="0" class="min-w-0">
		<Tabs.List variant="line" aria-label={period}>
			{#each periods as label, i (label)}
				<Tabs.Trigger class="px-1" value={String(i)}>{label}</Tabs.Trigger>
			{/each}
		</Tabs.List>
		{#each [3, 14, 52, 608] as count, i (count)}
			<Tabs.Content value={String(i)}>{count} {completed}</Tabs.Content>
		{/each}
	</Tabs.Root>
</div>
