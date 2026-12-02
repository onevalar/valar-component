<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { previewCopy } from "$lib/registry/examples/create/copy.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import Example from "../../../../../routes/[[lang]]/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Formatted Content">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>{previewCopy("Status", "状态")}</Button>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<div class="flex flex-col gap-1">
				<p class="font-semibold">{previewCopy("Active", "启用中")}</p>
				<p class="text-xs opacity-80">
					{previewCopy("Last updated 2 hours ago", "上次更新于 2 小时前")}
				</p>
			</div>
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
