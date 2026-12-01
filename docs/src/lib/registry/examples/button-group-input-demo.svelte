<script lang="ts">
	import Search from "@lucide/svelte/icons/search";
	import * as ButtonGroup from "$lib/registry/ui/button-group/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Input } from "$lib/registry/ui/input/index.js";
	let {
		controls = "Search controls",
		query = "Search query",
		placeholder = "Search...",
		search = "Search",
	} = $props();
</script>

<ButtonGroup.Root aria-label={controls}>
	<Input aria-label={query} {placeholder} />
	<Button variant="outline" aria-label={search}>
		<Search />
	</Button>
</ButtonGroup.Root>
