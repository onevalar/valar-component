<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let {
		loading = "Loading...",
		pleaseWait = "Please wait",
		processing = "Processing",
		loadingLabel = "Loading",
	} = $props();
</script>

<div class="flex flex-col items-center gap-4">
	<Button disabled size="sm">
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{loading}
	</Button>
	<Button variant="outline" disabled size="sm">
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{pleaseWait}
	</Button>
	<Button variant="secondary" disabled size="sm">
		<Spinner aria-label={loadingLabel} data-icon="inline-start" />
		{processing}
	</Button>
</div>
