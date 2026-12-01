<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Outline" }: { label?: string } = $props();
</script>

<Button variant="outline">{label}</Button>
