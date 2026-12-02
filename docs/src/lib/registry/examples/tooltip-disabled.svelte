<script lang="ts">
	import * as Tooltip from "$lib/registry/ui/tooltip/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		disabled = "Disabled",
		thisFeatureIsCurrentlyUnavailable = "This feature is currently unavailable. Check your workspace settings to see when it can be enabled.",
		availableOnTheBusinessPlan = "Available on the Business plan.",
	} = $props();
</script>

<div class="flex max-w-xs flex-col items-start gap-2">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<span {...props} class="inline-block w-fit">
					<Button variant="outline" disabled>{disabled}</Button>
				</span>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{thisFeatureIsCurrentlyUnavailable}</p>
		</Tooltip.Content>
	</Tooltip.Root>
	<p class="text-sm text-muted-foreground">{availableOnTheBusinessPlan}</p>
</div>
