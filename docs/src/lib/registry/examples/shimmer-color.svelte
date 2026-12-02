<script lang="ts">
	let { generatingResponse = "Generating response…" } = $props();
</script>

<div class="flex flex-col items-center gap-2 text-sm text-muted-foreground">
	<p class="shimmer shimmer-color-blue-500/60">{generatingResponse}</p>
	<p class="shimmer shimmer-color-[#378ADD]">{generatingResponse}</p>
</div>
