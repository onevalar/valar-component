<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Secondary" }: { label?: string } = $props();
</script>

<Button variant="secondary">{label}</Button>
