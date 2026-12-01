<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Link" }: { label?: string } = $props();
</script>

<Button variant="link">{label}</Button>
