<script lang="ts">
	import { Button } from "$lib/registry/ui/button/index.js";

	let { open = "Open example", unavailable = "Unavailable link" } = $props();
</script>

<div id="button-link-example" class="flex flex-wrap items-center gap-2">
	<Button href="#button-link-example" variant="secondary" shape="pill" size="sm">{open}</Button>
	<Button href="#button-link-example" variant="secondary" shape="pill" size="sm" disabled>
		{unavailable}
	</Button>
</div>
