<script lang="ts">
	import InboxIcon from "@lucide/svelte/icons/inbox";
	import * as Item from "$lib/registry/ui/item/index.js";

	let {
		mutedVariant = "Muted Variant",
		defaultVariant = "Default Variant",
		outlineVariant = "Outline Variant",
		outlinedStyleWithAVisibleBorder = "Outlined style with a visible border.",
		transparentBackgroundWithNoBorder = "Transparent background with no border.",
		mutedBackgroundForSecondaryContent = "Muted background for secondary content.",
	} = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-6">
	<Item.Root>
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{defaultVariant}</Item.Title>
			<Item.Description>{transparentBackgroundWithNoBorder}</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="outline">
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{outlineVariant}</Item.Title>
			<Item.Description>{outlinedStyleWithAVisibleBorder}</Item.Description>
		</Item.Content>
	</Item.Root>
	<Item.Root variant="muted">
		<Item.Media variant="icon">
			<InboxIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{mutedVariant}</Item.Title>
			<Item.Description>{mutedBackgroundForSecondaryContent}</Item.Description>
		</Item.Content>
	</Item.Root>
</div>
