<script lang="ts">
	let { generatingResponse = "Generating response…" } = $props();
</script>

<p class="shimmer text-sm text-muted-foreground">{generatingResponse}</p>
