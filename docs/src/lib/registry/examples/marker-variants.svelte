<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";

	let {
		aSeparatorMarker = "A separator marker",
		aDefaultMarkerForInlineNotes = "A default marker for inline notes.",
		aBorderMarkerForRowBoundaries = "A border marker for row boundaries.",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Marker.Root>
		<Marker.Content>{aDefaultMarkerForInlineNotes}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>{aSeparatorMarker}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="border">
		<Marker.Content>{aBorderMarkerForRowBoundaries}</Marker.Content>
	</Marker.Root>
</div>
