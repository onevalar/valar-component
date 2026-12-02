<script lang="ts">
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import * as Item from "$lib/registry/ui/item/index.js";

	let {
		smallSize = "Small Size",
		defaultSize = "Default Size",
		extraSmallSize = "Extra Small Size",
		theMostCompactSizeAvailable = "The most compact size available.",
		aCompactSizeForDenseLayouts = "A compact size for dense layouts.",
		theStandardSizeForMostUse = "The standard size for most use cases.",
	} = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-6">
	<Item.Root variant="outline">
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{defaultSize}</Item.Title>
			<Item.Description>{theStandardSizeForMostUse}</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="outline" size="sm">
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{smallSize}</Item.Title>
			<Item.Description>{aCompactSizeForDenseLayouts}</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="outline" size="xs">
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{extraSmallSize}</Item.Title>
			<Item.Description>{theMostCompactSizeAvailable}</Item.Description>
		</Item.Content>
	</Item.Root>
</div>
