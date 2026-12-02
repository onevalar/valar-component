<script lang="ts">
	let { generatingResponse = "Generating response…" } = $props();
</script>

<div class="flex flex-col items-center gap-3 text-sm text-muted-foreground">
	<p class="shimmer md:shimmer-none">{generatingResponse}</p>
	<p class="font-mono text-xs">shimmer md:shimmer-none</p>
</div>
