<script lang="ts">
	import * as HoverCard from "$lib/registry/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/ui/button/index.js";

	let {
		hoverHere = "Hover Here",
		joinedDecember2021 = "Joined December 2021",
		cyberneticallyEnhancedWebAppsCreatedAnd = "Cybernetically enhanced web apps – created and maintained by @vercel.",
	} = $props();
</script>

<HoverCard.Root openDelay={10} closeDelay={100}>
	<HoverCard.Trigger class={buttonVariants({ variant: "link" })}>{hoverHere}</HoverCard.Trigger>
	<HoverCard.Content class="flex w-64 flex-col gap-0.5">
		<div class="font-semibold">@sveltejs</div>
		<div>{cyberneticallyEnhancedWebAppsCreatedAnd}</div>
		<div class="mt-1 text-xs text-muted-foreground">{joinedDecember2021}</div>
	</HoverCard.Content>
</HoverCard.Root>
