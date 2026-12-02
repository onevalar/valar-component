<script lang="ts">
	import LoaderIcon from "@lucide/svelte/icons/loader";

	let { loading = "Loading" } = $props();
</script>

<div class="flex items-center gap-4">
	<LoaderIcon role="status" aria-label={loading} class="size-4 animate-spin" />
</div>
