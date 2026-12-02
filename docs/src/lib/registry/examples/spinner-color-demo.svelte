<script lang="ts">
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { loadingLabel = "Loading" } = $props();
</script>

<div class="flex items-center gap-6">
	<Spinner aria-label={loadingLabel} class="size-6 text-chart-1" />
	<Spinner aria-label={loadingLabel} class="size-6 text-chart-2" />
	<Spinner aria-label={loadingLabel} class="size-6 text-chart-3" />
	<Spinner aria-label={loadingLabel} class="size-6 text-chart-4" />
	<Spinner aria-label={loadingLabel} class="size-6 text-chart-5" />
</div>
