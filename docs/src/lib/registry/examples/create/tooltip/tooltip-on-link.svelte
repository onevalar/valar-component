<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="On Link">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<a
					href="/"
					class="w-fit text-sm text-primary underline-offset-4 hover:underline"
					onclick={(e) => e.preventDefault()}
					{...props}
				>
					{previewCopy("Learn more", "了解更多")}
				</a>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{previewCopy("Click to read the documentation", "点击阅读文档")}</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
