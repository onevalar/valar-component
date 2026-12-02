<script lang="ts">
	import * as Item from "$lib/registry/ui/item/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Progress } from "$lib/registry/ui/progress/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { downloading = "Downloading...", cancel = "Cancel", loadingLabel = "Loading" } = $props();
</script>

<div class="flex w-full max-w-md flex-col gap-4 [--radius:1rem]">
	<Item.Root variant="outline">
		<Item.Media variant="icon">
			<Spinner aria-label={loadingLabel} />
		</Item.Media>
		<Item.Content>
			<Item.Title>{downloading}</Item.Title>
			<Item.Description>129 MB / 1000 MB</Item.Description>
		</Item.Content>
		<Item.Actions class="hidden sm:flex">
			<Button variant="outline" size="sm">{cancel}</Button>
		</Item.Actions>
		<Item.Footer>
			<Progress value={75} />
		</Item.Footer>
	</Item.Root>
</div>
