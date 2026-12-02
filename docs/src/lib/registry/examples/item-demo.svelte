<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		action = "Action",
		basicItem = "Basic Item",
		yourProfileHasBeenVerified = "Your profile has been verified.",
		aSimpleItemWithTitleAnd = "A simple item with title and description.",
	} = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-6">
	<Item.Root variant="outline">
		<Item.Content>
			<Item.Title>{basicItem}</Item.Title>
			<Item.Description>{aSimpleItemWithTitleAnd}</Item.Description>
		</Item.Content>
		<Item.Actions>
			<Button variant="outline" size="sm">{action}</Button>
		</Item.Actions>
	</Item.Root>
	<Item.Root variant="outline" size="sm">
		{#snippet child({ props })}
			<a href="##" {...props}>
				<Item.Media>
					<BadgeCheckIcon class="size-5" />
				</Item.Media>
				<Item.Content>
					<Item.Title>{yourProfileHasBeenVerified}</Item.Title>
				</Item.Content>
				<Item.Actions>
					<ChevronRightIcon class="size-4" />
				</Item.Actions>
			</a>
		{/snippet}
	</Item.Root>
</div>
