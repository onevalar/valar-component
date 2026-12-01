<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Destructive" }: { label?: string } = $props();
</script>

<Button variant="destructive">{label}</Button>
