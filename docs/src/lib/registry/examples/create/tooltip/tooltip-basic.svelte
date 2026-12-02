<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}
					>{previewCopy("Show Tooltip", "显示提示")}</Button
				>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{previewCopy("Add to library", "添加到收藏库")}</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
