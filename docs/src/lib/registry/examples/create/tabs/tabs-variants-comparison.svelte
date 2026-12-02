<script lang="ts">
	import * as Tabs from "$lib/registry/ui/tabs/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Variants Alignment">
	<div class="flex gap-4">
		<Tabs.Root value="overview">
			<Tabs.List>
				<Tabs.Trigger value="overview">{previewCopy("Overview", "概览")}</Tabs.Trigger>
				<Tabs.Trigger value="analytics">{previewCopy("Analytics", "分析")}</Tabs.Trigger>
			</Tabs.List>
		</Tabs.Root>
		<Tabs.Root value="overview">
			<Tabs.List variant="line">
				<Tabs.Trigger value="overview">{previewCopy("Overview", "概览")}</Tabs.Trigger>
				<Tabs.Trigger value="analytics">{previewCopy("Analytics", "分析")}</Tabs.Trigger>
			</Tabs.List>
		</Tabs.Root>
	</div>
</Example>
