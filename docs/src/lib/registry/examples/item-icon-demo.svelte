<script lang="ts">
	import ShieldAlertIcon from "@lucide/svelte/icons/shield-alert";
	import * as Item from "$lib/registry/ui/item/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";

	let {
		review = "Review",
		securityAlert = "Security Alert",
		newLoginDetectedFromUnknownDevice = "New login detected from unknown device.",
	} = $props();
</script>

<div class="flex w-full max-w-lg flex-col gap-6">
	<Item.Root variant="outline">
		<Item.Media variant="icon">
			<ShieldAlertIcon />
		</Item.Media>
		<Item.Content>
			<Item.Title>{securityAlert}</Item.Title>
			<Item.Description>{newLoginDetectedFromUnknownDevice}</Item.Description>
		</Item.Content>
		<Item.Actions>
			<Button size="sm" variant="outline">{review}</Button>
		</Item.Actions>
	</Item.Root>
</div>
