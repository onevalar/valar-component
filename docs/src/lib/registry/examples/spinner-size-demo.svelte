<script lang="ts">
	import { Spinner } from "$lib/registry/ui/spinner/index.js";

	let { loadingLabel = "Loading" } = $props();
</script>

<div class="flex items-center gap-6">
	<Spinner aria-label={loadingLabel} class="size-3" />
	<Spinner aria-label={loadingLabel} class="size-4" />
	<Spinner aria-label={loadingLabel} class="size-6" />
	<Spinner aria-label={loadingLabel} class="size-8" />
</div>
