<script lang="ts">
	import { Badge } from "$lib/registry/ui/badge/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		syncing = "Syncing",
		updating = "Updating",
		processing = "Processing",
		loadingLabel = "Loading",
	} = $props();
</script>

<div class="flex items-center gap-4 [--radius:1.2rem]">
	<Badge>
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{syncing}
	</Badge>
	<Badge variant="secondary">
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{updating}
	</Badge>
	<Badge variant="outline">
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{processing}
	</Badge>
</div>
