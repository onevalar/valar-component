<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/ui/input-group/index.js";

	let {
		searchText = "Search...",
		label12Results = "12 results",
		searchComponents = "Search components",
	} = $props();
</script>

<InputGroup.Root class="max-w-xs">
	<InputGroup.Input aria-label={searchComponents} placeholder={searchText} />
	<InputGroup.Addon aria-hidden="true">
		<SearchIcon />
	</InputGroup.Addon>
	<InputGroup.Addon align="inline-end">{label12Results}</InputGroup.Addon>
</InputGroup.Root>
