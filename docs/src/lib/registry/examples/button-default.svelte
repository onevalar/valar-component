<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { label = "Button" }: { label?: string } = $props();
</script>

<Button>{label}</Button>
