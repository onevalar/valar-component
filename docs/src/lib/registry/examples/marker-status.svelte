<script lang="ts">
	import * as Marker from "$lib/registry/ui/marker/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { runningTests = "Running tests", compactingConversation = "Compacting conversation" } =
		$props();
</script>

<div class="flex w-full max-w-sm flex-col gap-8 py-12">
	<Marker.Root role="status">
		<Marker.Icon>
			<Spinner aria-hidden="true" aria-label={null} />
		</Marker.Icon>
		<Marker.Content>{compactingConversation}</Marker.Content>
	</Marker.Root>
	<Marker.Root variant="separator" role="status">
		<Marker.Icon>
			<Spinner aria-hidden="true" aria-label={null} />
		</Marker.Icon>
		<Marker.Content>{runningTests}</Marker.Content>
	</Marker.Root>
</div>
