<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";

	let {
		today = "Today",
		workedFor42s = "Worked for 42s",
		conversationCompacted = "Conversation compacted",
	} = $props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Marker.Root variant="separator">
		<Marker.Content>{today}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>{workedFor42s}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator">
		<Marker.Content>{conversationCompacted}</Marker.Content>
	</Marker.Root>
</div>
