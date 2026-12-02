<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Disabled">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<span class="inline-block w-fit" {...props}>
					<Button variant="outline" disabled>{previewCopy("Disabled", "已禁用")}</Button>
				</span>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{previewCopy("This feature is currently unavailable", "此功能暂不可用")}</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
