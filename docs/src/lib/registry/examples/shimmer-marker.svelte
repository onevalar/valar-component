<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		thinking = "Thinking...",
		reading4Files = "Reading 4 files",
		loadingLabel = "Loading",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Marker.Root role="status">
		<Marker.Icon>
			<Spinner aria-label={loadingLabel} />
		</Marker.Icon>
		<Marker.Content class="shimmer">{thinking}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator" role="status">
		<Marker.Content class="shimmer">{reading4Files}</Marker.Content>
	</Marker.Root>
</div>
