<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { generatingResponse = "Generating response…", replayLabel = "Replay" } = $props();

	let replay = $state(0);
</script>

<div class="flex flex-col items-center gap-4">
	{#key replay}
		<p class="shimmer text-sm text-muted-foreground shimmer-duration-1100 shimmer-once">
			{generatingResponse}
		</p>
	{/key}
	<Button variant="outline" size="sm" onclick={() => (replay += 1)}>{replayLabel}</Button>
</div>
