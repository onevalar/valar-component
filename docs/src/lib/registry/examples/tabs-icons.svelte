<script lang="ts">
	import AppWindowIcon from "@lucide/svelte/icons/app-window";
	import CodeIcon from "@lucide/svelte/icons/code";
	import * as Tabs from "$lib/registry/ui/tabs/index.js";

	let {
		previewFormat = "Preview format",
		preview = "Preview",
		code = "Code",
		inspectTheRenderedProject = "Inspect the rendered project.",
		inspectTheProjectSource = "Inspect the project source.",
	} = $props();
</script>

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
