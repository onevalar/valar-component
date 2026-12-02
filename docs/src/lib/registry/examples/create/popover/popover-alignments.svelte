<script lang="ts">
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Alignments">
	<div class="flex gap-6">
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" size="sm" {...props}>{previewCopy("Start", "起点")}</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content align="start" class="w-40"
				>{previewCopy("Aligned to start", "与起点对齐")}</Popover.Content
			>
		</Popover.Root>
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" size="sm" {...props}>{previewCopy("Center", "居中")}</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content align="center" class="w-40"
				>{previewCopy("Aligned to center", "居中对齐")}</Popover.Content
			>
		</Popover.Root>
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button variant="outline" size="sm" {...props}>{previewCopy("End", "终点")}</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content align="end" class="w-40"
				>{previewCopy("Aligned to end", "与终点对齐")}</Popover.Content
			>
		</Popover.Root>
	</div>
</Example>
