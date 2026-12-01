<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Ghost" }: { label?: string } = $props();
</script>

<Button variant="ghost">{label}</Button>
